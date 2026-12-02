import type { ComponentType } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { Layout } from "./components/Layout";
import { About } from "./pages/About";
import { Contact } from "./pages/Contact";
import { Expertise } from "./pages/Expertise";
import { Faq } from "./pages/Faq";
import { Home } from "./pages/Home";
import { Distribution, Insurance, RealEstate } from "./pages/Industry";
import { Cookies, Privacy, Terms } from "./pages/Legal";
import { NotFound } from "./pages/NotFound";
import { Pricing } from "./pages/Pricing";
import { Process } from "./pages/Process";
import { Services } from "./pages/Services";
import { WhyUs } from "./pages/WhyUs";
import { matchPath, type RouteKey } from "./routes";

const pages: Record<RouteKey, ComponentType> = {
  home: Home,
  services: Services,
  insurance: Insurance,
  distribution: Distribution,
  realestate: RealEstate,
  pricing: Pricing,
  expertise: Expertise,
  why: WhyUs,
  process: Process,
  about: About,
  faq: Faq,
  contact: Contact,
  terms: Terms,
  privacy: Privacy,
  cookies: Cookies,
};

function PageRouter() {
  const key = matchPath(useLocation().pathname);
  const Page = key ? pages[key] : NotFound;

  return (
    <Layout>
      <Page />
    </Layout>
  );
}

export function App() {
  return (
    <Routes>
      <Route path="*" element={<PageRouter />} />
    </Routes>
  );
}
