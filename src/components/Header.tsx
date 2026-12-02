import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { site } from "../config/site";
import { t } from "../content/copy";
import { matchPath, pathFor, type RouteKey } from "../routes";
import { HomeLink } from "./HomeLink";
import { Icon } from "./Icon";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";

type MenuId = "services" | "industries";

const industryKeys: RouteKey[] = ["insurance", "distribution", "realestate"];
const linkKeys: RouteKey[] = ["process", "about", "pricing"];

export function Header() {
  const { pathname, hash } = useLocation();
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState<MenuId | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const current = matchPath(pathname);

  const menus: { id: MenuId; label: string; active: boolean; items: { to: string; label: string }[] }[] = [
    {
      id: "services",
      label: t.nav.services,
      active: current === "services",
      items: [
        { to: pathFor("services"), label: t.nav.allServices },
        ...t.services.groups.map((g) => ({ to: pathFor("services", g.id), label: g.title })),
      ],
    },
    {
      id: "industries",
      label: t.nav.industries,
      active: !!current && industryKeys.includes(current),
      items: industryKeys.map((key) => ({ to: pathFor(key), label: t.nav[key] })),
    },
  ];

  useEffect(() => {
    setOpen(false);
    setMenu(null);
  }, [pathname, hash]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("no-scroll", open);
  }, [open]);

  // Escape closes the dropdown first, then the mobile menu; a click outside closes the dropdown.
  useEffect(() => {
    if (!open && !menu) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (menu) setMenu(null);
      else setOpen(false);
    };
    const onPointer = (e: PointerEvent) => {
      if (menu && !navRef.current?.contains(e.target as Node)) setMenu(null);
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open, menu]);

  return (
    <header
      className={`header${scrolled ? " header--scrolled" : ""}${open ? " header--open" : ""}`}
    >
      <div className="container header__inner">
        <HomeLink
          className="header__brand"
          label={`${site.name} - ${t.nav.home}`}
          onNavigate={() => setOpen(false)}
        >
          <Logo />
        </HomeLink>

        <nav className="header__nav" id="main-nav" aria-label="Main" ref={navRef}>
          <ul>
            {menus.map((m) => (
              <li key={m.id} className="header__menu" data-open={menu === m.id}>
                <button
                  type="button"
                  className={`header__link header__trigger${m.active ? " active" : ""}`}
                  aria-expanded={menu === m.id}
                  aria-controls={`menu-${m.id}`}
                  onClick={() => setMenu((v) => (v === m.id ? null : m.id))}
                >
                  {m.label}
                  <Icon name="chevron" className="header__chevron" />
                </button>
                <div className="header__dropdown" id={`menu-${m.id}`}>
                  <ul className="header__panel">
                    {m.items.map((item) => (
                      <li key={item.to}>
                        <Link to={item.to} className="header__sublink">
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
            {linkKeys.map((key) => (
              <li key={key}>
                <NavLink to={pathFor(key)} className="header__link">
                  {t.nav[key]}
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="header__actions">
            <ThemeToggle />
            <Link
              to={pathFor("contact")}
              className="btn btn--primary btn--sm"
            >
              {t.nav.cta}
            </Link>
          </div>
        </nav>

        {/* Mobile only: theme switch stays in the top bar next to the menu button. */}
        <ThemeToggle className="header__theme" />

        <button
          type="button"
          className="header__toggle"
          aria-expanded={open}
          aria-controls="main-nav"
          aria-label={open ? t.nav.close : t.nav.menu}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
