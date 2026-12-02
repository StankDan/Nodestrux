import type { ReactNode } from "react";
import { t } from "../content/copy";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { HeadManager, RevealManager, ScrollManager } from "./managers";

export function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <HeadManager />
      <ScrollManager />
      <RevealManager />
      <a className="skip-link" href="#main">
        {t.nav.skipToContent}
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <Footer />
    </>
  );
}
