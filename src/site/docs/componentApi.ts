import componentApi from "../../generated/component-api.json";

/** One prop extracted from the published `.d.ts`. */
export interface ApiProp {
  name: string;
  type: string;
  optional: boolean;
  description: string;
}

/** One resolved interface from the published `.d.ts`. */
export interface ApiInterface {
  description?: string;
  extends?: string[];
  props: ApiProp[];
  type?: string;
  variants?: string;
}

/** API entry for one component within a docs page. */
export interface ApiEntry {
  componentName: string;
  interfaceName: string;
  description?: string;
  extends: string[];
  props: ApiProp[];
  variants?: Record<string, string[]>;
}

type ComponentApiJson = {
  version: string;
  components: Record<string, { propsType: string; variants: string | null }>;
  interfaces: Record<string, ApiInterface>;
  variants: Record<string, Record<string, string[]>>;
};

const api = componentApi as unknown as ComponentApiJson;

/** Version of `@sofronzz/sekar-ui` the API JSON was generated from. */
export const COMPONENT_API_VERSION = api.version;

/** Special-case API component lists for docs pages whose name is not a component. */
const SPECIAL_API_COMPONENTS: Record<string, string[]> = {
  chart: [
    "AreaChart",
    "LineChart",
    "BarChart",
    "HorizontalBarChart",
    "StackedBarChart",
    "DonutChart",
    "Sparkline",
  ],
  "dropdown-menu": ["DropdownMenu"],
  toast: ["ToastProvider"],
};

/**
 * Resolve the published API entries relevant to a docs component page.
 *
 * Search includes the base component and all compound subcomponents sharing
 * the same prefix (e.g. `Dialog` → `DialogContent`, `DialogTitle`, …).
 */
export function getApiEntriesForDoc(docId: string, docName: string): ApiEntry[] {
  const explicit = SPECIAL_API_COMPONENTS[docId];
  const base = docName.replace(/\s+/g, "");
  const names = explicit
    ? explicit
    : Object.keys(api.components).filter(
        (name) => name === base || name.startsWith(base),
      );

  const seenInterfaces = new Set<string>();
  const entries: ApiEntry[] = [];

  for (const componentName of names) {
    const component = api.components[componentName];
    if (!component) continue;
    const iface = api.interfaces[component.propsType];
    if (!iface) continue;
    if (seenInterfaces.has(component.propsType) && names.length > 1 && component.propsType === "React.HTMLAttributes") {
      continue;
    }
    seenInterfaces.add(component.propsType);

    // Skip components that only accept generic HTML attributes without custom props.
    const extendsText = (iface.extends ?? []).join(" ");
    const isGenericOnly =
      iface.props.length === 0 &&
      /^(React\.)?(HTMLAttributes|ButtonHTMLAttributes|InputHTMLAttributes|AnchorHTMLAttributes|LabelHTMLAttributes|TextareaHTMLAttributes|SVGProps)/.test(
        extendsText,
      ) &&
      !iface.variants &&
      !component.variants;

    if (isGenericOnly && componentName !== base) continue;

    entries.push({
      componentName,
      interfaceName: component.propsType,
      description: iface.description,
      extends: iface.extends ?? [],
      props: iface.props ?? [],
      variants: component.variants ? api.variants[component.variants] : undefined,
    });
  }

  return entries;
}

/** Infer friendly label for an interface base type (e.g. `HTMLAttributes` → native attributes). */
export function humanizeExtends(value: string): string {
  return value.replace(/^React\./, "");
}
