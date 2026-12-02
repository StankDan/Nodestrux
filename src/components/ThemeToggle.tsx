import { t } from "../content/copy";
import { Icon } from "./Icon";

/** Keep in sync with the inline script in index.html, which applies the theme before first paint. */
const storageKey = "theme";
const themeColors = { light: "#f6f8fc", dark: "#0b1120" };

/**
 * Light/dark switch. Both icons are always rendered and CSS shows the right one from
 * <html data-theme>, so the prerendered HTML never disagrees with the visitor's theme.
 */
export function ThemeToggle({ className = "" }: { className?: string }) {

  const toggle = () => {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";

    root.classList.add("theme-transition");
    root.dataset.theme = next;
    window.setTimeout(() => root.classList.remove("theme-transition"), 400);

    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", themeColors[next]);
    try {
      localStorage.setItem(storageKey, next);
    } catch {
      // Storage blocked (private mode etc.) - the choice just won't be remembered.
    }
  };

  return (
    <button type="button" className={`theme-toggle ${className}`.trim()} onClick={toggle} aria-label={t.nav.toggleTheme} title={t.nav.toggleTheme}>
      <Icon name="sun" className="icon theme-toggle__sun" />
      <Icon name="moon" className="icon theme-toggle__moon" />
    </button>
  );
}
