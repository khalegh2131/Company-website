"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useCart } from "@/components/cart-provider";
import type { Dictionary, Locale } from "@/lib/i18n";
import { formatPrice } from "@/lib/utils";

export function CheckoutForm({ locale, t }: { locale: Locale; t: Dictionary }) {
  const { items, total, clear, ready } = useCart();
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const form = new FormData(event.currentTarget);
    setPending(true);
    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.get("name"),
          company: form.get("company"),
          phone: form.get("phone"),
          email: form.get("email"),
          city: form.get("city"),
          address: form.get("address"),
          note: form.get("note"),
          locale,
          items: items.map((item) => ({ id: item.id, qty: item.qty })),
        }),
      });
      const data = (await response.json()) as { ok?: boolean; code?: string; error?: string };
      if (!response.ok || !data.code) {
        setError(
          locale === "fa"
            ? "ثبت درخواست انجام نشد. اطلاعات را بررسی کنید و دوباره تلاش کنید."
            : "The request could not be submitted. Check the form and try again.",
        );
        return;
      }
      clear();
      router.push(`/${locale}/cart/success?code=${encodeURIComponent(data.code)}`);
    } catch {
      setError(locale === "fa" ? "خطای شبکه. لطفاً دوباره تلاش کنید." : "Network error. Please try again.");
    } finally {
      setPending(false);
    }
  }

  if (!ready) return <div className="empty-state">{locale === "fa" ? "در حال بارگذاری…" : "Loading…"}</div>;

  if (items.length === 0) {
    return (
      <div className="empty-state">
        <p>{t.cart.empty}</p>
        <Link href={`/${locale}/products`} className="btn btn-primary btn-sm" style={{ marginTop: 16 }}>
          {t.cart.emptyCta}
        </Link>
      </div>
    );
  }

  return (
    <div className="cart-layout">
      <form className="form-card" onSubmit={handleSubmit}>
        <h2 style={{ fontSize: 16, marginBottom: 4 }}>{t.cart.requestTitle}</h2>
        <p style={{ fontSize: 12, color: "var(--steel)", marginBottom: 20 }}>{t.cart.requestLead}</p>

        {error ? <div className="alert alert-error" style={{ marginBottom: 16 }}>{error}</div> : null}

        <div className="form-grid">
          <div className="field">
            <label htmlFor="name">{t.common.name} *</label>
            <input className="input" id="name" name="name" required maxLength={120} />
          </div>
          <div className="field">
            <label htmlFor="company">{t.common.company}</label>
            <input className="input" id="company" name="company" maxLength={160} />
          </div>
          <div className="field">
            <label htmlFor="phone">{t.common.phone} *</label>
            <input className="input" id="phone" name="phone" required inputMode="tel" maxLength={40} />
          </div>
          <div className="field">
            <label htmlFor="email">{t.common.email}</label>
            <input className="input" id="email" name="email" type="email" maxLength={160} />
          </div>
          <div className="field">
            <label htmlFor="city">{t.common.city}</label>
            <input className="input" id="city" name="city" maxLength={80} />
          </div>
          <div className="field full">
            <label htmlFor="address">{t.common.address}</label>
            <input className="input" id="address" name="address" maxLength={400} />
          </div>
          <div className="field full">
            <label htmlFor="note">{t.common.note}</label>
            <textarea className="textarea" id="note" name="note" maxLength={1500} rows={4} />
          </div>
        </div>

        <button type="submit" className="btn btn-primary" style={{ marginTop: 18 }} disabled={pending}>
          {pending ? (locale === "fa" ? "در حال ارسال…" : "Sending…") : t.cart.submit}
        </button>
      </form>

      <aside className="cart-summary">
        <h3>{locale === "fa" ? "اقلام درخواست" : "Requested items"}</h3>
        {items.map((item) => (
          <div className="summary-row" key={item.id}>
            <span style={{ maxWidth: 220 }}>
              {item.name}
              <span style={{ display: "block", fontSize: 10, color: "var(--steel-2)" }}>
                {item.sku} · {item.qty} {item.unit}
              </span>
            </span>
            <strong style={{ whiteSpace: "nowrap" }}>
              {item.price ? formatPrice(item.price * item.qty, locale) : "—"}
            </strong>
          </div>
        ))}
        <div className="summary-total">
          <span>{t.common.total}</span>
          <span className="amount">
            {total ? `${formatPrice(total, locale)} ${t.common.toman}` : t.common.callForPrice}
          </span>
        </div>
        <p className="summary-note">
          {locale === "fa"
            ? "پس از ثبت، کارشناس فروش موجودی و زمان تحویل را تأیید و پیشنهاد نهایی را ارسال می‌کند."
            : "After submission a sales engineer confirms stock and lead time, then sends final pricing."}
        </p>
      </aside>
    </div>
  );
}
