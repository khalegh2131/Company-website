import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ProductCard } from "@/components/product-card";
import { Pagination } from "@/components/pagination";
import { ArrowIcon, SearchIcon } from "@/components/icons";
import { getDict, resolveLocale } from "@/lib/i18n";
import { getBrands, getCategoryBySlug, getProducts } from "@/lib/queries";
import { pageMeta } from "@/lib/seo";
import { formatNumber } from "@/lib/utils";

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

function one(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  const locale = resolveLocale(raw);
  const category = getCategoryBySlug(slug);
  if (!category) return {};
  return pageMeta({
    locale,
    path: `/categories/${slug}`,
    title: locale === "fa" ? category.name_fa : category.name_en,
    description: locale === "fa" ? category.desc_fa : category.desc_en,
  });
}

export default async function CategoryPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string; slug: string }>;
  searchParams: SearchParams;
}) {
  const { locale: raw, slug } = await params;
  const locale = resolveLocale(raw);
  const t = getDict(locale);
  const sp = await searchParams;
  const category = getCategoryBySlug(slug);
  if (!category) notFound();

  const brand = one(sp.brand) || "";
  const q = one(sp.q) || "";
  const sort = one(sp.sort) || "newest";
  const page = Math.max(1, Number(one(sp.page)) || 1);
  const result = getProducts({ q, category: slug, brand, sort, page });
  const brands = getBrands(slug);
  const name = locale === "fa" ? category.name_fa : category.name_en;

  function filterHref(next: Record<string, string | undefined>) {
    const sp = new URLSearchParams();
    Object.entries({ q, brand, sort: sort === "newest" ? undefined : sort, ...next }).forEach(([key, value]) => {
      if (value) sp.set(key, value);
    });
    const query = sp.toString();
    return `/${locale}/categories/${slug}${query ? `?${query}` : ""}`;
  }

  return (
    <>
      <section className="page-head">
        <div className="container">
          <nav className="crumbs">
            <Link href={`/${locale}`}>{t.product.breadcrumbHome}</Link>
            <span className="sep">/</span>
            <Link href={`/${locale}/categories`}>{t.nav.categories}</Link>
            <span className="sep">/</span>
            <span>{name}</span>
          </nav>
          <h1>{name}</h1>
          <p>{locale === "fa" ? category.desc_fa : category.desc_en}</p>
        </div>
      </section>

      <section className="section" style={{ paddingBlock: 40 }}>
        <div className="container">
          <div className="results-bar">
            <div className="results-count">
              <strong>{formatNumber(result.total, locale)}</strong> {t.products.resultCount}
            </div>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
              <form action={`/${locale}/categories/${slug}`} method="get" className="search-form" style={{ minWidth: 220, height: 38 }}>
                <SearchIcon size={14} />
                <input type="search" name="q" defaultValue={q} placeholder={t.nav.searchPlaceholder} />
                <button type="submit" aria-label={t.nav.search}>
                  <SearchIcon size={14} />
                </button>
              </form>
              <form action={`/${locale}/categories/${slug}`} method="get">
                {q ? <input type="hidden" name="q" value={q} /> : null}
                <select className="select" name="sort" defaultValue={sort} aria-label={t.common.sort}>
                  <option value="newest">{t.common.newest}</option>
                  <option value="price-asc">{t.common.priceAsc}</option>
                  <option value="price-desc">{t.common.priceDesc}</option>
                  <option value="name">{locale === "fa" ? "الفبا" : "Name A–Z"}</option>
                </select>
                <button type="submit" className="btn btn-outline btn-sm" style={{ marginInlineStart: 6 }}>
                  {t.products.apply}
                </button>
              </form>
            </div>
          </div>

          <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 24 }}>
            <Link href={filterHref({ brand: undefined })} className={`page-btn${!brand ? " active" : ""}`} style={{ minWidth: 0 }}>
              {t.common.all}
            </Link>
            {brands.map((row) => (
              <Link
                key={row.brand}
                href={filterHref({ brand: row.brand })}
                className={`page-btn${brand === row.brand ? " active" : ""}`}
                style={{ minWidth: 0, fontFamily: "var(--font-en)" }}
              >
                {row.brand}
              </Link>
            ))}
          </div>

          {result.items.length === 0 ? (
            <div className="empty-state">
              <p>{t.products.noResults}</p>
              <Link href={`/${locale}/categories/${slug}`} className="link-arrow" style={{ marginTop: 16 }}>
                {t.common.clearFilters} <ArrowIcon size={14} />
              </Link>
            </div>
          ) : (
            <div className="product-grid">
              {result.items.map((product) => (
                <ProductCard key={product.id} product={product} locale={locale} t={t} />
              ))}
            </div>
          )}

          <Pagination
            locale={locale}
            page={result.page}
            pages={result.pages}
            basePath={`/${locale}/categories/${slug}`}
            params={{ q, brand, sort: sort === "newest" ? undefined : sort }}
          />
        </div>
      </section>
    </>
  );
}
