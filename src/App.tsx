import * as React from "react";
import { HashRouter, Route, Routes } from "react-router-dom";
import { ContentState, ToastProvider, TooltipProvider } from "@sofronzz/sekar-ui";
import { LanguageProvider } from "./i18n";
import { LandingPage } from "./site/LandingPage";
import { LegacyOrNotFound, SiteLayout } from "./site/SiteLayout";
import { DocsLayout, DocsLoading } from "./site/docs/DocsLayout";
import { DocsPage } from "./site/docs/DocsPage";
import { DocsHome } from "./site/docs/DocsHome";

const Shell = React.lazy(() =>
  import("./dashboard/Shell").then((module) => ({ default: module.Shell })),
);
const DocsComponents = React.lazy(() =>
  import("./site/docs/DocsComponents").then((module) => ({ default: module.DocsComponents })),
);
const DocsReleasesPage = React.lazy(() =>
  import("./site/docs/DocsReleasesPage").then((module) => ({
    default: module.DocsReleasesPage,
  })),
);
const ComponentDetailPage = React.lazy(() =>
  import("./site/docs/ComponentDetailPage").then((module) => ({
    default: module.ComponentDetailPage,
  })),
);

/** Simple loading fallback while the dashboard/docs chunk loads. */
function LoadingScreen() {
  return (
    <div className="relative z-10 mx-auto max-w-6xl p-4">
      <div className="k-panel p-8">
        <ContentState state="loading" title="Loading…" />
      </div>
    </div>
  );
}

/**
 * Root of the application: global providers + public site router (landing & docs)
 * plus the preview dashboard under `/preview`.
 */
export function App() {
  return (
    <LanguageProvider>
      <TooltipProvider delayDuration={200}>
        <ToastProvider>
          <HashRouter>
            <Routes>
              <Route
                path="/preview/*"
                element={
                  <React.Suspense fallback={<LoadingScreen />}>
                    <Shell />
                  </React.Suspense>
                }
              />

              <Route element={<SiteLayout />}>
                <Route path="/" element={<LandingPage />} />
                <Route path="/docs" element={<DocsLayout />}>
                  <Route index element={<DocsHome />} />
                  <Route
                    path="components"
                    element={
                      <React.Suspense fallback={<DocsLoading />}>
                        <DocsComponents />
                      </React.Suspense>
                    }
                  />
                  <Route
                    path="components/:componentId"
                    element={
                      <React.Suspense fallback={<DocsLoading />}>
                        <ComponentDetailPage />
                      </React.Suspense>
                    }
                  />
                  <Route
                    path="releases"
                    element={
                      <React.Suspense fallback={<DocsLoading />}>
                        <DocsReleasesPage />
                      </React.Suspense>
                    }
                  />
                  <Route path=":sectionId" element={<DocsPage />} />
                </Route>
                <Route path="*" element={<LegacyOrNotFound />} />
              </Route>
            </Routes>
          </HashRouter>
        </ToastProvider>
      </TooltipProvider>
    </LanguageProvider>
  );
}
