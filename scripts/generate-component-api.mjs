#!/usr/bin/env node
/**
 * Generate `src/generated/component-api.json` from the installed
 * `@sofronzz/sekar-ui` declaration bundle.
 *
 * The docs application renders props tables, variants and sizes straight from
 * this JSON, so the API reference always matches the published package types.
 */

import { createRequire } from "node:module";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const outPath = resolve(rootDir, "src/generated/component-api.json");
const require = createRequire(import.meta.url);

const pkgJsonPath = require.resolve("@sofronzz/sekar-ui/package.json");
const dtsPath = resolve(dirname(pkgJsonPath), "dist/index.d.ts");

/** Extract the nearest JSDoc block preceding a node. */
function leadingDoc(node, source) {
  const fullStart = node.getFullStart();
  const start = node.getStart(source);
  const text = source.text.slice(fullStart, start);
  const blocks = text.match(/\/\*\*[\s\S]*?\*\//g);
  if (!blocks || blocks.length === 0) return "";
  return blocks[blocks.length - 1]
    .replace(/\/\*\*|\*\//g, " ")
    .split(/\r?\n/)
    .map((line) => line.replace(/^\s*\*\s?/, "").trim())
    .filter((line) => line && !line.startsWith("@"))
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();
}

/** Collect string-literal union members from `variant?: "a" | "b" | null`. */
function literalUnion(node) {
  if (!node) return null;
  if (ts.isParenthesizedTypeNode(node)) return literalUnion(node.type);
  if (!ts.isUnionTypeNode(node)) return null;
  const values = [];
  for (const member of node.types) {
    if (ts.isLiteralTypeNode(member) && member.literal && ts.isStringLiteral(member.literal)) {
      values.push(member.literal.text);
    }
  }
  return values.length > 0 ? values : null;
}

/** Walk a type node and collect `{ prop: [literals] }` for union props. */
function collectUnionProps(node, source, out = {}) {
  if (!node) return out;
  if (ts.isPropertySignature(node) && node.type) {
    const name = node.name.getText(source);
    const values = literalUnion(node.type);
    if (values && (name === "variant" || name === "size" || name === "tone" || name === "orientation")) {
      out[name] = values;
    }
  }
  ts.forEachChild(node, (child) => {
    collectUnionProps(child, source, out);
  });
  return out;
}

async function main() {
  const sourceText = await readFile(dtsPath, "utf8");
  const source = ts.createSourceFile(dtsPath, sourceText, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);

  const interfaces = {};
  const variantDecls = {};
  const declaredComponents = new Map();
  const exportAliases = new Map();

  for (const statement of source.statements) {
    if (ts.isInterfaceDeclaration(statement)) {
      const props = [];
      for (const member of statement.members) {
        if (!ts.isPropertySignature(member)) continue;
        props.push({
          name: member.name.getText(source),
          type: member.type ? member.type.getText(source).replace(/\s+/g, " ") : "unknown",
          optional: Boolean(member.questionToken),
          description: leadingDoc(member, source),
        });
      }
      interfaces[statement.name.text] = {
        description: leadingDoc(statement, source),
        extends: (statement.heritageClauses ?? []).flatMap((clause) =>
          clause.types.map((type) => type.getText(source).replace(/\s+/g, " ")),
        ),
        props,
      };
      continue;
    }

    if (ts.isTypeAliasDeclaration(statement)) {
      const name = statement.name.text;
      if (name.endsWith("Props")) {
        interfaces[name] = {
          description: leadingDoc(statement, source),
          extends: [],
          props: [],
          type: statement.type.getText(source).replace(/\s+/g, " "),
        };
      }
      continue;
    }

    if (ts.isVariableStatement(statement)) {
      for (const decl of statement.declarationList.declarations) {
        if (!ts.isIdentifier(decl.name) || !decl.type) continue;
        const name = decl.name.text;
        const typeText = decl.type.getText(source);
        if (name.endsWith("Variants") && typeText.includes("=> string")) {
          variantDecls[name] = collectUnionProps(decl.type, source);
          continue;
        }
        const typeRef = typeText.match(/ForwardRefExoticComponent<([A-Za-z0-9_]+)/);
        if (typeRef) {
          declaredComponents.set(name, { propsType: typeRef[1] });
        }
      }
      continue;
    }

    if (ts.isFunctionDeclaration(statement) && statement.name) {
      const name = statement.name.text;
      const firstParam = statement.parameters[0];
      const typeName = firstParam?.type && ts.isTypeReferenceNode(firstParam.type)
        ? firstParam.type.typeName.getText(source)
        : undefined;
      if (typeName && interfaces[typeName]) {
        declaredComponents.set(name, { propsType: typeName });
      }
      continue;
    }

    if (ts.isExportDeclaration(statement) && statement.exportClause && ts.isNamedExports(statement.exportClause)) {
      for (const element of statement.exportClause.elements) {
        const exportedName = element.name.text;
        const localName = element.propertyName?.text ?? element.name.text;
        exportAliases.set(exportedName, localName);
      }
    }
  }

  // Connect `VariantProps<typeof xVariants>` extends to the variant declarations.
  for (const [name, info] of Object.entries(interfaces)) {
    const match = info.extends?.join(" ").match(/VariantProps<typeof ([A-Za-z0-9_]+)>/);
    if (match && variantDecls[match[1]]) {
      info.variants = match[1];
    }
  }

  const components = {};
  for (const [exportedName, localName] of exportAliases.entries()) {
    const declared = declaredComponents.get(localName);
    if (!declared) continue;
    const propsInfo = interfaces[declared.propsType];
    if (!propsInfo) continue;
    components[exportedName] = {
      propsType: declared.propsType,
      variants: propsInfo.variants ?? null,
    };
  }
  // Also include exported names that were not aliased (explicit self-mapping in export list).
  for (const [name, decl] of declaredComponents.entries()) {
    if (components[name]) continue;
    const exportedAs = [...exportAliases.entries()].find(([, local]) => local === name)?.[0];
    if (!exportedAs) continue;
    const propsInfo = interfaces[decl.propsType ?? ""];
    if (!propsInfo) continue;
    components[exportedAs] = {
      propsType: decl.propsType,
      variants: propsInfo.variants ?? null,
    };
  }

  const output = {
    generatedFrom: "@sofronzz/sekar-ui",
    version: JSON.parse(await readFile(pkgJsonPath, "utf8")).version,
    components,
    interfaces,
    variants: variantDecls,
  };

  await mkdir(dirname(outPath), { recursive: true });
  await writeFile(outPath, `${JSON.stringify(output, null, 2)}\n`, "utf8");
  console.log(
    `[generate-component-api] ${Object.keys(components).length} components, ${Object.keys(interfaces).length} interfaces, ${Object.keys(variantDecls).length} variant sets → src/generated/component-api.json`,
  );
}

await main();
