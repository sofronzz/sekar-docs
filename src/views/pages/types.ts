import type { ComponentType } from "react";

/** App page IDs that can be previewed from the Pages menu. */
export type AppPageId =
  | "dashboard"
  | "transactions"
  | "users"
  | "analytics"
  | "settings";

/** Route paths for app pages (used by links from page examples). */
export const APP_PAGE_PATH: Record<AppPageId, string> = {
  dashboard: "/",
  transactions: "/transactions",
  users: "/users",
  analytics: "/analytics",
  settings: "/settings",
};

/** Props received by every page example. */
export interface PagePreviewProps {
  /** Navigate to another page example (e.g. Login to Register). */
  onSelectExample: (id: string) => void;
  /** Navigate to an actual app page. */
  onNavigate: (page: AppPageId) => void;
}

/** Component type for a page example. */
export type PageExampleComponent = ComponentType<PagePreviewProps>;
