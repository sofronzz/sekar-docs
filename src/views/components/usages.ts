/**
 * Contoh kode pemakaian per komponen (kunci = `ComponentDoc.id`).
 *
 * Ditampilkan di bagian "Cara pakai" pada halaman Components, jadi cukup
 * salin dan sesuaikan props-nya dengan data aplikasi.
 */
export const COMPONENT_USAGE: Record<string, string> = {
  grid: `import { Grid, GridItem } from "@sofronzz/sekar-ui";

<Grid cols={12} gap="sm">
  <GridItem span={12} md={6}>Kolom kiri</GridItem>
  <GridItem span={12} md={6}>Kolom kanan</GridItem>
</Grid>

// cols: 1 | 2 | 3 | 4 | 6 | 12, gap: "none" | "xs" | "sm" | "md" | "lg" | "xl"
// GridItem: span, sm, md, lg, xl untuk breakpoint responsif`,

  button: `import { Button } from "@sofronzz/sekar-ui";
import { Plus } from "@sofronzz/sekar-ui";

<Button>Simpan</Button>
<Button variant="secondary">Sekunder</Button>
<Button variant="outline">Batal</Button>
<Button variant="ghost">Lewati</Button>
<Button variant="danger">Hapus</Button>

<Button size="sm" onClick={handleSave}>Simpan</Button>
<Button variant="primary" onClick={handleCreate}>
  <Plus className="h-4 w-4" /> Tambah
</Button>`,

  badge: `import { Badge } from "@sofronzz/sekar-ui";

<Badge variant="success">Success</Badge>
<Badge variant="warning">Pending</Badge>
<Badge variant="error">Gagal</Badge>
<Badge variant="info">Info</Badge>
<Badge variant="accent" size="sm">Admin</Badge>`,

  input: `import { Input, Label } from "@sofronzz/sekar-ui";

<div className="flex flex-col gap-1.5">
  <Label htmlFor="nama">Nama lengkap</Label>
  <Input id="nama" placeholder="Masukkan nama…" />
</div>

<Input type="email" placeholder="email@domain.com" />
<Input disabled placeholder="Tidak bisa diubah" />`,

  label: `import { Label, Input } from "@sofronzz/sekar-ui";

<Label htmlFor="email">Email</Label>
<Input id="email" placeholder="email@domain.com" />

// Label otomatis huruf kapital + tracking; hubungkan lewat htmlFor = id input.`,

  separator: `import { Separator } from "@sofronzz/sekar-ui";

<Separator />
<Separator orientation="vertical" className="h-6" />`,

  skeleton: `import { Skeleton } from "@sofronzz/sekar-ui";

<Skeleton className="h-10 w-10" />
<Skeleton className="h-3 w-1/2" />
<Skeleton className="h-24 w-full" />`,

  spinner: `import { Spinner } from "@sofronzz/sekar-ui";

<Spinner />
<Spinner size={24} label="Memuat data" />

// Di atas tombol gelap/berwarna: <Spinner size={16} tone="current" />`,

  switch: `import { Switch } from "@sofronzz/sekar-ui";

const [on, setOn] = React.useState(true);

<Switch checked={on} onCheckedChange={setOn} aria-label="Notifikasi" />
<Switch defaultChecked aria-label="Akun aktif" />
<Switch disabled aria-label="Terkunci" />`,

  "toggle-button": `import { ToggleButton } from "@sofronzz/sekar-ui";

const [pressed, setPressed] = React.useState(false);

<ToggleButton pressed={pressed} onPressedChange={setPressed}>
  {pressed ? "Aktif" : "Mati"}
</ToggleButton>`,

  progress: `import { Progress } from "@sofronzz/sekar-ui";

<Progress value={30} />
<Progress value={70} showValue />
<Progress value={100} showValue />`,

  pagination: `import { Pagination } from "@sofronzz/sekar-ui";

const [page, setPage] = React.useState(1);

<Pagination page={page} totalPages={25} onPageChange={setPage} />`,

  "navigation-item": `import { NavigationItem } from "@sofronzz/sekar-ui";
import { Layers } from "@sofronzz/sekar-ui";

<NavigationItem
  label="Dashboard"
  icon={<Layers className="h-4 w-4" />}
  active={page === "dashboard"}
  onClick={() => setPage("dashboard")}
/>`,

  checkbox: `import { Checkbox } from "@sofronzz/sekar-ui";

const [checked, setChecked] = React.useState(false);

<Checkbox checked={checked} onCheckedChange={setChecked} aria-label="Setuju" />
<Checkbox defaultChecked aria-label="Terkunci" />
<Checkbox indeterminate aria-label="Sebagian terpilih" />
<Checkbox disabled aria-label="Nonaktif" />`,

  dialog: `import {
  Dialog,
  DialogTrigger,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  Button,
} from "@sofronzz/sekar-ui";

<Dialog>
  <DialogTrigger asChild>
    <Button>Buka dialog</Button>
  </DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Konfirmasi pesanan</DialogTitle>
      <DialogDescription>Pastikan data sudah benar.</DialogDescription>
    </DialogHeader>
    <DialogFooter>
      <DialogClose asChild>
        <Button variant="outline">Batal</Button>
      </DialogClose>
      <Button>Lanjutkan</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>`,

  sheet: `import {
  Sheet,
  SheetTrigger,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
  Button,
} from "@sofronzz/sekar-ui";

<Sheet>
  <SheetTrigger asChild>
    <Button variant="secondary">Buka drawer</Button>
  </SheetTrigger>
  <SheetContent side="right">
    <SheetHeader>
      <SheetTitle>Detail transaksi</SheetTitle>
      <SheetDescription>#TRX-001 · Rp 50.000</SheetDescription>
    </SheetHeader>
    <SheetFooter>
      <SheetClose asChild>
        <Button variant="outline">Tutup</Button>
      </SheetClose>
    </SheetFooter>
  </SheetContent>
</Sheet>`,

  toast: `// Bungkus aplikasi dengan <ToastProvider> sekali di root.
import { ToastProvider, useToast, Button } from "@sofronzz/sekar-ui";

function SimpanButton() {
  const { toast } = useToast();
  return (
    <Button
      onClick={() =>
        toast({ title: "Tersimpan", description: "Perubahan disimpan.", variant: "success" })
      }
    >
      Simpan
    </Button>
  );
}

// variant: "default" | "success" | "danger", opsional duration (ms)`,

  tooltip: `import { Tooltip, TooltipTrigger, TooltipContent, Button } from "@sofronzz/sekar-ui";

// Bungkus aplikasi dengan <TooltipProvider> sekali di root.
<Tooltip>
  <TooltipTrigger asChild>
    <Button variant="outline">Arahkan kursor</Button>
  </TooltipTrigger>
  <TooltipContent>Ini tooltip</TooltipContent>
</Tooltip>`,

  "dropdown-menu": `import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  Button,
} from "@sofronzz/sekar-ui";

<DropdownMenu>
  <DropdownMenuTrigger asChild>
    <Button variant="outline">Buka menu</Button>
  </DropdownMenuTrigger>
  <DropdownMenuContent align="start">
    <DropdownMenuLabel>Aksi</DropdownMenuLabel>
    <DropdownMenuItem onSelect={handleEdit}>
      Edit <DropdownMenuShortcut>⌘E</DropdownMenuShortcut>
    </DropdownMenuItem>
    <DropdownMenuSeparator />
    <DropdownMenuItem onSelect={handleDelete}>Hapus</DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>`,

  card: `import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
  Button,
} from "@sofronzz/sekar-ui";

<Card>
  <CardHeader>
    <CardTitle>Judul kartu</CardTitle>
    <CardDescription>Deskripsi singkat kartu.</CardDescription>
  </CardHeader>
  <CardContent>Konten kartu berada di sini.</CardContent>
  <CardFooter>
    <Button size="sm">Aksi</Button>
    <Button size="sm" variant="outline">Batal</Button>
  </CardFooter>
</Card>`,

  "metric-card": `import { MetricCard, AreaChart } from "@sofronzz/sekar-ui";
import { Wallet } from "@sofronzz/sekar-ui";

<MetricCard
  label="Total Revenue"
  value="Rp 125.400.000"
  trend="12.5%"
  icon={<Wallet className="h-4 w-4" />}
  sparkline={<AreaChart data={sparkData} height={32} showDots={false} />}
/>

// trendDirection: "up" (default) | "down"`,

  "data-table": `import { DataTable, type DataTableColumn, type DataTableFilter } from "@sofronzz/sekar-ui";

const columns: DataTableColumn<Row>[] = [
  { key: "id", header: "ID", sortable: false },
  { key: "user", header: "User" },
  {
    key: "amount",
    header: "Amount",
    align: "right",
    // accessor numerik agar sorting nominal benar
    accessor: (row) => Number(row.amount.replace(/\\D/g, "")),
    render: (row) => row.amount,
  },
];

const filters: DataTableFilter<Row>[] = [
  // 1. Opsi manual
  { key: "status", label: "Status", options: ["Success", "Pending"] },
  // 2. Opsi otomatis dari nilai unik data
  { key: "role", label: "Role" },
  // 3. Predikat kustom (mis. rentang nominal)
  {
    key: "amount",
    label: "Amount",
    options: ["< Rp 100.000", "≥ Rp 100.000"],
    match: (row, value) =>
      value.startsWith("<") ? row.nominal < 100000 : row.nominal >= 100000,
  },
];

<DataTable
  columns={columns}
  data={rows}
  rowKey={(row) => row.id}
  searchable
  filters={filters}
  selectable
  onSelectionChange={setSelected}
  onRowClick={setActive}
  defaultSort={{ key: "user", dir: "asc" }}
  pageSize={5}
  pageSizeOptions={[5, 10, 20]}
  stickyHeader
  maxHeight={420}
  loading={loading}
  emptyMessage="Tidak ada data"
/>

// Mode controlled + server-side: state dipegang parent, baris dari API
// tidak di-sort/slice/filter ulang oleh DataTable.
const [sort, setSort] = React.useState<DataTableSort | null>(null);
const [page, setPage] = React.useState(1);
const [pageSize, setPageSize] = React.useState(10);
const [search, setSearch] = React.useState("");
const [filterValues, setFilterValues] = React.useState<DataTableFilterValues>({});

<DataTable
  columns={columns}
  data={serverRows}
  rowKey={(row) => row.id}
  searchable
  search={search}
  onSearchChange={(value) => {
    setSearch(value);
    setPage(1);
  }}
  filters={filters}
  filterValues={filterValues}
  onFilterChange={(values) => {
    setFilterValues(values);
    setPage(1);
  }}
  sort={sort}
  onSortChange={setSort}
  page={page}
  onPageChange={setPage}
  pageSize={pageSize}
  onPageSizeChange={(size) => {
    setPageSize(size);
    setPage(1);
  }}
  totalRows={total}
  manualSorting
  manualPagination
  manualFiltering
  loading={loading}
/>`,

  chart: `import {
  AreaChart,
  LineChart,
  BarChart,
  HorizontalBarChart,
  StackedBarChart,
  DonutChart,
  Sparkline,
} from "@sofronzz/sekar-ui";

const data = [
  { label: "Sen", value: 32 },
  { label: "Sel", value: 45 },
];

<AreaChart data={data} height={180} />

<LineChart
  series={[
    { name: "Revenue", data },
    { name: "Target", data: target, color: "var(--k-color-gold)" },
  ]}
  height={200}
/>

<BarChart data={data} height={180} showValues />
<HorizontalBarChart data={data} />
<StackedBarChart data={stackData} height={180} />
<DonutChart data={data} centerLabel="Sesi" />
<Sparkline data={data} height={40} />`,

  tabs: `import { Tabs, TabsList, TabsTrigger, TabsContent } from "@sofronzz/sekar-ui";

<Tabs defaultValue="overview">
  <TabsList>
    <TabsTrigger value="overview">Overview</TabsTrigger>
    <TabsTrigger value="activity">Activity</TabsTrigger>
  </TabsList>
  <TabsContent value="overview">Konten overview…</TabsContent>
  <TabsContent value="activity">Konten aktivitas…</TabsContent>
</Tabs>

// Terkontrol: <Tabs value={tab} onValueChange={setTab}>`,

  "description-list": `import { DescriptionList, DescriptionItem } from "@sofronzz/sekar-ui";

<DescriptionList>
  <DescriptionItem label="Order ID">#TRX-78492</DescriptionItem>
  <DescriptionItem label="Customer">Ayu Lestari</DescriptionItem>
  <DescriptionItem label="Amount">Rp 50.000</DescriptionItem>
  <DescriptionItem label="Status">
    <Badge variant="success" size="sm">Success</Badge>
  </DescriptionItem>
</DescriptionList>`,

  timeline: `import { Timeline, TimelineItem } from "@sofronzz/sekar-ui";

<Timeline>
  <TimelineItem title="Order created" time="14:20" />
  <TimelineItem title="Payment received" time="14:21" tone="success" />
  <TimelineItem title="Processing" time="14:25" tone="warning" />
  <TimelineItem
    title="Completed"
    description="Order finished and received by the customer."
    time="14:30"
    tone="success"
  />
</Timeline>

// tone: "default" | "success" | "warning" | "danger"`,

  "content-state": `import { ContentState, Button } from "@sofronzz/sekar-ui";

<ContentState state="loading" title="Memuat…" />
<ContentState state="empty" title="Belum ada data" description="Tambahkan item baru." />
<ContentState
  state="error"
  title="Gagal memuat"
  description="Coba lagi beberapa saat."
  action={<Button size="sm" onClick={reload}>Coba lagi</Button>}
/>`,

  "file-upload": `import { useState } from "react";
import { FileUpload } from "@sofronzz/sekar-ui";

const [files, setFiles] = useState<File[]>([]);

<FileUpload
  value={files}
  onChange={setFiles}
  accept="image/*,.pdf"
  multiple
  maxSizeMb={10}
  maxFiles={5}
/>

// Properti: value, defaultValue, onChange(files), accept, multiple,
// maxSizeMb, maxFiles, disabled, label, hint, buttonLabel, messages`,

  "rich-text-editor": `import { useState } from "react";
import { RichTextEditor } from "@sofronzz/sekar-ui";

const [html, setHtml] = useState("<p>Halo <strong>Sekar</strong>!</p>");

<RichTextEditor
  value={html}
  onChange={setHtml}
  placeholder="Tulis konten…"
  minHeight={240}
/>

// Render di luar editor memakai class .k-prose
<article className="k-prose" dangerouslySetInnerHTML={{ __html: html }} />

// Integrasi Quill / TinyMCE / Summernote: bungkus dengan class
// .k-editor-quill / .k-editor-tinymce / .k-editor-summernote
// dan pakai .k-editor-content pada area kontennya.`,

  textarea: `import { Textarea, Label } from "@sofronzz/sekar-ui";

<div className="flex flex-col gap-1.5">
  <Label htmlFor="catatan">Catatan</Label>
  <Textarea id="catatan" placeholder="Tulis catatan…" rows={4} />
</div>`,

  "search-field": `import { SearchField } from "@sofronzz/sekar-ui";

const [query, setQuery] = React.useState("");

<SearchField
  value={query}
  onChange={(event) => setQuery(event.target.value)}
  placeholder="Cari game atau voucher…"
  shortcut="⌘K"
  containerClassName="max-w-sm"
/>`,

  select: `import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@sofronzz/sekar-ui";

const [value, setValue] = React.useState("id");

<Select value={value} onValueChange={setValue}>
  <SelectTrigger aria-label="Bahasa">
    <SelectValue />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="id">Bahasa Indonesia</SelectItem>
    <SelectItem value="en">English</SelectItem>
  </SelectContent>
</Select>`,

  "date-input": `import { DateInput, Label } from "@sofronzz/sekar-ui";

const [date, setDate] = React.useState("");

<Label htmlFor="tanggal">Tanggal</Label>
<DateInput
  id="tanggal"
  value={date}
  onChange={setDate} // nilai ISO: "yyyy-mm-dd"
/>

// defaultValue="2026-12-14" untuk mode tidak terkontrol`,

  "time-input": `import { TimeInput, Label } from "@sofronzz/sekar-ui";

const [time, setTime] = React.useState("09:30");

<Label htmlFor="waktu">Waktu</Label>
<TimeInput
  id="waktu"
  value={time}
  onChange={setTime} // format "HH:mm"
/>`,

  combobox: `import { Combobox, Label } from "@sofronzz/sekar-ui";

const [city, setCity] = React.useState("jakarta");

<Label htmlFor="kota">Kota</Label>
<Combobox
  id="kota"
  value={city}
  onChange={setCity}
  placeholder="Cari kota…"
  options={[
    { value: "jakarta", label: "Jakarta" },
    { value: "bandung", label: "Bandung" },
  ]}
/>`,

  alert: `import { Alert, AlertTitle, AlertDescription, AlertAction } from "@sofronzz/sekar-ui";

// Properti ringkas
<Alert
  variant="success"
  title="Tersimpan"
  description="Perubahan berhasil disimpan."
  action={<Button size="sm" variant="outline">Lihat</Button>}
  onClose={() => setClosed(true)}
/>

// Komposisi
<Alert variant="warning">
  <AlertTitle>Verifikasi diperlukan</AlertTitle>
  <AlertDescription>Verifikasi akun sebelum pencairan dana.</AlertDescription>
  <AlertAction>
    <Button size="sm" variant="outline">Verifikasi</Button>
  </AlertAction>
</Alert>

// variant: "info" | "success" | "warning" | "danger"; ada prop icon={false} dan closeLabel`,

  accordion: `import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@sofronzz/sekar-ui";

<Accordion type="single" collapsible defaultValue="shipping">
  <AccordionItem value="shipping">
    <AccordionTrigger>Shipping</AccordionTrigger>
    <AccordionContent>Orders ship within 1-2 business days.</AccordionContent>
  </AccordionItem>
  <AccordionItem value="returns">
    <AccordionTrigger>Returns</AccordionTrigger>
    <AccordionContent>Items can be returned within 14 days.</AccordionContent>
  </AccordionItem>
</Accordion>

// type="multiple" dengan value string[] / defaultValue string[]`,

  collapsible: `import { Collapsible, CollapsibleTrigger, CollapsibleContent } from "@sofronzz/sekar-ui";

<Collapsible className="gap-2" defaultOpen>
  <CollapsibleTrigger>Shipping details</CollapsibleTrigger>
  <CollapsibleContent>
    <div className="k-panel-alt rounded-md p-3 text-sm text-content-muted">
      Courier: Sekar Express · Tracking: SKR-889201
    </div>
  </CollapsibleContent>
</Collapsible>

// controlled: <Collapsible open={open} onOpenChange={setOpen}>`,

  carousel: `import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@sofronzz/sekar-ui";

// Mode dengan tombol prev/next + indikator bawah
<Carousel controls="both" loop>
  <CarouselContent>
    {slides.map((slide) => (
      <CarouselItem key={slide.id}>{slide.content}</CarouselItem>
    ))}
  </CarouselContent>
</Carousel>

// Mode tanpa tombol, tetap dengan indikator bawah
<Carousel controls="dots">
  <CarouselContent>...</CarouselContent>
</Carousel>

// controls: "none" | "buttons" | "dots" | "both"
// Kontrol manual juga bisa: <CarouselPrevious />, <CarouselNext />, <CarouselDots />
// CarouselItem default basis-full; override className="basis-1/2" untuk multi-slide`,

  "code-block": `import { CodeBlock } from "@sofronzz/sekar-ui";

<CodeBlock
  code={'import { Button } from "@sofronzz/sekar-ui";'}
  lang="tsx"
  labels={{ copy: "Salin", copied: "Tersalin!", copyAria: "Salin ke clipboard" }}
/>

// variant="flat" untuk gaya border tipis tanpa shadow pop`,

  avatar: `import { Avatar, AvatarGroup } from "@sofronzz/sekar-ui";

<Avatar src="/avatars/ayu.png" alt="Ayu Lestari" size="lg" status="online" />
<Avatar name="Budi Santoso" size="lg" />
<Avatar name="Citra Dewi" shape="square" />

<AvatarGroup max={3} size="md">
  <Avatar name="Ayu Lestari" />
  <Avatar name="Budi Santoso" />
  <Avatar name="Citra Dewi" />
  <Avatar name="Dedi Kurnia" />
</AvatarGroup>

// size: "xs" | "sm" | "md" | "lg" | "xl"
// shape: "circle" | "square"; status: "online" | "offline" | "away" | "busy"`,

  breadcrumb: `import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbSeparator,
  BreadcrumbPage,
} from "@sofronzz/sekar-ui";

<Breadcrumb>
  <BreadcrumbList>
    <BreadcrumbItem>
      <BreadcrumbLink href="/">Home</BreadcrumbLink>
    </BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem>
      <BreadcrumbPage>Detail</BreadcrumbPage>
    </BreadcrumbItem>
  </BreadcrumbList>
</Breadcrumb>

// Router link: <BreadcrumbLink asChild><Link to="/">Home</Link></BreadcrumbLink>`,

  "radio-group": `import { RadioGroup, RadioGroupItem } from "@sofronzz/sekar-ui";

<RadioGroup defaultValue="pro" onValueChange={setPlan} aria-label="Paket">
  <label className="flex items-center gap-2">
    <RadioGroupItem value="basic" /> Basic
  </label>
  <label className="flex items-center gap-2">
    <RadioGroupItem value="pro" /> Pro
  </label>
</RadioGroup>

// Mendukung name/required untuk form native dan navigasi ArrowUp/Down.`,

  slider: `import { Slider } from "@sofronzz/sekar-ui";

<Slider defaultValue={[40]} max={100} step={5} onValueChange={setValue} aria-label="Volume" />

// Rentang dengan dua thumb:
<Slider defaultValue={[20, 80]} max={100} aria-label="Rentang harga" />

// Selalu beri aria-label / aria-labelledby — diteruskan ke setiap thumb.`,

  popover: `import { Popover, PopoverTrigger, PopoverContent } from "@sofronzz/sekar-ui";

<Popover>
  <PopoverTrigger asChild>
    <Button variant="outline">Buka popover</Button>
  </PopoverTrigger>
  <PopoverContent aria-label="Detail akun">
    <p className="text-sm">Konten popover.</p>
  </PopoverContent>
</Popover>

// Beri accessible name pada PopoverContent (aria-label / aria-labelledby).`,

  "hover-card": `import { HoverCard, HoverCardTrigger, HoverCardContent } from "@sofronzz/sekar-ui";

<HoverCard openDelay={150}>
  <HoverCardTrigger href="/users/ayu">@ayu</HoverCardTrigger>
  <HoverCardContent aria-label="Profil Ayu">
    <p className="font-display font-bold">Ayu Lestari</p>
    <p className="text-xs text-content-muted">Admin · Jakarta</p>
  </HoverCardContent>
</HoverCard>`,

  "scroll-area": `import { ScrollArea } from "@sofronzz/sekar-ui";

<ScrollArea className="h-40 w-full">
  <div className="p-3">Konten panjang…</div>
</ScrollArea>

// orientation: "vertical" (default) | "horizontal" | "both"
// Primitif low-level juga diekspor: ScrollAreaViewport, ScrollAreaScrollbar, ScrollAreaThumb`,

  "context-menu": `import {
  ContextMenu,
  ContextMenuTrigger,
  ContextMenuContent,
  ContextMenuItem,
} from "@sofronzz/sekar-ui";

<ContextMenu>
  <ContextMenuTrigger asChild>
    <div className="k-panel-alt p-6 text-sm">Klik kanan di sini</div>
  </ContextMenuTrigger>
  <ContextMenuContent>
    <ContextMenuItem onSelect={copy}>Salin</ContextMenuItem>
    <ContextMenuItem onSelect={remove}>Hapus</ContextMenuItem>
  </ContextMenuContent>
</ContextMenu>`,

  menubar: `import {
  Menubar,
  MenubarMenu,
  MenubarTrigger,
  MenubarContent,
  MenubarItem,
} from "@sofronzz/sekar-ui";

<Menubar>
  <MenubarMenu>
    <MenubarTrigger>File</MenubarTrigger>
    <MenubarContent>
      <MenubarItem>Proyek baru</MenubarItem>
      <MenubarItem>Buka…</MenubarItem>
    </MenubarContent>
  </MenubarMenu>
</Menubar>`,

  "date-calendar": `import { DateCalendar } from "@sofronzz/sekar-ui";

<DateCalendar
  defaultValue="2024-01-15"
  defaultMonth="2024-01-01"
  onChange={setValue}
  min="2024-01-05"
  max="2024-02-20"
/>

// Props: value/defaultValue/onChange, month/defaultMonth/onMonthChange,
// min, max, isDateDisabled, weekStartsOn, showOutsideDays, range`,

  "date-range-picker": `import { DateRangePicker } from "@sofronzz/sekar-ui";

<DateRangePicker
  defaultValue={{ start: "2024-01-10", end: "2024-01-18" }}
  onChange={(range) => console.log(range)}
  name="period"
/>

// Saat name="period", submit input hidden period-start dan period-end.`,

  "command-palette": `import { CommandPalette } from "@sofronzz/sekar-ui";

const items = [
  { id: "new", label: "Proyek baru", group: "Proyek", shortcut: "⌘N" },
  { id: "settings", label: "Buka pengaturan", group: "Aplikasi", keywords: ["preferensi"] },
];

<CommandPalette
  open={open}
  onOpenChange={setOpen}
  items={items}
  onSelect={(item) => run(item.id)}
/>

// Navigasi: ArrowUp/Down, Home/End, Enter untuk memilih, Escape menutup.`,

  resizable: `import {
  ResizablePanelGroup,
  ResizablePanel,
  ResizableHandle,
} from "@sofronzz/sekar-ui";

<ResizablePanelGroup orientation="horizontal" className="h-64">
  <ResizablePanel defaultSize={40} minSize={20}>Panel kiri</ResizablePanel>
  <ResizableHandle withHandle />
  <ResizablePanel defaultSize={60} minSize={20}>Panel kanan</ResizablePanel>
</ResizablePanelGroup>

// orientation: "horizontal" | "vertical"; handle bisa di-resize via keyboard Arrow keys.`,

  "tree-view": `import { TreeView } from "@sofronzz/sekar-ui";

<TreeView
  items={[
    {
      id: "src",
      label: "src",
      children: [{ id: "button", label: "button.tsx" }],
    },
  ]}
  defaultExpandedIds={["src"]}
  onSelect={(id) => console.log(id)}
/>

// Keyboard: ArrowUp/Down, ArrowRight (expand/masuk), ArrowLeft (collapse/parent), Home/End, Enter/Space.`,
};
