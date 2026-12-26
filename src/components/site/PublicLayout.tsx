import type { ReactNode } from "react";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";

/** Header + page content + footer, used by every public (logged-out) page. */
export function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <div className="site-theme min-h-screen bg-background overflow-x-hidden flex flex-col">
      <SiteHeader />
      {/* div, not <main>: the global mobile "compact" rules target `main` and would squash this design. */}
      <div role="main" className="flex-1">
        {children}
      </div>
      <SiteFooter />
    </div>
  );
}
