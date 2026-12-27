import * as React from "react";
import {
  Alert,
  Badge,
  BarChart,
  Button,
  DateInput,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Input,
  Label,
  Progress,
  RichTextEditor,
  SearchField,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  TimeInput,
  Timeline,
  TimelineItem,
} from "@sofronzz/sekar-ui";
import { Plus, Sparkles } from "@sofronzz/sekar-ui";
import { useLanguage, type Localized } from "../../i18n";
import { UI } from "../content";

/** Showcase card with a bilingual title & description. */
function ShowcaseCard({
  title,
  description,
  children,
}: {
  title: Localized;
  description: Localized;
  children: React.ReactNode;
}) {
  const { pick } = useLanguage();
  return (
    <div className="k-panel flex flex-col gap-3 p-4">
      <div className="flex flex-col gap-0.5">
        <h3 className="font-display text-[11px] font-semibold uppercase tracking-wider text-content-muted">
          {pick(title)}
        </h3>
        <p className="text-xs leading-relaxed text-content-muted">{pick(description)}</p>
      </div>
      {children}
    </div>
  );
}

/**
 * Live component showcase on the landing page.
 *
 * Everything shown is rendered directly by Sekar UI components (not images)
 * so visitors can see and try the interactions. Eight representative
 * categories cover forms, buttons, navigation, overlays, feedback, date &
 * time, charts, and the rich text editor.
 */
