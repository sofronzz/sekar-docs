import * as React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Alert,
  Avatar,
  Badge,
  Button,
  Checkbox,
  CodeBlock,
  Input,
  Label,
  Pagination,
  Progress,
  RadioGroup,
  RadioGroupItem,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Slider,
  Spinner,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Textarea,
  ToggleButton,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@sofronzz/sekar-ui";
import { useLanguage } from "../../i18n";
import { UI } from "../content";

type ControlType = "select" | "text" | "checkbox" | "range";

export interface PlaygroundControl {
  name: string;
  type: ControlType;
  options?: string[];
  min?: number;
  max?: number;
  step?: number;
  defaultValue: string | boolean | number;
}

export interface PlaygroundConfig {
  controls: PlaygroundControl[];
  render: (state: Record<string, string | boolean | number>) => React.ReactNode;
  code: (state: Record<string, string | boolean | number>) => string;
}

const str = (state: Record<string, string | boolean | number>, key: string) =>
  String(state[key] ?? "");
const bool = (state: Record<string, string | boolean | number>, key: string) =>
  Boolean(state[key]);
const num = (state: Record<string, string | boolean | number>, key: string) =>
  Number(state[key] ?? 0);

const VARIANTS = ["primary", "secondary", "outline", "ghost", "danger"];
const SIZES = ["sm", "md", "lg", "icon"];

