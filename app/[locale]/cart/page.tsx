import Link from "next/link";
import type { Metadata } from "next";
import { CartView } from "@/components/cart-view";
import { getDict, resolveLocale } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const locale = resolveLocale((await params).locale);
  return pageMeta({
    locale,
    path: "/cart",
    title: locale === "fa" ? "سبد استعلام" : "Quote list",
    description: locale === "fa" ? "اقلام انتخابی خود را برای دریافت پیشنهاد قیمت ارسال کنید." : "Submit selected items for quotation.",
    noIndex: true,
  });
}

export default async function CartPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = resolveLocale((await params).locale);
  const t = getDict(locale);

  return (
    <>
      <section className="page-head">
        <div className="container">
          <nav className="crumbs">
            <Link href={`/${locale}`}>{t.product.breadcrumbHome}</Link>
            <span className="sep">/</span>
            <span>{t.cart.title}</span>
          </nav>
          <h1>{t.cart.title}</h1>
          <p>{t.cart.lead}</p>
        </div>
      </section>

      <section className="section" style={{ paddingBlock: 40 }}>
        <div className="container">
          <CartView locale={locale} t={t} />
        </div>
      </section>
    </>
  );
}
