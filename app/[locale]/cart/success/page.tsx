import Link from "next/link";
import type { Metadata } from "next";
import { CheckIcon } from "@/components/icons";
import { getDict, resolveLocale } from "@/lib/i18n";
import { getOrderByCode } from "@/lib/queries";
import { pageMeta } from "@/lib/seo";
import { formatNumber, formatPrice } from "@/lib/utils";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const locale = resolveLocale((await params).locale);
  return pageMeta({
    locale,
    path: "/cart/success",
    title: locale === "fa" ? "درخواست ثبت شد" : "Request received",
    description: "",
    noIndex: true,
  });
}

export default async function SuccessPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ code?: string }>;
}) {
  const locale = resolveLocale((await params).locale);
  const t = getDict(locale);
  const { code } = await searchParams;
  const order = code ? getOrderByCode(code) : undefined;
  const items = order ? (JSON.parse(order.items) as Array<{ name_fa: string; name_en: string; qty: number; price: number; unit_fa: string; unit_en: string; sku: string }>) : [];

  return (
    <section className="section" style={{ minHeight: "55vh" }}>
      <div className="container" style={{ maxWidth: 720 }}>
        <div className="form-card" style={{ textAlign: "center" }}>
          <span
            style={{
              width: 56,
              height: 56,
              display: "grid",
              placeItems: "center",
              margin: "0 auto 18px",
              background: "#e9f5ee",
              color: "var(--green)",
              borderRadius: "50%",
            }}
          >
            <CheckIcon size={26} />
          </span>
          <h1 style={{ fontSize: 22 }}>{t.cart.successTitle}</h1>
          <p style={{ color: "var(--steel)", fontSize: 13, marginTop: 8 }}>{t.cart.successNote}</p>

          {order ? (
            <>
              <div
                style={{
                  margin: "24px 0",
                  padding: "16px",
                  background: "var(--bg)",
                  border: "1px dashed var(--line-strong)",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 12,
                  flexWrap: "wrap",
                }}
              >
                <span style={{ fontSize: 12, color: "var(--steel)" }}>{t.cart.successLead}</span>
                <strong className="mono" style={{ fontSize: 18, letterSpacing: "0.04em" }}>
                  {order.code}
                </strong>
              </div>

              <div style={{ textAlign: "start" }}>
                {items.map((item, index) => (
                  <div key={index} className="summary-row">
                    <span>
                      {locale === "fa" ? item.name_fa : item.name_en}
                      <span style={{ fontSize: 10, color: "var(--steel-2)" }}>
                        {" "}
                        · {item.qty} {locale === "fa" ? item.unit_fa : item.unit_en}
                      </span>
                    </span>
                    <strong>{item.price ? formatPrice(item.price * item.qty, locale) : t.common.callForPrice}</strong>
                  </div>
                ))}
                <div className="summary-total">
                  <span>{t.common.total}</span>
                  <span className="amount">
                    {order.total ? `${formatPrice(order.total, locale)} ${t.common.toman}` : t.common.callForPrice}
                  </span>
                </div>
                <div className="summary-row">
                  <span>{locale === "fa" ? "تعداد اقلام" : "Items"}</span>
                  <strong>{formatNumber(items.reduce((sum, item) => sum + item.qty, 0), locale)}</strong>
                </div>
              </div>
            </>
          ) : null}

          <div style={{ display: "flex", gap: 10, justifyContent: "center", marginTop: 24, flexWrap: "wrap" }}>
            <Link href={`/${locale}/products`} className="btn btn-primary">
              {t.cart.emptyCta}
            </Link>
            <Link href={`/${locale}`} className="btn btn-outline">
              {t.product.breadcrumbHome}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
