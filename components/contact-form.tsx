"use client";

import { useState } from "react";
import { CheckIcon } from "@/components/icons";
import type { Dictionary, Locale } from "@/lib/i18n";

export function ContactForm({ locale, t }: { locale: Locale; t: Dictionary }) {
  const [pending, setPending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const form = new FormData(event.currentTarget);
    setPending(true);
    try {
      const response = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.get("name"),
          company: form.get("company"),
          phone: form.get("phone"),
          email: form.get("email"),
          subject: form.get("subject"),
          body: form.get("body"),
          kind: "contact",
        }),
      });
      if (!response.ok) throw new Error("failed");
      setSent(true);
      event.currentTarget.reset();
    } catch {
      setError(locale === "fa" ? "ارسال انجام نشد. دوباره تلاش کنید." : "Sending failed. Please try again.");
    } finally {
      setPending(false);
    }
  }

  if (sent) {
    return (
      <div className="form-card" style={{ textAlign: "center", padding: "48px 28px" }}>
        <span
          style={{
            width: 52,
            height: 52,
            display: "grid",
            placeItems: "center",
            margin: "0 auto 16px",
            background: "#e9f5ee",
            color: "var(--green)",
            borderRadius: "50%",
          }}
        >
          <CheckIcon size={24} />
        </span>
        <h2 style={{ fontSize: 18 }}>{t.contact.sent}</h2>
        <button
          type="button"
          className="btn btn-outline btn-sm"
          style={{ marginTop: 20 }}
          onClick={() => setSent(false)}
        >
          {locale === "fa" ? "ارسال پیام دیگر" : "Send another message"}
        </button>
      </div>
    );
  }

  return (
    <form className="form-card" onSubmit={handleSubmit}>
      <h2 style={{ fontSize: 16 }}>{t.contact.formTitle}</h2>
      {error ? <div className="alert alert-error" style={{ marginBottom: 14 }}>{error}</div> : null}
      <div className="form-grid">
        <div className="field">
          <label htmlFor="c-name">{t.common.name} *</label>
          <input className="input" id="c-name" name="name" required maxLength={120} />
        </div>
        <div className="field">
          <label htmlFor="c-company">{t.common.company}</label>
          <input className="input" id="c-company" name="company" maxLength={160} />
        </div>
        <div className="field">
          <label htmlFor="c-phone">{t.common.phone}</label>
          <input className="input" id="c-phone" name="phone" inputMode="tel" maxLength={40} />
        </div>
        <div className="field">
          <label htmlFor="c-email">{t.common.email}</label>
          <input className="input" id="c-email" name="email" type="email" maxLength={160} />
        </div>
        <div className="field full">
          <label htmlFor="c-subject">{t.contact.subject}</label>
          <input className="input" id="c-subject" name="subject" maxLength={200} />
        </div>
        <div className="field full">
          <label htmlFor="c-body">{t.contact.body} *</label>
          <textarea className="textarea" id="c-body" name="body" required rows={6} maxLength={4000} />
        </div>
      </div>
      <button type="submit" className="btn btn-primary" style={{ marginTop: 18 }} disabled={pending}>
        {pending ? (locale === "fa" ? "در حال ارسال…" : "Sending…") : t.common.send}
      </button>
    </form>
  );
}
