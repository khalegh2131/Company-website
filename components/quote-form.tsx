"use client";

import { useState } from "react";
import { CheckIcon } from "@/components/icons";
import type { Dictionary, Locale } from "@/lib/i18n";

export function QuoteForm({
  locale,
  t,
  initialSku,
}: {
  locale: Locale;
  t: Dictionary;
  initialSku?: string;
}) {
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
          kind: "quote",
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
        <h2 style={{ fontSize: 18 }}>{t.quote.success}</h2>
        <p style={{ fontSize: 12.5, color: "var(--steel)", marginTop: 8 }}>{t.cart.successNote}</p>
        <button type="button" className="btn btn-outline btn-sm" style={{ marginTop: 20 }} onClick={() => setSent(false)}>
          {locale === "fa" ? "ارسال درخواست دیگر" : "Send another request"}
        </button>
      </div>
    );
  }

  return (
    <form className="form-card" onSubmit={handleSubmit}>
      <h2 style={{ fontSize: 16 }}>{t.quote.title}</h2>
      <p style={{ fontSize: 12, color: "var(--steel)", margin: "6px 0 20px" }}>{t.quote.lead}</p>

      {error ? <div className="alert alert-error" style={{ marginBottom: 14 }}>{error}</div> : null}

      <div className="form-grid">
        <div className="field">
          <label htmlFor="q-name">{t.common.name} *</label>
          <input className="input" id="q-name" name="name" required maxLength={120} />
        </div>
        <div className="field">
          <label htmlFor="q-company">{t.common.company}</label>
          <input className="input" id="q-company" name="company" maxLength={160} />
        </div>
        <div className="field">
          <label htmlFor="q-phone">{t.common.phone} *</label>
          <input className="input" id="q-phone" name="phone" required inputMode="tel" maxLength={40} />
        </div>
        <div className="field">
          <label htmlFor="q-email">{t.common.email}</label>
          <input className="input" id="q-email" name="email" type="email" maxLength={160} />
        </div>
        <div className="field full">
          <label htmlFor="q-subject">{t.contact.subject}</label>
          <input
            className="input"
            id="q-subject"
            name="subject"
            defaultValue={initialSku ? `${t.common.sku}: ${initialSku}` : ""}
            maxLength={200}
          />
        </div>
        <div className="field full">
          <label htmlFor="q-body">{t.quote.itemsLabel} *</label>
          <textarea
            className="textarea"
            id="q-body"
            name="body"
            required
            rows={6}
            defaultValue={initialSku ? `${t.common.sku}: ${initialSku} — ${t.common.quantity}: 1` : ""}
            placeholder={t.quote.itemsPlaceholder}
          />
          <span className="hint">
            {locale === "fa"
              ? "نام کالا، کد، برند و تعداد هر قلم را در یک خط بنویسید."
              : "Write product name, part number, brand and quantity per line."}
          </span>
        </div>
      </div>

      <button type="submit" className="btn btn-primary" style={{ marginTop: 18 }} disabled={pending}>
        {pending ? (locale === "fa" ? "در حال ارسال…" : "Sending…") : t.quote.submit}
      </button>
    </form>
  );
}
