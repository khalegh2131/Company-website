"use client";

import Link from "next/link";
import { useCart } from "@/components/cart-provider";
import { ArrowIcon, CartIcon, TrashIcon } from "@/components/icons";
import type { Dictionary, Locale } from "@/lib/i18n";
import { formatPrice } from "@/lib/utils";

export function CartView({ locale, t }: { locale: Locale; t: Dictionary }) {
  const { items, total, remove, setQty, ready } = useCart();

  if (!ready) {
    return <div className="empty-state">{locale === "fa" ? "در حال بارگذاری…" : "Loading…"}</div>;
  }

  if (items.length === 0) {
    return (
      <div className="empty-state">
        <div style={{ display: "grid", placeItems: "center", gap: 14 }}>
          <CartIcon size={34} />
          <p>{t.cart.empty}</p>
          <Link href={`/${locale}/products`} className="btn btn-primary btn-sm">
            {t.cart.emptyCta}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-layout">
      <div className="cart-list">
        <div className="cart-head">
          <span>{locale === "fa" ? "کالا" : "Item"}</span>
          <span>{t.common.quantity}</span>
          <span>{t.cart.subtotal}</span>
          <span />
        </div>
        {items.map((item) => (
          <div key={item.id} className="cart-row">
            <div className="cart-item-name">
              <Link href={`/${locale}/products/${item.slug}`}>{item.name}</Link>
              <small>
                {item.brand} · {item.sku}
              </small>
            </div>
            <div className="qty">
              <button type="button" onClick={() => setQty(item.id, item.qty - 1)} aria-label="minus">
                −
              </button>
              <input
                value={item.qty}
                onChange={(event) => setQty(item.id, Number(event.target.value))}
                inputMode="numeric"
                aria-label={t.common.quantity}
              />
              <button type="button" onClick={() => setQty(item.id, item.qty + 1)} aria-label="plus">
                +
              </button>
            </div>
            <div style={{ fontSize: 12.5, fontWeight: 600 }}>
              {item.price ? `${formatPrice(item.price * item.qty, locale)} ${t.common.toman}` : t.common.callForPrice}
            </div>
            <button type="button" className="cart-remove" onClick={() => remove(item.id)} aria-label={t.common.remove}>
              <TrashIcon size={16} />
            </button>
          </div>
        ))}
      </div>

      <aside className="cart-summary">
        <h3>{locale === "fa" ? "خلاصه درخواست" : "Request summary"}</h3>
        <div className="summary-row">
          <span>{locale === "fa" ? "تعداد اقلام" : "Items"}</span>
          <strong>
            {items.length} / {items.reduce((sum, item) => sum + item.qty, 0)}
          </strong>
        </div>
        <div className="summary-row">
          <span>{locale === "fa" ? "برآورد قیمت" : "Estimated value"}</span>
          <strong>
            {formatPrice(total, locale)} {total ? t.common.toman : "—"}
          </strong>
        </div>
        <div className="summary-total">
          <span>{t.common.total}</span>
          <span className="amount">
            {total ? `${formatPrice(total, locale)} ${t.common.toman}` : t.common.callForPrice}
          </span>
        </div>
        <p className="summary-note">
          {locale === "fa"
            ? "قیمت نهایی پس از بررسی موجودی و شرایط ارسال اعلام می‌شود. اقلام بدون قیمت به‌صورت استعلامی محاسبه می‌شوند."
            : "Final pricing is confirmed after stock and freight review. Items without a listed price are quoted on request."}
        </p>
        <Link href={`/${locale}/checkout`} className="btn btn-primary btn-block" style={{ marginTop: 18 }}>
          {t.cart.requestTitle}
          <ArrowIcon size={16} />
        </Link>
        <Link href={`/${locale}/products`} className="btn btn-outline btn-block" style={{ marginTop: 8 }}>
          {t.cart.emptyCta}
        </Link>
      </aside>
    </div>
  );
}