export function ComponentShowcase() {
  const { pick } = useLanguage();

  const weekData = [
    { label: pick({ id: "Sen", en: "Mon" }), value: 18 },
    { label: pick({ id: "Sel", en: "Tue" }), value: 26 },
    { label: pick({ id: "Rab", en: "Wed" }), value: 22 },
    { label: pick({ id: "Kam", en: "Thu" }), value: 34 },
    { label: pick({ id: "Jum", en: "Fri" }), value: 29 },
    { label: pick({ id: "Sab", en: "Sat" }), value: 41 },
    { label: pick({ id: "Min", en: "Sun" }), value: 36 },
  ];

  return (
    <section className="flex flex-col gap-3">
      <div className="flex flex-col gap-1">
        <span className="font-display text-[11px] font-semibold uppercase tracking-wider text-accent-strong">
          {pick(UI.showcaseEyebrow)}
        </span>
        <h2 className="text-xl font-bold tracking-tight text-content md:text-2xl">
          {pick(UI.showcaseTitle)}
        </h2>
        <p className="max-w-2xl text-sm text-content-muted">{pick(UI.showcaseSubtitle)}</p>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        {/* 1. Form controls */}
        <ShowcaseCard
          title={{ id: "Kontrol form", en: "Form controls" }}
          description={{
            id: "Label, input, pencarian, dan switch dengan state terkelola.",
            en: "Labels, inputs, search, and switches with managed state.",
          }}
        >
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="landing-email">Email</Label>
            <Input id="landing-email" placeholder="sofronius@sekar.dev" />
          </div>
          <SearchField
            placeholder={pick({ id: "Cari apa saja…", en: "Search anything…" })}
            shortcut="⌘K"
          />
          <div className="flex items-center gap-3">
            <Switch
              defaultChecked
              aria-label={pick({ id: "Notifikasi", en: "Notifications" })}
            />
            <span className="text-sm text-content-muted">
              {pick({ id: "Notifikasi aktif", en: "Notifications on" })}
            </span>
          </div>
        </ShowcaseCard>

        {/* 2. Buttons & badges */}
        <ShowcaseCard
          title={{ id: "Tombol & badge", en: "Buttons & badges" }}
          description={{
            id: "Lima varian tombol dan enam varian badge semantik.",
            en: "Five button variants and six semantic badge variants.",
          }}
        >
          <div className="flex flex-wrap items-center gap-2">
            <Button size="sm">
              <Plus className="h-3.5 w-3.5" />
              {pick({ id: "Tambah", en: "Add" })}
            </Button>
            <Button size="sm" variant="secondary">
              Secondary
            </Button>
            <Button size="sm" variant="outline">
              Outline
            </Button>
            <Button size="sm" variant="ghost">
              Ghost
            </Button>
            <Button size="sm" variant="danger">
              Danger
            </Button>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="success" size="sm">
              Success
            </Badge>
            <Badge variant="warning" size="sm">
              Pending
            </Badge>
            <Badge variant="danger" size="sm">
              Failed
            </Badge>
            <Badge variant="info" size="sm">
              Info
            </Badge>
            <Badge variant="accent" size="sm">
              Accent
            </Badge>
            <Badge variant="neutral" size="sm">
              Neutral
            </Badge>
          </div>
        </ShowcaseCard>

        {/* 3. Navigation */}
        <ShowcaseCard
          title={{ id: "Navigasi", en: "Navigation" }}
          description={{
            id: "Tab dengan peran ARIA tab/tabpanel dan navigasi keyboard.",
            en: "Tabs with ARIA tab/tabpanel roles and keyboard navigation.",
          }}
        >
          <Tabs defaultValue="overview">
            <TabsList>
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="activity">Activity</TabsTrigger>
              <TabsTrigger value="settings">Settings</TabsTrigger>
            </TabsList>
            <TabsContent value="overview">
              <p className="flex items-start gap-2 text-sm text-content-muted">
                <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-accent-strong" />
                {pick({
                  id: "Aksesibel lewat keyboard dan ARIA role tab/tabpanel.",
                  en: "Keyboard accessible with ARIA tab/tabpanel roles.",
                })}
              </p>
            </TabsContent>
            <TabsContent value="activity">
              <p className="text-sm text-content-muted">
                {pick({
                  id: "Konten tab activity dirender saat dipilih.",
                  en: "Activity tab content renders when selected.",
                })}
              </p>
            </TabsContent>
            <TabsContent value="settings">
              <p className="text-sm text-content-muted">
                {pick({
                  id: "Tab controlled maupun uncontrolled sama-sama didukung.",
                  en: "Both controlled and uncontrolled tabs are supported.",
                })}
              </p>
            </TabsContent>
          </Tabs>
        </ShowcaseCard>

        {/* 4. Overlay */}
        <ShowcaseCard
          title={{ id: "Overlay", en: "Overlay" }}
          description={{
            id: "Dialog modal dengan focus trap, Escape untuk menutup, dan label ARIA.",
            en: "Modal dialog with focus trap, Escape to close, and ARIA labels.",
          }}
        >
          <Dialog>
            <DialogTrigger asChild>
              <Button size="sm" variant="secondary" className="w-fit">
                {pick({ id: "Buka dialog", en: "Open dialog" })}
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>
                  {pick({ id: "Konfirmasi pesanan", en: "Confirm order" })}
                </DialogTitle>
                <DialogDescription>
                  {pick({
                    id: "Fokus terkunci di dalam dialog, Escape menutup, dan atribut aria-modal aktif.",
                    en: "Focus stays inside the dialog, Escape closes it, and aria-modal is set.",
                  })}
                </DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <DialogClose asChild>
                  <Button size="sm" variant="secondary">
                    {pick({ id: "Batal", en: "Cancel" })}
                  </Button>
                </DialogClose>
                <DialogClose asChild>
                  <Button size="sm">{pick({ id: "Lanjutkan", en: "Continue" })}</Button>
                </DialogClose>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </ShowcaseCard>

        {/* 5. Feedback */}
        <ShowcaseCard
          title={{ id: "Feedback", en: "Feedback" }}
          description={{
            id: "Alert, progress, dan timeline untuk status dan riwayat.",
            en: "Alert, progress, and timeline for status and history.",
          }}
        >
          <Alert
            variant="success"
            title={pick({ id: "Pembayaran diterima", en: "Payment received" })}
            description={pick({ id: "#TRX-78492 · QRIS", en: "#TRX-78492 · QRIS" })}
          />
          <Progress value={68} showValue />
          <Timeline>
            <TimelineItem
              title={pick({ id: "Pesanan dibuat", en: "Order created" })}
              description="#TRX-78492"
              tone="success"
              time="09:41"
            />
            <TimelineItem
              title={pick({ id: "Pembayaran terkonfirmasi", en: "Payment confirmed" })}
              description="QRIS"
              tone="default"
              time="09:43"
            />
          </Timeline>
        </ShowcaseCard>

        {/* 6. Date & time */}
        <ShowcaseCard
          title={{ id: "Tanggal & waktu", en: "Date & time" }}
          description={{
            id: "Input tanggal dan waktu dengan picker kustom yang aksesibel.",
            en: "Date and time inputs with accessible custom pickers.",
          }}
        >
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="landing-date">{pick({ id: "Tanggal", en: "Date" })}</Label>
              <DateInput id="landing-date" />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="landing-time">{pick({ id: "Waktu", en: "Time" })}</Label>
              <TimeInput id="landing-time" />
            </div>
          </div>
        </ShowcaseCard>

        {/* 7. Charts */}
        <ShowcaseCard
          title={{ id: "Chart", en: "Charts" }}
          description={{
            id: "Bar chart SVG tanpa dependensi dengan tooltip dan navigasi keyboard.",
            en: "Dependency-free SVG bar chart with tooltip and keyboard navigation.",
          }}
        >
          <BarChart
            data={weekData}
            height={140}
            ariaLabel={pick({
              id: "Grafik batang jumlah transaksi per hari",
              en: "Bar chart of transactions per day",
            })}
          />
        </ShowcaseCard>

        {/* 8. Rich text editing */}
        <ShowcaseCard
          title={{ id: "Rich text editor", en: "Rich text editing" }}
          description={{
            id: "Editor HTML dengan toolbar format dan sanitasi bawaan.",
            en: "HTML editor with formatting toolbar and built-in sanitization.",
          }}
        >
          <RichTextEditor
            aria-label={pick({ id: "Contoh editor teks kaya", en: "Rich text editor example" })}
            minHeight={100}
            defaultValue={pick({
              id: "<p>Tulis <strong>konten</strong> di sini.</p>",
              en: "<p>Write <strong>content</strong> here.</p>",
            })}
          />
        </ShowcaseCard>
      </div>
    </section>
  );
}