const CONFIGS: Record<string, PlaygroundConfig> = {
  button: {
    controls: [
      { name: "label", type: "text", defaultValue: "Simpan perubahan" },
      { name: "variant", type: "select", options: VARIANTS, defaultValue: "primary" },
      { name: "size", type: "select", options: SIZES, defaultValue: "md" },
      { name: "disabled", type: "checkbox", defaultValue: false },
    ],
    render: (state) => (
      <Button
        variant={str(state, "variant") as "primary"}
        size={str(state, "size") as "md"}
        disabled={bool(state, "disabled")}
      >
        {str(state, "label")}
      </Button>
    ),
    code: (state) => {
      const attrs = [
        str(state, "variant") !== "primary" ? `variant="${str(state, "variant")}"` : null,
        str(state, "size") !== "md" ? `size="${str(state, "size")}"` : null,
        bool(state, "disabled") ? "disabled" : null,
      ].filter(Boolean);
      return `import { Button } from "@sofronzz/sekar-ui";\n\n<Button${attrs.length ? ` ${attrs.join(" ")}` : ""}>${str(state, "label")}</Button>`;
    },
  },
  badge: {
    controls: [
      { name: "label", type: "text", defaultValue: "Success" },
      {
        name: "variant",
        type: "select",
        options: ["success", "warning", "error", "info", "pending", "accent", "neutral"],
        defaultValue: "success",
      },
      { name: "size", type: "select", options: ["sm", "md"], defaultValue: "md" },
    ],
    render: (state) => (
      <Badge
        variant={str(state, "variant") as "success"}
        size={str(state, "size") as "md"}
      >
        {str(state, "label")}
      </Badge>
    ),
    code: (state) =>
      `import { Badge } from "@sofronzz/sekar-ui";\n\n<Badge variant="${str(state, "variant")}" size="${str(state, "size")}">${str(state, "label")}</Badge>`,
  },
  alert: {
    controls: [
      {
        name: "variant",
        type: "select",
        options: ["info", "success", "warning", "danger"],
        defaultValue: "info",
      },
      { name: "title", type: "text", defaultValue: "Info penting" },
      { name: "description", type: "text", defaultValue: "Perubahan sudah tersimpan otomatis." },
      { name: "icon", type: "checkbox", defaultValue: true },
    ],
    render: (state) => (
      <div className="w-full max-w-lg">
        <Alert
          variant={str(state, "variant") as "info"}
          title={str(state, "title")}
          description={str(state, "description")}
          icon={bool(state, "icon")}
        />
      </div>
    ),
    code: (state) =>
      `import { Alert } from "@sofronzz/sekar-ui";\n\n<Alert\n  variant="${str(state, "variant")}"\n  title="${str(state, "title")}"\n  description="${str(state, "description")}"${bool(state, "icon") ? "" : "\n  icon={false}"}\n/>`,
  },
  input: {
    controls: [
      { name: "placeholder", type: "text", defaultValue: "Masukkan nama…" },
      { name: "type", type: "select", options: ["text", "email", "password", "number"], defaultValue: "text" },
      { name: "disabled", type: "checkbox", defaultValue: false },
    ],
    render: (state) => (
      <div className="flex w-full max-w-sm flex-col gap-1.5">
        <Label htmlFor="pg-input">Nama lengkap</Label>
        <Input
          id="pg-input"
          type={str(state, "type")}
          placeholder={str(state, "placeholder")}
          disabled={bool(state, "disabled")}
        />
      </div>
    ),
    code: (state) =>
      `import { Input, Label } from "@sofronzz/sekar-ui";\n\n<Label htmlFor="nama">Nama lengkap</Label>\n<Input\n  id="nama"${str(state, "type") !== "text" ? `\n  type="${str(state, "type")}"` : ""}\n  placeholder="${str(state, "placeholder")}"${bool(state, "disabled") ? "\n  disabled" : ""}\n/>`,
  },
  textarea: {
    controls: [
      { name: "placeholder", type: "text", defaultValue: "Tulis catatan…" },
      { name: "rows", type: "range", min: 2, max: 8, step: 1, defaultValue: 4 },
      { name: "disabled", type: "checkbox", defaultValue: false },
    ],
    render: (state) => (
      <div className="w-full max-w-sm">
        <Textarea
          placeholder={str(state, "placeholder")}
          rows={num(state, "rows")}
          disabled={bool(state, "disabled")}
        />
      </div>
    ),
    code: (state) =>
      `import { Textarea } from "@sofronzz/sekar-ui";\n\n<Textarea\n  placeholder="${str(state, "placeholder")}"\n  rows={${num(state, "rows")}}${bool(state, "disabled") ? "\n  disabled" : ""}\n/>`,
  },
  checkbox: {
    controls: [
      { name: "checked", type: "checkbox", defaultValue: true },
      { name: "disabled", type: "checkbox", defaultValue: false },
    ],
    render: (state) => (
      <div className="flex items-center gap-2">
        <Checkbox
          id="pg-checkbox"
          defaultChecked={bool(state, "checked")}
          disabled={bool(state, "disabled")}
          aria-label="Setuju menerima update"
        />
        <Label htmlFor="pg-checkbox">Setuju menerima update</Label>
      </div>
    ),
    code: (state) =>
      `import { Checkbox, Label } from "@sofronzz/sekar-ui";\n\n<Checkbox\n  id="updates"${bool(state, "checked") ? " defaultChecked" : ""}${bool(state, "disabled") ? " disabled" : ""}\n/>\n<Label htmlFor="updates">Setuju menerima update</Label>`,
  },
  switch: {
    controls: [
      { name: "checked", type: "checkbox", defaultValue: true },
      { name: "disabled", type: "checkbox", defaultValue: false },
    ],
    render: (state) => (
      <div className="flex items-center gap-2">
        <Switch
          id="pg-switch"
          defaultChecked={bool(state, "checked")}
          disabled={bool(state, "disabled")}
          aria-label="Notifikasi email"
        />
        <Label htmlFor="pg-switch">Notifikasi email</Label>
      </div>
    ),
    code: (state) =>
      `import { Switch, Label } from "@sofronzz/sekar-ui";\n\n<Switch\n  id="notif"${bool(state, "checked") ? " defaultChecked" : ""}${bool(state, "disabled") ? " disabled" : ""}\n/>\n<Label htmlFor="notif">Notifikasi email</Label>`,
  },
  "toggle-button": {
    controls: [
      { name: "label", type: "text", defaultValue: "Bold" },
      { name: "pressed", type: "checkbox", defaultValue: true },
      { name: "disabled", type: "checkbox", defaultValue: false },
    ],
    render: (state) => (
      <ToggleButton
        defaultPressed={bool(state, "pressed")}
        disabled={bool(state, "disabled")}
      >
        {str(state, "label")}
      </ToggleButton>
    ),
    code: (state) =>
      `import { ToggleButton } from "@sofronzz/sekar-ui";\n\n<ToggleButton${bool(state, "pressed") ? " defaultPressed" : ""}${bool(state, "disabled") ? " disabled" : ""}>${str(state, "label")}</ToggleButton>`,
  },
  spinner: {
    controls: [
      { name: "size", type: "select", options: ["16", "20", "24", "32", "48"], defaultValue: "24" },
    ],
    render: (state) => (
      <div className="flex items-center gap-3">
        <Spinner size={num(state, "size")} label="Memuat data" />
        <span className="text-sm text-content-muted">Memuat data…</span>
      </div>
    ),
    code: (state) =>
      `import { Spinner } from "@sofronzz/sekar-ui";\n\n<Spinner size={${num(state, "size")}} label="Memuat data" />`,
  },
  progress: {
    controls: [
      { name: "value", type: "range", min: 0, max: 100, step: 5, defaultValue: 60 },
    ],
    render: (state) => (
      <div className="w-full max-w-sm">
        <Progress value={num(state, "value")} aria-label="Progres unggah" />
      </div>
    ),
    code: (state) =>
      `import { Progress } from "@sofronzz/sekar-ui";\n\n<Progress value={${num(state, "value")}} aria-label="Progres unggah" />`,
  },
  avatar: {
    controls: [
      { name: "name", type: "text", defaultValue: "Ayu Lestari" },
      { name: "size", type: "select", options: ["xs", "sm", "md", "lg", "xl"], defaultValue: "md" },
      { name: "shape", type: "select", options: ["circle", "square"], defaultValue: "circle" },
      {
        name: "status",
        type: "select",
        options: ["none", "online", "offline", "away", "busy"],
        defaultValue: "online",
      },
    ],
    render: (state) => (
      <Avatar
        name={str(state, "name")}
        size={str(state, "size") as "md"}
        shape={str(state, "shape") as "circle"}
        status={
          str(state, "status") === "none"
            ? undefined
            : (str(state, "status") as "online")
        }
      />
    ),
    code: (state) => {
      const status = str(state, "status");
      return `import { Avatar } from "@sofronzz/sekar-ui";\n\n<Avatar\n  name="${str(state, "name")}"\n  size="${str(state, "size")}"\n  shape="${str(state, "shape")}"${status !== "none" ? `\n  status="${status}"` : ""}\n/>`;
    },
  },
  "radio-group": {
    controls: [
      {
        name: "value",
        type: "select",
        options: ["basic", "pro", "enterprise"],
        defaultValue: "pro",
      },
      { name: "disabled", type: "checkbox", defaultValue: false },
    ],
    render: (state) => (
      <RadioGroup
        defaultValue={str(state, "value")}
        disabled={bool(state, "disabled")}
        aria-label="Paket"
      >
        {["basic", "pro", "enterprise"].map((option) => (
          <label key={option} className="flex items-center gap-2 text-sm text-content">
            <RadioGroupItem value={option} />
            {option.charAt(0).toUpperCase() + option.slice(1)}
          </label>
        ))}
      </RadioGroup>
    ),
    code: (state) =>
      `import { RadioGroup, RadioGroupItem } from "@sofronzz/sekar-ui";\n\n<RadioGroup defaultValue="${str(state, "value")}"${bool(state, "disabled") ? " disabled" : ""} aria-label="Paket">\n  <label className="flex items-center gap-2">\n    <RadioGroupItem value="basic" /> Basic\n  </label>\n  <label className="flex items-center gap-2">\n    <RadioGroupItem value="pro" /> Pro\n  </label>\n</RadioGroup>`,
  },
  slider: {
    controls: [
      { name: "value", type: "range", min: 0, max: 100, step: 5, defaultValue: 40 },
      { name: "disabled", type: "checkbox", defaultValue: false },
    ],
    render: (state) => (
      <div className="w-full max-w-sm">
        <Slider
          defaultValue={[num(state, "value")]}
          max={100}
          step={5}
          disabled={bool(state, "disabled")}
          aria-label="Volume"
        />
      </div>
    ),
    code: (state) =>
      `import { Slider } from "@sofronzz/sekar-ui";\n\n<Slider\n  defaultValue={[${num(state, "value")}]}\n  max={100}\n  step={5}${bool(state, "disabled") ? "\n  disabled" : ""}\n  aria-label="Volume"\n/>`,
  },
  select: {
    controls: [
      { name: "value", type: "select", options: ["id", "en"], defaultValue: "id" },
      { name: "disabled", type: "checkbox", defaultValue: false },
    ],
    render: (state) => (
      <div className="w-full max-w-xs">
        <Select
          key={str(state, "value")}
          defaultValue={str(state, "value")}
          disabled={bool(state, "disabled")}
        >
          <SelectTrigger aria-label="Bahasa">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="id">Bahasa Indonesia</SelectItem>
            <SelectItem value="en">English</SelectItem>
          </SelectContent>
        </Select>
      </div>
    ),
    code: (state) =>
      `import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@sofronzz/sekar-ui";\n\n<Select defaultValue="${str(state, "value")}"${bool(state, "disabled") ? " disabled" : ""}>\n  <SelectTrigger aria-label="Bahasa">\n    <SelectValue />\n  </SelectTrigger>\n  <SelectContent>\n    <SelectItem value="id">Bahasa Indonesia</SelectItem>\n    <SelectItem value="en">English</SelectItem>\n  </SelectContent>\n</Select>`,
  },
  tabs: {
    controls: [
      {
        name: "tab",
        type: "select",
        options: ["overview", "activity"],
        defaultValue: "overview",
      },
      {
        name: "orientation",
        type: "select",
        options: ["horizontal", "vertical"],
        defaultValue: "horizontal",
      },
    ],
    render: (state) => (
      <div className="w-full max-w-md">
        <Tabs
          key={`${str(state, "tab")}-${str(state, "orientation")}`}
          defaultValue={str(state, "tab")}
          orientation={str(state, "orientation") as "horizontal"}
        >
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="activity">Activity</TabsTrigger>
          </TabsList>
          <TabsContent value="overview">Konten overview…</TabsContent>
          <TabsContent value="activity">Konten aktivitas…</TabsContent>
        </Tabs>
      </div>
    ),
    code: (state) =>
      `import { Tabs, TabsList, TabsTrigger, TabsContent } from "@sofronzz/sekar-ui";\n\n<Tabs defaultValue="${str(state, "tab")}"${str(state, "orientation") !== "horizontal" ? ` orientation="${str(state, "orientation")}"` : ""}>\n  <TabsList>\n    <TabsTrigger value="overview">Overview</TabsTrigger>\n    <TabsTrigger value="activity">Activity</TabsTrigger>\n  </TabsList>\n  <TabsContent value="overview">Konten overview…</TabsContent>\n  <TabsContent value="activity">Konten aktivitas…</TabsContent>\n</Tabs>`,
  },
  accordion: {
    controls: [
      {
        name: "defaultItem",
        type: "select",
        options: ["shipping", "returns"],
        defaultValue: "shipping",
      },
      { name: "collapsible", type: "checkbox", defaultValue: true },
    ],
    render: (state) => (
      <div className="w-full max-w-md">
        <Accordion
          key={`${str(state, "defaultItem")}-${bool(state, "collapsible")}`}
          type="single"
          collapsible={bool(state, "collapsible")}
          defaultValue={str(state, "defaultItem")}
        >
          <AccordionItem value="shipping">
            <AccordionTrigger>Shipping</AccordionTrigger>
            <AccordionContent>Orders ship within 1-2 business days.</AccordionContent>
          </AccordionItem>
          <AccordionItem value="returns">
            <AccordionTrigger>Returns</AccordionTrigger>
            <AccordionContent>Items can be returned within 14 days.</AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    ),
    code: (state) =>
      `import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@sofronzz/sekar-ui";\n\n<Accordion type="single"${bool(state, "collapsible") ? " collapsible" : ""} defaultValue="${str(state, "defaultItem")}">\n  <AccordionItem value="shipping">\n    <AccordionTrigger>Shipping</AccordionTrigger>\n    <AccordionContent>Orders ship within 1-2 business days.</AccordionContent>\n  </AccordionItem>\n  <AccordionItem value="returns">\n    <AccordionTrigger>Returns</AccordionTrigger>\n    <AccordionContent>Items can be returned within 14 days.</AccordionContent>\n  </AccordionItem>\n</Accordion>`,
  },
  pagination: {
    controls: [
      { name: "page", type: "range", min: 1, max: 10, step: 1, defaultValue: 3 },
      { name: "totalPages", type: "select", options: ["5", "10", "25"], defaultValue: "10" },
    ],
    render: (state) => (
      <Pagination
        page={Math.min(num(state, "page"), num(state, "totalPages"))}
        totalPages={num(state, "totalPages")}
        onPageChange={() => undefined}
      />
    ),
    code: (state) =>
      `import { Pagination } from "@sofronzz/sekar-ui";\n\n<Pagination\n  page={${Math.min(num(state, "page"), num(state, "totalPages"))}}\n  totalPages={${num(state, "totalPages")}}\n  onPageChange={setPage}\n/>`,
  },
  tooltip: {
    controls: [{ name: "label", type: "text", defaultValue: "Ini tooltip" }],
    render: (state) => (
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="outline">Hover saya</Button>
        </TooltipTrigger>
        <TooltipContent>{str(state, "label")}</TooltipContent>
      </Tooltip>
    ),
    code: (state) =>
      `import { Tooltip, TooltipTrigger, TooltipContent, Button } from "@sofronzz/sekar-ui";\n\n<Tooltip>\n  <TooltipTrigger asChild>\n    <Button variant="outline">Hover saya</Button>\n  </TooltipTrigger>\n  <TooltipContent>${str(state, "label")}</TooltipContent>\n</Tooltip>`,
  },
};


