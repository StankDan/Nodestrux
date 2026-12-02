import { useEffect, useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";
import { matchPath } from "../routes";
import { renderHead } from "../seo/head";

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/** Keeps <title>, meta and JSON-LD in sync during client-side navigation. */
export function HeadManager() {
  const page = matchPath(useLocation().pathname);

  useEffect(() => {
    document.head.querySelectorAll("[data-seo]").forEach((el) => el.remove());
    document.head.insertAdjacentHTML("beforeend", renderHead(page));
  }, [page]);

  return null;
}

/** Scrolls to the top on page change, or to the element named in the URL hash. */
export function ScrollManager() {
  const { pathname, hash } = useLocation();

  useIsoLayoutEffect(() => {
    if (hash) {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname, hash]);

  return null;
}

/** Fades `.reveal` elements in as they enter the viewport. Content stays visible without JS. */
export function RevealManager() {
  const { pathname } = useLocation();

  useEffect(() => {
    const items = Array.from(document.querySelectorAll<HTMLElement>(".reveal:not(.is-visible)"));
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    items.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
