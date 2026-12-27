import type { Localized } from "../../i18n";

const L = (id: string, en: string): Localized => ({ id, en });

/** Docs metadata for a component page (accessibility, responsive behavior, states). */
export interface ComponentDocsMeta {
  accessibility?: Localized[];
  responsive?: Localized;
  states?: string[];
}

const DEFAULT_RESPONSIVE = L(
  "Komponen mengikuti lebar container (w-full) dan aman dipakai di layout mobile; detail komposisi mengikuti breakpoint Tailwind yang dipakai aplikasi.",
  "The component follows its container width (w-full) and is safe in mobile layouts; composition details follow the Tailwind breakpoints used by your app.",
);

const DEFAULT_ACCESSIBILITY: Localized[] = [
  L(
    "Semua interaksi dapat diakses lewat keyboard dengan focus-visible ring yang konsisten.",
    "All interactions are keyboard accessible with consistent focus-visible rings.",
  ),
  L(
    "Gunakan aria-label atau elemen <label> yang terhubung untuk memberi nama aksesibel.",
    "Provide an accessible name via aria-label or an associated <label>.",
  ),
];

const META: Record<string, ComponentDocsMeta> = {
  button: {
    accessibility: [
      L(
        "Elemen native <button> dengan type default \"button\"; bisa diaktifkan dengan Enter/Space.",
        "Native <button> element with default type \"button\"; activates with Enter/Space.",
      ),
      L(
        "State disabled/loading menghormati atribut disabled dan tidak bisa difokus.",
        "Disabled/loading states honor disabled attributes and are not focusable.",
      ),
    ],
    responsive: L(
      "Ukuran tetap; gunakan className=\"w-full\" pada mobile dan flex-wrap pada baris tombol.",
      "Fixed sizes; use className=\"w-full\" on mobile and flex-wrap on button rows.",
    ),
  },
  input: {
    accessibility: [
      L(
        "Hubungkan <Label htmlFor> ke id input; error/deskripsi lewat aria-describedby.",
        "Connect <Label htmlFor> to the input id; wire errors via aria-describedby.",
      ),
      L("Mendukung atribut native seperti required, invalid, disabled.", "Supports native attributes such as required, invalid, disabled."),
    ],
    responsive: L("Lebar mengikuti container; gunakan w-full di dalam form.", "Width follows the container; use w-full inside forms."),
  },
  select: {
    accessibility: [
      L(
        "Trigger memiliki role combobox, daftar opsi memakai navigasi Arrow/Home/End/Enter.",
        "The trigger has the combobox role; options support Arrow/Home/End/Enter navigation.",
      ),
      L("Nilai terpilih diumumkan lewat SelectValue.", "The selected value is announced via SelectValue."),
    ],
  },
  combobox: {
    accessibility: [
      L(
        "Mendukung role combobox, aria-activedescendant, dan navigasi keyboard penuh.",
        "Supports combobox role, aria-activedescendant, and full keyboard navigation.",
      ),
      L("Opsi kosong menampilkan pesan empty yang terbaca screen reader.", "Empty state shows a screen-reader readable message."),
    ],
  },
  "date-input": {
    accessibility: [
      L(
        "Grid kalender mengikuti pola ARIA datepicker: roving tabindex, Arrow/Home/End/PageUp/PageDown, Enter/Space.",
        "The calendar grid follows the ARIA datepicker pattern: roving tabindex, Arrow/Home/End/PageUp/PageDown, Enter/Space.",
      ),
      L("Escape mengembalikan fokus ke input.", "Escape restores focus to the input."),
    ],
  },
  "time-input": {
    accessibility: [
      L(
        "Listbox jam/menit mendukung ArrowUp/Down/Home/End dan Escape mengembalikan fokus.",
        "Hour/minute listboxes support ArrowUp/Down/Home/End and Escape restores focus.",
      ),
    ],
  },
  checkbox: {
    accessibility: [
      L(
        "Mendukung checked, indeterminate, dan disabled; name/value submit via hidden input.",
        "Supports checked, indeterminate, and disabled; name/value submit through a hidden input.",
      ),
    ],
  },
  switch: {
    accessibility: [
      L(
        "Role switch dengan aria-checked dan dukungan name/value/required untuk form.",
        "Switch role with aria-checked and name/value/required form support.",
      ),
    ],
  },
  dialog: {
    accessibility: [
      L(
        "Focus trap otomatis, Escape menutup, fokus kembali ke trigger setelah ditutup.",
        "Automatic focus trap, Escape closes, focus returns to the trigger on close.",
      ),
      L("Wajib menyertakan DialogTitle dan gunakan DialogDescription bila perlu.", "Always include DialogTitle and use DialogDescription where useful."),
    ],
    responsive: L(
      "Panel memiliki max-w-lg dan margin viewport; sesuaikan className untuk layout mobile penuh.",
      "The panel uses max-w-lg and viewport margins; override className for full-screen mobile layouts.",
    ),
  },
  sheet: {
    accessibility: [
      L(
        "Berbagi perilaku aksesibel Radix Dialog: focus trap, Escape, dan pengembalian fokus.",
        "Shares Radix Dialog accessibility: focus trap, Escape, and focus restoration.",
      ),
    ],
    responsive: L(
      "Content menempel di tepi layar; cocok untuk drawer mobile.",
      "Content docks to the screen edge; ideal for mobile drawers.",
    ),
  },
  "dropdown-menu": {
    accessibility: [
      L(
        "Role menu/menuitem, navigasi Arrow, typeahead, Escape menutup dan fokus kembali ke trigger.",
        "menu/menuitem roles, Arrow navigation, typeahead, Escape closes and restores focus to the trigger.",
      ),
    ],
  },
  tooltip: {
    accessibility: [
      L(
        "Muncul saat hover dan fokus keyboard; konten terhubung lewat aria-describedby.",
        "Shows on hover and keyboard focus; content is linked via aria-describedby.",
      ),
      L("Jangan menaruh informasi kritis hanya di tooltip.", "Never place critical information only in a tooltip."),
    ],
  },
  toast: {
    accessibility: [
      L(
        "Region live mengumumkan toast; urutan fokus tetap di tombol dismiss.",
        "A live region announces toasts; focus order stays on the dismiss button.",
      ),
    ],
    responsive: L("Toast tersusun vertikal dan menyesuaikan lebar viewport mobile.", "Toasts stack vertically and adapt to mobile viewport width."),
  },
  tabs: {
    accessibility: [
      L(
        "Pola ARIA tabs dengan roving tabindex, Arrow kiri/kanan (atau atas/bawah untuk vertical), Home/End.",
        "ARIA tabs pattern with roving tabindex, Left/Right arrows (Up/Down for vertical), Home/End.",
      ),
    ],
  },
  accordion: {
    accessibility: [
      L(
        "Trigger memiliki aria-expanded/aria-controls; navigasi ArrowUp/Down/Home/End.",
        "Triggers expose aria-expanded/aria-controls; ArrowUp/Down/Home/End navigation.",
      ),
    ],
  },
  carousel: {
    accessibility: [
      L(
        "Kontrol prev/next berlabel lokal, dots memakai aria-current, dan animasi menghormati reduced-motion.",
        "Prev/next controls are localized, dots use aria-current, and motion respects reduced-motion.",
      ),
    ],
    responsive: L(
      "Slide default basis-full; gunakan className pada CarouselItem untuk multi-slide di layar besar.",
      "Slides default to basis-full; use className on CarouselItem for multi-slide on wide screens.",
    ),
  },
  "data-table": {
    accessibility: [
      L(
        "Semantik tabel native, aria-sort pada kolom terurut, checkbox seleksi berlabel, dan baris klik bisa dioperasikan Enter/Space.",
        "Native table semantics, aria-sort on sorted columns, labelled selection checkboxes, and keyboard-operable clickable rows.",
      ),
      L(
        "Label internal (search, filter, pagination, kolom) mengikuti locale aktif.",
        "Internal labels (search, filter, pagination, columns) follow the active locale.",
      ),
    ],
    responsive: L(
      "Tabel berada dalam container scroll horizontal; kolom sticky membantu di layar sempit.",
      "The table sits in a horizontal scroll container; sticky columns help on narrow screens.",
    ),
  },
  chart: {
    accessibility: [
      L(
        "Setiap chart punya role group berlabel ringkasan data dan mendukung Arrow/Home/End/Enter untuk inspeksi titik.",
        "Each chart exposes a group role with a data summary and supports Arrow/Home/End/Enter to inspect points.",
      ),
      L("Data summary diformat sesuai locale aktif.", "Data summaries are formatted with the active locale."),
    ],
    responsive: L(
      "SVG/HTML chart mengisi lebar container; gunakan height atau maxAxisLabels untuk layar sempit.",
      "SVG/HTML charts fill the container width; tune height or maxAxisLabels for narrow screens.",
    ),
  },
  "file-upload": {
    accessibility: [
      L(
        "Dropzone dapat diaktifkan dengan Enter/Space dan membuka file chooser; error validasi diumumkan.",
        "The dropzone activates with Enter/Space and opens the file chooser; validation errors are announced.",
      ),
    ],
  },
  "rich-text-editor": {
    accessibility: [
      L(
        "Toolbar memakai roving focus, area edit contenteditable berlabel, dan panel link memvalidasi URL.",
        "The toolbar uses roving focus, the contenteditable area is labelled, and the link panel validates URLs.",
      ),
      L(
        "HTML dari luar (paste/drop/value) disanitasi secara default; tetap sanitasi di server.",
        "External HTML (paste/drop/value) is sanitized by default; still sanitize on the server.",
      ),
    ],
    responsive: L("Toolbar wrap mengikuti lebar container; editor bisa diatur lewat minHeight.", "The toolbar wraps with container width; tune the editor with minHeight."),
  },
  alert: {
    accessibility: [
      L(
        "Variant danger memakai role alert; variant lain role status sehingga diumumkan tanpa memotong pembaca layar.",
        "Danger uses role alert; other variants use role status so they are announced politely.",
      ),
    ],
  },
  grid: {
    responsive: L(
      "Grid 12 kolom dengan breakpoint sm/md/lg/xl dan span per item.",
      "12-column grid with sm/md/lg/xl breakpoints and per-item span.",
    ),
  },
  pagination: {
    accessibility: [
      L(
        "Landmark <nav> berlabel lokal, halaman aktif aria-current, tombol prev/next berlabel.",
        "Localized <nav> landmark, aria-current on the active page, labelled prev/next buttons.",
      ),
    ],
    responsive: L("Tombol halaman diringkas dengan elipsis saat ruang terbatas.", "Page buttons collapse into ellipses when space is tight."),
  },
  avatar: {
    accessibility: [
      L(
        "Gambar memakai alt; fallback inisial memakai role img dengan nama dari name/alt.",
        "Images use alt; initials fallback uses role img named from name/alt.",
      ),
    ],
    responsive: L("Gunakan AvatarGroup max untuk meringkas daftar avatar di layar sempit.", "Use AvatarGroup max to collapse long avatar lists on narrow screens."),
  },
  breadcrumb: {
    accessibility: [
      L(
        "Landmark <nav> berlabel Breadcrumb, halaman aktif aria-current=page, separator aria-hidden.",
        "Labelled <nav> landmark, aria-current=page on the current page, aria-hidden separators.",
      ),
    ],
    responsive: L("Daftar wrap otomatis sehingga breadcrumb panjang tidak overflow.", "The list wraps automatically so long trails do not overflow."),
  },
  "radio-group": {
    accessibility: [
      L(
        "Role radiogroup dengan roving focus; ArrowUp/Down memilih opsi berikutnya.",
        "radiogroup role with roving focus; ArrowUp/Down selects the next option.",
      ),
    ],
  },
  slider: {
    accessibility: [
      L(
        "Setiap thumb memiliki role slider dengan aria-valuemin/max/now dan navigasi Arrow/Home/End.",
        "Each thumb exposes the slider role with aria-valuemin/max/now and Arrow/Home/End navigation.",
      ),
      L("Teruskan aria-label/aria-labelledby agar thumb memiliki nama.", "Pass aria-label/aria-labelledby so thumbs have names."),
    ],
  },
  popover: {
    accessibility: [
      L(
        "Fokus masuk ke konten saat dibuka, Escape menutup, klik di luar menutup dan fokus kembali.",
        "Focus moves into the content on open, Escape closes, outside click closes and restores focus.",
      ),
      L("Beri accessible name pada PopoverContent.", "Give PopoverContent an accessible name."),
    ],
  },
  "hover-card": {
    accessibility: [
      L(
        "Terbuka saat hover dan fokus keyboard; konten tidak menjebak fokus.",
        "Opens on hover and keyboard focus; content does not trap focus.",
      ),
    ],
  },
  "scroll-area": {
    accessibility: [
      L(
        "Viewport dapat difokus dan di-scroll dengan keyboard; scrollbar kustom hanya dekoratif.",
        "The viewport is focusable and scrollable by keyboard; custom scrollbars are decorative.",
      ),
    ],
  },
  "context-menu": {
    accessibility: [
      L(
        "Terbuka lewat klik kanan, tombol ContextMenu, atau Shift+F10; navigasi Arrow dan Escape.",
        "Opens via right-click, the ContextMenu key, or Shift+F10; Arrow navigation and Escape.",
      ),
    ],
  },
  menubar: {
    accessibility: [
      L(
        "Role menubar dengan navigasi Arrow kiri/kanan antar menu dan Arrow bawah untuk membuka.",
        "menubar role with Left/Right arrows between menus and ArrowDown to open.",
      ),
    ],
  },
  "date-calendar": {
    accessibility: [
      L(
        "Grid role=grid dengan roving tabindex, aria-selected, aria-current=date untuk hari ini, dan navigasi bulan.",
        "role=grid with roving tabindex, aria-selected, aria-current=date for today, and month navigation.",
      ),
      L("Nama bulan/hari dan awal minggu mengikuti locale.", "Month/weekday names and week start follow the locale."),
    ],
  },
  "date-range-picker": {
    accessibility: [
      L(
        "Trigger memiliki accessible name dari nilai/placeholder; memilih start lalu end (urutan terbalik dinormalisasi).",
        "The trigger takes its accessible name from the value/placeholder; pick start then end (reversed order normalized).",
      ),
    ],
    responsive: L(
      "Dua kalender tampil berdampingan di layar ≥ sm, satu kalender di mobile.",
      "Two calendars sit side by side at ≥ sm, one calendar on mobile.",
    ),
  },
  "command-palette": {
    accessibility: [
      L(
        "Dialog dengan combobox input dan aria-activedescendant; Arrow/Home/End/Enter untuk navigasi.",
        "Dialog with combobox input and aria-activedescendant; Arrow/Home/End/Enter navigation.",
      ),
    ],
    responsive: L("Panel diposisikan dekat atas viewport dan lebar maksimal mengikuti layar.", "The panel sits near the top of the viewport with a max width that fits the screen."),
  },
  resizable: {
    accessibility: [
      L(
        "Handle memiliki role separator dengan aria-valuenow/min/max dan bisa di-resize dengan Arrow keys.",
        "Handles expose the separator role with aria-valuenow/min/max and resize with Arrow keys.",
      ),
    ],
  },
  "tree-view": {
    accessibility: [
      L(
        "Pola WAI-ARIA tree: roving tabindex, ArrowRight expand/masuk, ArrowLeft collapse/parent, Enter/Space memilih.",
        "WAI-ARIA tree pattern: roving tabindex, ArrowRight expands/enters, ArrowLeft collapses/goes to parent, Enter/Space selects.",
      ),
    ],
  },
};

/** Resolve docs metadata for a component with sensible defaults. */
export function getComponentDocsMeta(docId: string): Required<ComponentDocsMeta> {
  const meta = META[docId] ?? {};
  return {
    accessibility: meta.accessibility ?? DEFAULT_ACCESSIBILITY,
    responsive: meta.responsive ?? DEFAULT_RESPONSIVE,
    states: meta.states ?? ["default", "hover", "focus-visible", "disabled"],
  };
}