/** Check whether a playground is configured for the component id. */
export function hasPlayground(docId: string): boolean {
  return Boolean(CONFIGS[docId]);
}

/**
 * Interactive playground: tweak props, see the live preview, and copy the
 * generated JSX. Configuration lives in `CONFIGS` per component id.
 */
export function ComponentPlayground({ docId }: { docId: string }) {
  const { pick } = useLanguage();
  const config = CONFIGS[docId];

  const [state, setState] = React.useState<Record<string, string | boolean | number>>(() =>
    Object.fromEntries((config?.controls ?? []).map((control) => [control.name, control.defaultValue])),
  );

  React.useEffect(() => {
    if (!config) return;
    setState(
      Object.fromEntries(config.controls.map((control) => [control.name, control.defaultValue])),
    );
  }, [docId]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!config) return null;

  const update = (name: string, value: string | boolean | number) =>
    setState((current) => ({ ...current, [name]: value }));

  const code = config.code(state);
  const labels = {
    copy: pick(UI.copy),
    copied: pick(UI.copied),
    copyAria: pick(UI.copyAria),
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="grid gap-4 md:grid-cols-[minmax(0,260px)_minmax(0,1fr)]">
        <div className="k-panel-alt flex flex-col gap-3 rounded-md p-3">
          <p className="font-display text-[11px] font-semibold uppercase tracking-wider text-content-muted">
            {pick(UI.docsDetailPlaygroundTitle)}
          </p>
          {config.controls.map((control) => {
            const value = state[control.name] ?? control.defaultValue;
            const inputId = `playground-${docId}-${control.name}`;
            if (control.type === "checkbox") {
              return (
                <label key={control.name} className="flex items-center gap-2 text-sm text-content">
                  <Checkbox
                    checked={Boolean(value)}
                    onCheckedChange={(checked) => update(control.name, Boolean(checked))}
                    aria-label={control.name}
                  />
                  <span className="font-mono text-xs">{control.name}</span>
                </label>
              );
            }
            if (control.type === "select") {
              return (
                <div key={control.name} className="flex flex-col gap-1">
                  <Label htmlFor={inputId} className="text-[11px]">
                    {control.name}
                  </Label>
                  <select
                    id={inputId}
                    value={String(value)}
                    onChange={(event) => update(control.name, event.target.value)}
                    className="k-panel-alt h-9 w-full rounded-md px-2 font-display text-sm text-content focus-visible:border-accent-strong focus-visible:outline-none"
                  >
                    {(control.options ?? []).map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
              );
            }
            if (control.type === "range") {
              return (
                <div key={control.name} className="flex flex-col gap-1">
                  <Label htmlFor={inputId} className="text-[11px]">
                    {control.name} · {num(state, control.name)}
                  </Label>
                  <Slider
                    value={[num(state, control.name)]}
                    min={control.min ?? 0}
                    max={control.max ?? 100}
                    step={control.step ?? 1}
                    onValueChange={(values) => update(control.name, values[0] ?? 0)}
                    aria-label={control.name}
                  />
                </div>
              );
            }
            return (
              <div key={control.name} className="flex flex-col gap-1">
                <Label htmlFor={inputId} className="text-[11px]">
                  {control.name}
                </Label>
                <Input
                  id={inputId}
                  value={String(value)}
                  onChange={(event) => update(control.name, event.target.value)}
                />
              </div>
            );
          })}
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="self-start"
            onClick={() =>
              setState(
                Object.fromEntries(
                  config.controls.map((control) => [control.name, control.defaultValue]),
                ),
              )
            }
          >
            {pick(UI.docsDetailReset)}
          </Button>
        </div>

        <div className="k-panel-alt flex min-h-40 items-center justify-center rounded-md p-4 md:p-6">
          {config.render(state)}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <p className="font-display text-[11px] font-semibold uppercase tracking-wider text-content-muted">
          {pick(UI.docsDetailGeneratedCode)}
        </p>
        <CodeBlock code={code} lang="tsx" labels={labels} />
      </div>
    </div>
  );
}
