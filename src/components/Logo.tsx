import { site } from "../config/site";

/**
 * Full Nodestrux logo (mark + wordmark) from the logo package. Both variants are rendered and CSS shows
 * the one that matches the active theme, so there is no flash or swap after hydration.
 * The surrounding link carries the accessible name, so the images are decorative.
 */
export function Logo() {
  return (
    <span className="logo" title={site.name}>
      <img className="logo__img logo__img--light" src="/logo.svg" alt="" width={183} height={40} />
      <img className="logo__img logo__img--dark" src="/logo-dark.svg" alt="" width={183} height={40} />
    </span>
  );
}
