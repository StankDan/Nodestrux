import { useState, type ChangeEvent, type FormEvent } from "react";
import { site } from "../config/site";
import { t } from "../content/copy";
import { Icon } from "./Icon";
import { Recaptcha } from "./Recaptcha";

type Field = "name" | "email" | "company" | "interest" | "timeline" | "message";
type Values = Record<Field, string> & { consent: boolean; website: string };
type Status = "idle" | "sending" | "success" | "error";

/** Netlify Forms name - must match the name attribute on the rendered <form>. */
const FORM_NAME = "contact";

const empty: Values = {
  name: "",
  email: "",
  company: "",
  interest: "",
  timeline: "",
  message: "",
  consent: false,
  website: "",
};
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function ContactForm() {
  const f = t.contact.form;
  const [values, setValues] = useState<Values>(empty);
  const [errors, setErrors] = useState<
    Partial<Record<Field | "consent", string>>
  >({});
  const [status, setStatus] = useState<Status>("idle");
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const [captchaKey, setCaptchaKey] = useState(0);

  // Send stays disabled until every required field is filled and the captcha is solved.
  const canSubmit =
    !!values.name.trim() &&
    emailPattern.test(values.email.trim()) &&
    !!values.message.trim() &&
    values.consent &&
    !!captchaToken &&
    status !== "sending";

  const update = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const { name, value, type } = e.target;
    const next =
      type === "checkbox" ? (e.target as HTMLInputElement).checked : value;
    setValues((v) => ({ ...v, [name]: next }));
    if (errors[name as Field])
      setErrors((err) => ({ ...err, [name]: undefined }));
  };

  /** Flag a malformed e-mail on blur - otherwise the disabled button would give no hint why. */
  const checkEmail = () => {
    const email = values.email.trim();
    if (email && !emailPattern.test(email))
      setErrors((err) => ({ ...err, email: f.invalidEmail }));
  };

  const validate = () => {
    const err: typeof errors = {};
    if (!values.name.trim()) err.name = f.required;
    if (!values.email.trim()) err.email = f.required;
    else if (!emailPattern.test(values.email.trim()))
      err.email = f.invalidEmail;
    if (!values.message.trim()) err.message = f.required;
    if (!values.consent) err.consent = f.required;
    setErrors(err);
    if (!captchaToken) return false;
    return Object.keys(err).length === 0;
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (values.website) return; // honeypot - bots fill hidden fields
    if (!validate()) {
      const first = e.currentTarget.querySelector<HTMLElement>(
        "[aria-invalid='true']",
      );
      first?.focus();
      return;
    }

    const payload = {
      name: values.name.trim(),
      email: values.email.trim(),
      company: values.company.trim(),
      interest: values.interest,
      timeline: values.timeline,
      message: values.message.trim(),
      page: typeof window !== "undefined" ? window.location.href : "",
      // Verify server-side with the reCAPTCHA secret key before accepting the message.
      recaptchaToken: captchaToken,
    };

    setStatus("sending");
    try {
      // Without a custom endpoint, submit to Netlify Forms: it matches the prerendered
      // <form name="contact" data-netlify> by "form-name" and emails the configured inbox.
      const res = site.formEndpoint
        ? await fetch(site.formEndpoint, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json",
            },
            body: JSON.stringify(payload),
          })
        : await fetch("/", {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body: new URLSearchParams({
              "form-name": FORM_NAME,
              name: payload.name,
              email: payload.email,
              company: payload.company,
              interest: payload.interest,
              timeline: payload.timeline,
              message: payload.message,
              consent: "yes",
              page: payload.page,
              "g-recaptcha-response": payload.recaptchaToken ?? "",
            }).toString(),
          });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("success");
      setValues(empty);
    } catch {
      setStatus("error");
      // Tokens are single-use: a retry needs a fresh check.
      setCaptchaKey((k) => k + 1);
    }
  };

  if (status === "success") {
    return (
      <div className="form-success card" role="status">
        <span className="card__icon">
          <Icon name="check" />
        </span>
        <h2 className="card__title">{f.successTitle}</h2>
        <p>{f.successText}</p>
        <button
          type="button"
          className="btn btn--ghost"
          onClick={() => setStatus("idle")}
        >
          {f.sendAnother}
        </button>
      </div>
    );
  }

  const fieldProps = (name: Field) => ({
    id: `cf-${name}`,
    name,
    value: values[name],
    onChange: update,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `cf-${name}-error` : undefined,
  });

  const error = (name: Field | "consent") =>
    errors[name] && (
      <span className="field__error" id={`cf-${name}-error`}>
        {errors[name]}
      </span>
    );

  return (
    <form
      className="form card"
      name={FORM_NAME}
      method="POST"
      data-netlify="true"
      // Netlify verifies "g-recaptcha-response" with SITE_RECAPTCHA_SECRET and rejects failures.
      data-netlify-recaptcha="true"
      netlify-honeypot="website"
      onSubmit={onSubmit}
      noValidate
    >
      <input type="hidden" name="form-name" value={FORM_NAME} />
      <input type="hidden" name="page" value="" />
      <div className="form__grid">
        <label className="field" htmlFor="cf-name">
          <span className="field__label">{f.name} *</span>
          <input
            type="text"
            autoComplete="name"
            required
            {...fieldProps("name")}
          />
          {error("name")}
        </label>
        <label className="field" htmlFor="cf-email">
          <span className="field__label">{f.email} *</span>
          <input
            type="email"
            autoComplete="email"
            inputMode="email"
            required
            onBlur={checkEmail}
            {...fieldProps("email")}
          />
          {error("email")}
        </label>
        <label className="field" htmlFor="cf-company">
          <span className="field__label">{f.company}</span>
          <input
            type="text"
            autoComplete="organization"
            {...fieldProps("company")}
          />
        </label>
        <label className="field" htmlFor="cf-interest">
          <span className="field__label">{f.interest}</span>
          <select {...fieldProps("interest")}>
            <option value="">{f.interestPlaceholder}</option>
            {f.interestOptions.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </label>
      </div>

      <fieldset className="field">
        <legend className="field__label">{f.timeline}</legend>
        <div className="chips">
          {f.timelineOptions.map((o) => (
            <label
              key={o}
              className={`chip${values.timeline === o ? " chip--active" : ""}`}
            >
              <input
                type="radio"
                name="timeline"
                value={o}
                checked={values.timeline === o}
                onChange={update}
              />
              {o}
            </label>
          ))}
        </div>
      </fieldset>

      <label className="field" htmlFor="cf-message">
        <span className="field__label">{f.message} *</span>
        <textarea
          rows={6}
          placeholder={f.messagePlaceholder}
          required
          {...fieldProps("message")}
        />
        {error("message")}
      </label>

      <label className="hp" aria-hidden="true">
        Website
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={update}
        />
      </label>

      <label className="consent">
        <input
          type="checkbox"
          name="consent"
          checked={values.consent}
          onChange={update}
          aria-invalid={errors.consent ? true : undefined}
          aria-describedby={errors.consent ? "cf-consent-error" : undefined}
        />
        <span>{f.consent}</span>
      </label>
      {error("consent")}

      <Recaptcha
        siteKey={site.recaptchaSiteKey}
        resetKey={captchaKey}
        onChange={setCaptchaToken}
        errorText={f.recaptchaError}
      />

      {status === "error" && (
        <p className="form__error" role="alert">
          {f.error}
        </p>
      )}

      <div className="form__submit">
        <button
          type="submit"
          className="btn btn--primary"
          disabled={!canSubmit}
          aria-describedby={canSubmit ? undefined : "cf-submit-hint"}
        >
          {status === "sending" ? f.sending : f.submit}
          <Icon name="arrow" />
        </button>
        {!canSubmit && status !== "sending" && (
          <p className="form__hint" id="cf-submit-hint">
            {f.submitHint}
          </p>
        )}
      </div>
    </form>
  );
}
