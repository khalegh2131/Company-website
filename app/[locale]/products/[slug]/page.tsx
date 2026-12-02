import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { BuyBar } from "@/components/add-to-cart";
import { CategoryIcon, iconForCategory } from "@/components/category-icon";
import { DocIcon, TruckIcon } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { ProductCard } from "@/components/product-card";
import { getDict, resolveLocale } from "@/lib/i18n";
import { getProductBySlug, getRelatedProducts, getSettings, parseSpecs } from "@/lib/queries";
import { breadcrumbJsonLd, pageMeta, productJsonLd } from "@/lib/seo";
import { formatNumber, formatPrice, stockState } from "@/lib/utils";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  const locale = resolveLocale(raw);
  const product = getProductBySlug(slug);
  if (!product) return {};
  return pageMeta({
    locale,
    path: `/products/${slug}`,
    title: locale === "fa" ? product.name_fa : product.name_en,
    description: locale === "fa" ? product.short_fa : product.short_en,
    image: product.image || undefined,
    type: "product",
  });
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  const locale = resolveLocale(raw);
  const t = getDict(locale);
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const settings = getSettings();
  const specs = parseSpecs(product.specs);
  const related = getRelatedProducts(product, 4);
  const name = locale === "fa" ? product.name_fa : product.name_en;
  const short = locale === "fa" ? product.short_fa : product.short_en;
  const desc = locale === "fa" ? product.desc_fa : product.desc_en;
  const categoryName = locale === "fa" ? product.category_fa : product.category_en;
  const unit = locale === "fa" ? product.unit_fa : product.unit_en;
  const state = stockState(product.stock);
  const stockLabel = state === "in" ? t.common.inStock : state === "low" ? t.common.lowStock : t.common.outOfStock;
  const icon = iconForCategory(product.category_slug);

  return (
    <>
      <JsonLd
        data={[
          productJsonLd(product, locale, settings),
          breadcrumbJsonLd([
            { name: t.product.breadcrumbHome, path: `/${locale}` },
            { name: t.nav.products, path: `/${locale}/products` },
            { name: categoryName || "Category", path: `/${locale}/categories/${product.category_slug || ""}` },
            { name, path: `/${locale}/products/${product.slug}` },
          ]),
        ]}
      />

      <section className="container" style={{ paddingTop: 24 }}>
        <nav className="crumbs">
          <Link href={`/${locale}`}>{t.product.breadcrumbHome}</Link>
          <span className="sep">/</span>
          <Link href={`/${locale}/products`}>{t.nav.products}</Link>
          <span className="sep">/</span>
          <Link href={`/${locale}/categories/${product.category_slug}`}>{categoryName}</Link>
          <span className="sep">/</span>
          <span>{name}</span>
        </nav>
      </section>

      <section className="container" style={{ paddingBottom: 24 }}>
        <div className="pdp">
          <div className="pdp-media">
            <div className="pdp-visual">
              {product.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={product.image} alt={name} />
              ) : (
                <span className="pv-icon">
                  <CategoryIcon icon={icon} size={196} />
                </span>
              )}
            </div>
            <div className="pdp-caption">
              <span>{product.brand}</span>
              <span>{product.sku}</span>
            </div>
          </div>

          <div>
            <div className="pdp-brand">
              {product.brand} · {categoryName}
            </div>
            <h1>{name}</h1>
            <p className="pdp-short">{short}</p>

            <div className="pdp-meta">
              <span>
                {t.common.sku}: <strong>{product.sku}</strong>
              </span>
              <span>
                {t.common.minQty}: <strong>{formatNumber(product.min_qty, locale)}</strong> {unit}
              </span>
              <span>
                {t.common.brand}: <strong>{product.brand}</strong>
              </span>
            </div>

            <div className="price-block">
              {product.price ? (
                <div className="price-main">
                  {formatPrice(product.price, locale)}
                  <small>{t.common.toman}</small>
                </div>
              ) : (
                <div className="price-main is-request">{t.common.callForPrice}</div>
              )}
              <span className={`stock ${state}`}>
                <i />
                {stockLabel}
                {product.stock > 0 ? ` · ${formatNumber(product.stock, locale)} ${unit}` : ""}
              </span>
            </div>

            <BuyBar
              item={{
                id: product.id,
                slug: product.slug,
                sku: product.sku,
                name,
                brand: product.brand,
                price: product.price,
                unit,
                minQty: product.min_qty,
                icon,
                image: product.image,
              }}
              labels={{
                add: t.common.addToCart,
                added: t.common.added,
                minQty: t.common.minQty,
                quote: t.common.requestQuote,
              }}
              quoteHref={`/${locale}/quote?sku=${encodeURIComponent(product.sku)}`}
            />
            <p className="pdp-note">{t.product.quoteNote}</p>

            <div className="pdp-info-grid">
              <div className="info-box">
                <h4 style={{ display: "flex", alignItems: "center", gap: 7 }}>
                  <TruckIcon size={15} /> {t.product.deliveryTitle}
                </h4>
                <p>{t.product.deliveryText}</p>
              </div>
              <div className="info-box">
                <h4 style={{ display: "flex", alignItems: "center", gap: 7 }}>
                  <DocIcon size={15} /> {t.product.docsTitle}
                </h4>
                <p>{t.product.docsText}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="pdp-sections">
          <div>
            <h2 className="block-title">
              <span />
              {t.common.description}
            </h2>
            <div className="prose">
              {desc.split("\n\n").map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div>
            <h2 className="block-title">
              <span />
              {t.common.specs}
            </h2>
            <table className="spec-table">
              <tbody>
                {specs.map((spec, index) => (
                  <tr key={index}>
                    <td>{locale === "fa" ? spec.k_fa : spec.k_en}</td>
                    <td>{locale === "fa" ? spec.v_fa : spec.v_en}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {product.datasheet ? (
              <a
                href={product.datasheet}
                target="_blank"
                rel="noreferrer"
                className="link-arrow"
                style={{ marginTop: 18, display: "inline-flex" }}
              >
                <DocIcon size={15} /> {locale === "fa" ? "دریافت دیتاشیت" : "Download datasheet"}
              </a>
            ) : null}
          </div>
        </div>

        {related.length > 0 ? (
          <div style={{ marginTop: 64 }}>
            <div className="section-head">
              <h2 style={{ fontSize: 20 }}>{t.common.related}</h2>
            </div>
            <div className="product-grid">
              {related.map((row) => (
                <ProductCard key={row.id} product={row} locale={locale} t={t} />
              ))}
            </div>
          </div>
        ) : null}
      </section>
    </>
  );
}
