import Link from "next/link";
import type { Metadata } from "next";
import { CheckoutForm } from "@/components/checkout-form";
import { getDict, resolveLocale } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const locale = resolveLocale((await params).locale);
  return pageMeta({
    locale,
    path: "/checkout",
    title: locale === "fa" ? "ثبت درخواست" : "Submit request",
    description: locale === "fa" ? "ثبت سفارش یا استعلام قیمت اقلام انتخابی" : "Submit a quote request for selected items",
    noIndex: true,
  });
}

export default async function CheckoutPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = resolveLocale((await params).locale);
  const t = getDict(locale);

  return (
    <>
      <section className="page-head">
        <div className="container">
          <nav className="crumbs">
            <Link href={`/${locale}`}>{t.product.breadcrumbHome}</Link>
            <span className="sep">/</span>
            <Link href={`/${locale}/cart`}>{t.cart.title}</Link>
            <span className="sep">/</span>
            <span>{t.cart.requestTitle}</span>
          </nav>
          <h1>{t.cart.requestTitle}</h1>
          <p>{t.cart.requestLead}</p>
        </div>
      </section>

      <section className="section" style={{ paddingBlock: 40 }}>
        <div className="container">
          <CheckoutForm locale={locale} t={t} />
        </div>
      </section>
    </>
  );
}
