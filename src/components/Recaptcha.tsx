import { useEffect, useRef, useState } from "react";

interface Grecaptcha {
  render: (
    el: HTMLElement,
    params: {
      sitekey: string;
      theme: "light" | "dark";
      callback: (token: string) => void;
      "expired-callback": () => void;
      "error-callback": () => void;
    },
  ) => number;
}

declare global {
  interface Window {
    grecaptcha?: Grecaptcha;
    onRecaptchaLoad?: () => void;
  }
}

let apiPromise: Promise<void> | null = null;

/** Loads the reCAPTCHA v2 API once, on demand - only pages with the form ever contact Google. */
function loadApi(): Promise<void> {
  if (window.grecaptcha?.render) return Promise.resolve();
  apiPromise ??= new Promise((resolve, reject) => {
    window.onRecaptchaLoad = () => resolve();
    const script = document.createElement("script");
    script.src = `https://www.google.com/recaptcha/api.js?onload=onRecaptchaLoad&render=explicit&hl=en`;
    script.async = true;
    script.onerror = () => {
      apiPromise = null;
      script.remove();
      reject(new Error("reCAPTCHA failed to load"));
    };
    document.head.appendChild(script);
  });
  return apiPromise;
}

/**
 * reCAPTCHA v2 checkbox. Reports the token (or null once it expires) through onChange.
 * Re-renders with a fresh widget when resetKey changes or the site theme switches.
 */
export function Recaptcha({
  siteKey,
  resetKey,
  onChange,
  errorText,
}: {
  siteKey: string;
  resetKey: number;
  onChange: (token: string | null) => void;
  errorText: string;
}) {
  const host = useRef<HTMLDivElement>(null);
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;

    // A widget can't be re-rendered in place, so every render gets a new element.
    const render = () => {
      const box = host.current;
      if (!box || !window.grecaptcha?.render) return;
      box.replaceChildren();
      const el = document.createElement("div");
      box.appendChild(el);
      onChangeRef.current(null);
      window.grecaptcha.render(el, {
        sitekey: siteKey,
        theme: document.documentElement.dataset.theme === "dark" ? "dark" : "light",
        callback: (token) => onChangeRef.current(token),
        "expired-callback": () => onChangeRef.current(null),
        "error-callback": () => onChangeRef.current(null),
      });
    };

    loadApi().then(
      () => !cancelled && render(),
      () => !cancelled && setFailed(true),
    );

    const observer = new MutationObserver(render);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, [siteKey, resetKey]);

  return (
    <div className="recaptcha">
      <div ref={host} />
      {failed && (
        <p className="form__error" role="alert">
          {errorText}
        </p>
      )}
    </div>
  );
}
