/** Product status. */
export type ProductStatus = "active" | "draft" | "archived";

/** Product category. */
export type ProductCategory =
  | "voucher"
  | "topup"
  | "joki"
  | "subscription"
  | "accessories";

/** Stock is considered low when below this value. */
export const LOW_STOCK_THRESHOLD = 10;

/** Data for a single product on the management page. */
export interface Product {
  id: string;
  name: string;
  sku: string;
  category: ProductCategory;
  /** Unit price (rupiah). */
  price: number;
  stock: number;
  /** Total units sold. */
  sold: number;
  status: ProductStatus;
  updatedAt: string;
  description: { id: string; en: string };
  /** Sales for the last 7 days (units). */
  salesHistory: number[];
  /** Index signature to stay compatible with the generic DataTable. */
  [key: string]: unknown;
}

const CATEGORY_DESCRIPTION: Record<ProductCategory, { id: string; en: string }> = {
  voucher: {
    id: "Voucher digital yang dikirim otomatis setelah pembayaran terkonfirmasi.",
    en: "Digital voucher delivered automatically once payment is confirmed.",
  },
  topup: {
    id: "Top up saldo game yang diproses otomatis melalui provider resmi.",
    en: "Game currency top-up processed automatically through the official provider.",
  },
  joki: {
    id: "Layanan jasa yang dikerjakan manual oleh tim operasional.",
    en: "Service product handled manually by the operations team.",
  },
  subscription: {
    id: "Langganan bulanan dengan perpanjangan otomatis opsional.",
    en: "Monthly subscription with optional auto-renewal.",
  },
  accessories: {
    id: "Produk aksesoris fisik dengan pengiriman melalui kurir.",
    en: "Physical accessory product shipped via courier.",
  },
};

type ProductSeed = {
  id: string;
  name: string;
  sku: string;
  category: ProductCategory;
  price: number;
  stock: number;
  sold: number;
  status: ProductStatus;
  updatedAt: string;
};

const SEEDS: ProductSeed[] = [
  {
    id: "PRD-2001",
    name: "Botak Coin 100",
    sku: "BOT-COIN-100",
    category: "voucher",
    price: 15000,
    stock: 82,
    sold: 1240,
    status: "active",
    updatedAt: "2026-12-11T09:20:00Z",
  },
  {
    id: "PRD-2002",
    name: "Diamond ML 86",
    sku: "MLBB-DIA-86",
    category: "topup",
    price: 25000,
    stock: 64,
    sold: 2140,
    status: "active",
    updatedAt: "2026-12-11T08:45:00Z",
  },
  {
    id: "PRD-2003",
    name: "UC PUBG 60",
    sku: "PUBG-UC-60",
    category: "topup",
    price: 15000,
    stock: 31,
    sold: 980,
    status: "active",
    updatedAt: "2026-12-10T16:10:00Z",
  },
  {
    id: "PRD-2004",
    name: "Genesis Crystal 300",
    sku: "GI-GC-300",
    category: "topup",
    price: 79000,
    stock: 8,
    sold: 410,
    status: "active",
    updatedAt: "2026-12-10T11:30:00Z",
  },
  {
    id: "PRD-2005",
    name: "Joki Rank ML Epic",
    sku: "JOKI-ML-EPIC",
    category: "joki",
    price: 200000,
    stock: 48,
    sold: 132,
    status: "active",
    updatedAt: "2026-12-09T14:05:00Z",
  },
  {
    id: "PRD-2006",
    name: "Google Play 100K",
    sku: "GPLAY-100",
    category: "voucher",
    price: 98000,
    stock: 0,
    sold: 720,
    status: "active",
    updatedAt: "2026-12-09T10:15:00Z",
  },
  {
    id: "PRD-2007",
    name: "Netflix Premium 1 Bulan",
    sku: "NFLX-PREM-1M",
    category: "subscription",
    price: 54000,
    stock: 120,
    sold: 860,
    status: "active",
    updatedAt: "2026-12-08T18:40:00Z",
  },
  {
    id: "PRD-2008",
    name: "Spotify Premium 1 Bulan",
    sku: "SPTF-PREM-1M",
    category: "subscription",
    price: 45000,
    stock: 96,
    sold: 640,
    status: "active",
    updatedAt: "2026-12-08T13:25:00Z",
  },
  {
    id: "PRD-2009",
    name: "Steam Wallet 60K",
    sku: "STM-WALLET-60",
    category: "voucher",
    price: 60000,
    stock: 5,
    sold: 510,
    status: "active",
    updatedAt: "2026-12-07T15:50:00Z",
  },
  {
    id: "PRD-2010",
    name: "Mobile Legends Skin Pack",
    sku: "MLBB-SKIN-PACK",
    category: "voucher",
    price: 35000,
    stock: 22,
    sold: 350,
    status: "draft",
    updatedAt: "2026-12-07T09:10:00Z",
  },
  {
    id: "PRD-2011",
    name: "Joki Rank ML Mythic",
    sku: "JOKI-ML-MYTHIC",
    category: "joki",
    price: 450000,
    stock: 12,
    sold: 64,
    status: "active",
    updatedAt: "2026-12-06T17:35:00Z",
  },
  {
    id: "PRD-2012",
    name: "Genshin Welkin Moon",
    sku: "GI-WELKIN",
    category: "subscription",
    price: 79000,
    stock: 0,
    sold: 380,
    status: "active",
    updatedAt: "2026-12-06T11:20:00Z",
  },
  {
    id: "PRD-2013",
    name: "Mouse Gaming Pro",
    sku: "ACC-MOUSE-PRO",
    category: "accessories",
    price: 275000,
    stock: 18,
    sold: 42,
    status: "active",
    updatedAt: "2026-12-05T14:55:00Z",
  },
  {
    id: "PRD-2014",
    name: "Keyboard Mechanical 60%",
    sku: "ACC-KEYB-60",
    category: "accessories",
    price: 520000,
    stock: 7,
    sold: 28,
    status: "active",
    updatedAt: "2026-12-05T10:05:00Z",
  },
  {
    id: "PRD-2015",
    name: "Steam Wallet 120K",
    sku: "STM-WALLET-120",
    category: "voucher",
    price: 118000,
    stock: 40,
    sold: 290,
    status: "archived",
    updatedAt: "2026-11-30T09:00:00Z",
  },
  {
    id: "PRD-2016",
    name: "Discord Nitro 1 Bulan",
    sku: "DSC-NITRO-1M",
    category: "subscription",
    price: 65000,
    stock: 30,
    sold: 175,
    status: "draft",
    updatedAt: "2026-11-29T16:45:00Z",
  },
];

/** Deterministic 7-day sales history per product. */
function buildSales(seed: number): number[] {
  return Array.from({ length: 7 }, (_, day) => 6 + ((seed * 7 + day * 5) % 38));
}

/** Demo product dataset. */
export const products: Product[] = SEEDS.map((seed, index) => ({
  ...seed,
  description: CATEGORY_DESCRIPTION[seed.category],
  salesHistory: buildSales(index + 1),
}));
