import Link from "next/link";
import type { Metadata } from "next";
import { QuoteForm } from "@/components/quote-form";
import { CategoryIcon } from "@/components/category-icon";
import { CheckIcon } from "@/components/icons";
import { getDict, resolveLocale } from "@/lib/i18n";
import { getSettings } from "@/lib/queries";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const locale = resolveLocale((await params).locale);
  const t = getDict(locale);
  return pageMeta({
    locale,
    path: "/quote",
    title: t.quote.title,
    description: t.quote.lead,
  });
}

export default async function QuotePage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ sku?: string }>;
}) {
  const locale = resolveLocale((await params).locale);
  const t = getDict(locale);
  const { sku } = await searchParams;
  const settings = getSettings();
  const benefits =
    locale === "fa"
      ? [
          "پاسخ استعلام حداکثر در یک روز کاری",
          "بررسی موجودی و زمان تحویل پیش از اعلام قیمت",
          "امکان استعلام تجمیعی برای چند قلم کالا",
          "فاکتور رسمی برای خریدهای شرکتی",
        ]
      : [
          "Quotation returned within one business day",
          "Stock and lead time confirmed before pricing",
          "Consolidated quoting for multi-line lists",
          "Official invoicing for corporate purchasing",
        ];

  return (
    <>
      <section className="page-head">
        <div className="container">
          <nav className="crumbs">
            <Link href={`/${locale}`}>{t.product.breadcrumbHome}</Link>
            <span className="sep">/</span>
            <span>{t.quote.title}</span>
          </nav>
          <h1>{t.quote.title}</h1>
          <p>{t.quote.lead}</p>
        </div>
      </section>

      <section className="section" style={{ paddingBlock: 44 }}>
        <div className="container contact-grid">
          <div>
            <div className="info-card">
              <h3>{t.contact.officeTitle}</h3>
              <p>{locale === "fa" ? settings.address_fa : settings.address_en}</p>
            </div>
            <div className="info-card">
              <h3>{t.contact.hoursTitle}</h3>
              <p>{locale === "fa" ? settings.hours_fa : settings.hours_en}</p>
            </div>
            <div className="info-card">
              <h3>{t.footer.contact}</h3>
              <p className="mono">{settings.phone}</p>
              <p className="mono" style={{ fontSize: 12 }}>
                {settings.mobile}
              </p>
              <p>
                <a href={`mailto:${settings.email}`}>{settings.email}</a>
              </p>
            </div>
            <div style={{ display: "grid", gap: 12, marginTop: 22 }}>
              {benefits.map((benefit) => (
                <div key={benefit} className="spec-item" style={{ borderBottomColor: "var(--line)" }}>
                  <CheckIcon size={16} />
                  <span style={{ fontSize: 12.5 }}>{benefit}</span>
                </div>
              ))}
            </div>
          </div>

          <QuoteForm locale={locale} t={t} initialSku={sku} />
        </div>
      </section>

      <section className="section section-alt">
        <div className="container" style={{ display: "flex", gap: 24, alignItems: "center", flexWrap: "wrap" }}>
          <CategoryIcon icon="headset" size={40} />
          <div style={{ flex: 1, minWidth: 240 }}>
            <h3 style={{ fontSize: 16 }}>
              {locale === "fa" ? "مشاوره فنی پیش از خرید" : "Technical advice before you buy"}
            </h3>
            <p style={{ fontSize: 12.5, color: "var(--steel)", marginTop: 4 }}>
              {locale === "fa"
                ? "اگر کد کالا را نمی‌دانید، مشخصات فنی یا عکس پلاک تجهیز را ارسال کنید؛ جایگزین معادل پیشنهاد می‌دهیم."
                : "If you do not have the part number, send the specification or nameplate photo and we will propose an equivalent."}
            </p>
          </div>
          <a href={`tel:${settings.phone.replace(/\s/g, "")}`} className="btn btn-outline">
            {settings.phone}
          </a>
        </div>
      </section>
    </>
  );
}
