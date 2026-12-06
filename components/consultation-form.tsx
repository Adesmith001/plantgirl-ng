"use client";
import { site } from "@/lib/site";
import { FormEvent, useRef, useState } from "react";
import { ZodError } from "zod";
import { consultationEmailHref } from "@/lib/consultation";
export function ConsultationForm() {
  const [message, setMessage] = useState(""),
    [draft, setDraft] = useState("");
  const mailLink = useRef<HTMLAnchorElement>(null);
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    try {
      const href = consultationEmailHref(
        { ...Object.fromEntries(form), privacy: form.get("privacy") === "on" },
        site.contact.email
      );
      setDraft(href);
      setMessage(
        "Review the email in your mail app and click Send to finish your request."
      );
      if (mailLink.current) {
        mailLink.current.href = href;
        mailLink.current.click();
      }
    } catch (error) {
      setDraft("");
      setMessage(
        error instanceof ZodError
          ? error.issues[0].message
          : "We could not prepare your email. Please check your details and try again."
      );
    }
  }
  return (
    <form className="consult-form" onSubmit={submit}>
      <h2>Let�s find a time to talk.</h2>
      <div className="form-grid">
        <label>
          Full name
          <input
            name="name"
            autoComplete="name"
            required
            minLength={2}
            maxLength={100}
          />
        </label>
        <label>
          Email address
          <input
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={254}
          />
        </label>
        <label>
          Phone number
          <input
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            maxLength={25}
          />
        </label>
        <label>
          Consultation format
          <select name="format">
            {site.consultationFormats.map((format) => (
              <option key={format} value={format}>
                {format === "virtual" ? "Virtual" : "In person"}
              </option>
            ))}
          </select>
        </label>
        <label>
          Preferred date
          <input
            name="date"
            type="date"
            required
            min={new Intl.DateTimeFormat("en-CA", {
              timeZone: "Africa/Lagos",
            }).format(new Date())}
          />
        </label>
        <label>
          Preferred time (Africa/Lagos)
          <input name="time" type="time" required />
        </label>
      </div>
      <label className="checkbox">
        <input name="privacy" type="checkbox" required />
        <span>
          I acknowledge the <a href="/privacy">privacy policy</a> and agree to
          be contacted about this request.
        </span>
      </label>

      <p role="status" aria-live="polite">
        {message}
      </p>
      <button className="button" type="submit">
        Request a consultation
      </button>
      <p className="fine">
        This opens your email app with your details filled in. Review the email
        and click Send yourself.
      </p>
      {draft && (
        <p className="fine">
          Email did not open?{" "}
          <a className="text-link" href={draft}>
            Open your prepared email
          </a>
        </p>
      )}
      <a ref={mailLink} hidden aria-hidden="true" tabIndex={-1}>
        Open email draft
      </a>
      <p className="fine">
        Please do not include medical records, symptoms or prescriptions.
      </p>
    </form>
  );
}
