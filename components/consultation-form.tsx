"use client";
import { site } from "@/lib/site";
import Script from "next/script";
import { FormEvent, useRef, useState } from "react";
declare global {
  interface Window {
    turnstile?: {
      render: (el: HTMLElement, options: Record<string, unknown>) => string;
      reset: (id: string) => void;
    };
  }
}
export function ConsultationForm() {
  const ref = useRef<HTMLDivElement>(null),
    widget = useRef<string | undefined>(undefined);
  const [token, setToken] = useState(""),
    [busy, setBusy] = useState(false),
    [message, setMessage] = useState(""),
    [success, setSuccess] = useState(false);
  const key = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
  function render() {
    if (ref.current && window.turnstile && widget.current === undefined)
      widget.current = window.turnstile.render(ref.current, {
        sitekey: key,
        action: "consultation",
        callback: (t: string) => setToken(t),
        "expired-callback": () => setToken(""),
        "error-callback": () => setToken(""),
      });
  }
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setMessage("");
    const data = new FormData(e.currentTarget);
    try {
      const response = await fetch("/api/consultations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...Object.fromEntries(data),
          privacy: data.get("privacy") === "on",
          token,
        }),
      });
      const body = await response.json();
      if (!response.ok)
        throw new Error(
          body.error || "Your request could not be sent. Please try again."
        );
      setSuccess(true);
      setMessage(
        "Your consultation request has been sent. Our wellness professional will contact you to confirm your appointment."
      );
    } catch (err) {
      setMessage(
        err instanceof Error
          ? err.message
          : "Connection failed. Please try again."
      );
    } finally {
      setBusy(false);
      setToken("");
      if (widget.current) window.turnstile?.reset(widget.current);
    }
  }
  return success ? (
    <div className="success" role="status">
      <h2>Thank you for reaching out.</h2>
      <p>{message}</p>
    </div>
  ) : (
    <form className="consult-form" onSubmit={submit}>
      <h2>Let’s find a time to talk.</h2>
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
      <div className="honeypot" aria-hidden="true">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <label className="checkbox">
        <input name="privacy" type="checkbox" required />
        <span>
          I acknowledge the <a href="/privacy">privacy policy</a> and agree to
          be contacted about this request.
        </span>
      </label>
      {key ? (
        <>
          <Script
            src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
            onReady={render}
          />
          <div ref={ref} />
        </>
      ) : (
        <p className="alert consultation-setup-notice">
          This sample form is not connected yet. Online requests will open once
          PLANTGIRLNG’s email and verification services are configured.
        </p>
      )}
      <p role="alert">{message}</p>
      <button className="button" disabled={busy || !token}>
        {busy ? "Sending request…" : "Request a consultation"}
      </button>
      <p className="fine">
        Please do not send medical records, symptoms or prescriptions through
        this form.
      </p>
    </form>
  );
}
