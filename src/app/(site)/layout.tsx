import { ViewTransition, type ReactNode } from "react";
import FloatingWhatsApp from "@/components/site/FloatingWhatsApp";
import SiteFooter from "@/components/site/SiteFooter";
import SiteHeader from "@/components/site/SiteHeader";

/* Shell for the inner pages. Home and Services carry their own header and
   footer, so they stay outside this route group. */
export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-brand-surface">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-brand-mulberry-wine focus:text-brand-champagne-blush focus:px-5 focus:py-3 font-brand-body text-sm">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main" className="flex-1">
        <ViewTransition default="page-fade">
          <div>{children}</div>
        </ViewTransition>
      </main>
      <SiteFooter />
      <FloatingWhatsApp />
    </div>
  );
}
