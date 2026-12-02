import type { MouseEvent, ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { matchPath, pathFor } from "../routes";

/**
 * Logo link: always lands on the top of the home page. Already on the home page,
 * a plain click scrolls smoothly back to the top instead of doing nothing.
 * Middle-click / ctrl-click / "open in new tab" keep their normal behaviour.
 */
export function HomeLink({
  className,
  label,
  onNavigate,
  children,
}: {
  className?: string;
  label: string;
  onNavigate?: () => void;
  children: ReactNode;
}) {
  const { pathname, hash } = useLocation();

  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onNavigate?.();
    const plainClick = e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey;
    if (plainClick && !hash && matchPath(pathname) === "home") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <Link to={pathFor("home")} className={className} aria-label={label} onClick={onClick}>
      {children}
    </Link>
  );
}
