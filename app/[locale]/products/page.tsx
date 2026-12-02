import Link from "next/link";
import type { Metadata } from "next";
import { ProductCard } from "@/components/product-card";
import { Pagination } from "@/components/pagination";
import { SortSelect } from "@/components/sort-select";
import { ArrowIcon, SearchIcon } from "@/components/icons";
import { getDict, resolveLocale, type Locale } from "@/lib/i18n";
import { getBrands, getCategories, getProducts } from "@/lib/queries";
import { pageMeta } from "@/lib/seo";
import { formatNumber } from "@/lib/utils";

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

function one(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const locale = resolveLocale((await params).locale);
  const t = getDict(locale);
  return pageMeta({
    locale,
    path: "/products",
    title: locale === "fa" ? "کاتالوگ محصولات صنعتی" : "Industrial product catalogue",
    description: t.products.lead,
  });
}

export default async function ProductsPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: SearchParams;
}) {
  const locale = resolveLocale((await params).locale);
  const t = getDict(locale);
  const sp = await searchParams;
  const q = one(sp.q) || "";
  const category = one(sp.cat) || "";
  const brand = one(sp.brand) || "";
  const sort = one(sp.sort) || "newest";
  const inStock = one(sp.stock) === "1";
  const page = Math.max(1, Number(one(sp.page)) || 1);

  const categories = getCategories();
  const result = getProducts({ q, category, brand, sort, page, inStock });
  const brands = getBrands(category || undefined);
  const activeCategory = categories.find((row) => row.slug === category);

  function buildHref(overrides: Record<string, string | undefined>) {
    const next = new URLSearchParams();
    const base = { q, cat: category, brand, sort, stock: inStock ? "1" : "" };
    Object.entries({ ...base, ...overrides }).forEach(([key, value]) => {
      if (value && !(key === "sort" && value === "newest")) next.set(key, value);
    });
    const query = next.toString();
    return `/${locale}/products${query ? `?${query}` : ""}`;
  }

  return (
    <>
      <section className="page-head">
        <div className="container">
          <nav className="crumbs">
            <Link href={`/${locale}`}>{t.product.breadcrumbHome}</Link>
            <span className="sep">/</span>
            <span>{t.nav.products}</span>
          </nav>
          <h1>{activeCategory ? (locale === "fa" ? activeCategory.name_fa : activeCategory.name_en) : t.products.title}</h1>
          <p>{activeCategory ? (locale === "fa" ? activeCategory.desc_fa : activeCategory.desc_en) : t.products.lead}</p>
        </div>
      </section>

      <section className="section" style={{ paddingBlock: 40 }}>
        <div className="container catalog-layout">
          <aside className="filters">
            <div className="filter-title">
              {t.common.filters}
              <Link href={`/${locale}/products`} className="link-arrow" style={{ fontSize: 10.5 }}>
                {t.products.prev === "Previous" ? "Reset" : "حذف"}
              </Link>
            </div>

            <div className="filter-group">
              <h4>{t.products.searchLabel}</h4>
              <form action={`/${locale}/products`} method="get">
                {category ? <input type="hidden" name="cat" value={category} /> : null}
                {brand ? <input type="hidden" name="brand" value={brand} /> : null}
                <div className="search-form" style={{ minWidth: 0, height: 38 }}>
                  <SearchIcon size={14} />
                  <input type="search" name="q" defaultValue={q} placeholder={t.nav.searchPlaceholder} />
                  <button type="submit" aria-label={t.nav.search}>
                    <SearchIcon size={14} />
                  </button>
                </div>
              </form>
            </div>

            <div className="filter-group">
              <h4>{t.products.categoryLabel}</h4>
              <div className="filter-links">
                <Link href={buildHref({ cat: undefined, page: undefined, brand: undefined })} className={`filter-link${!category ? " active" : ""}`}>
                  <span style={{ color: "inherit" }}>{t.common.all}</span>
                  <span>{formatNumber(categories.reduce((sum, row) => sum + (row.product_count || 0), 0), locale)}</span>
                </Link>
                {categories.map((row) => (
                  <Link
                    key={row.id}
                    href={buildHref({ cat: row.slug, page: undefined, brand: undefined })}
                    className={`filter-link${category === row.slug ? " active" : ""}`}
                  >
                    <span style={{ color: "inherit" }}>{locale === "fa" ? row.name_fa : row.name_en}</span>
                    <span>{formatNumber(row.product_count || 0, locale)}</span>
                  </Link>
                ))}
              </div>
            </div>

            {brands.length > 0 ? (
              <div className="filter-group">
                <h4>{t.products.brandLabel}</h4>
                <div className="filter-links" style={{ maxHeight: 220 }}>
                  <Link href={buildHref({ brand: undefined, page: undefined })} className={`filter-link${!brand ? " active" : ""}`}>
                    <span style={{ color: "inherit" }}>{t.common.all}</span>
                  </Link>
                  {brands.map((row) => (
                    <Link
                      key={row.brand}
                      href={buildHref({ brand: row.brand, page: undefined })}
                      className={`filter-link${brand === row.brand ? " active" : ""}`}
                    >
                      <span style={{ color: "inherit" }}>{row.brand}</span>
                      <span>{formatNumber(row.count, locale)}</span>
                    </Link>
                  ))}
                </div>
              </div>
            ) : null}

            <div className="filter-group" style={{ marginBottom: 0 }}>
              <Link
                href={buildHref({ stock: inStock ? undefined : "1", page: undefined })}
                className={`filter-link${inStock ? " active" : ""}`}
                style={{ border: "1px solid var(--line)" }}
              >
                <span style={{ color: "inherit" }}>{t.products.stockLabel}</span>
                <span>{inStock ? "✓" : ""}</span>
              </Link>
            </div>
          </aside>

          <div>
            <div className="results-bar">
              <div className="results-count">
                <strong>{formatNumber(result.total, locale)}</strong> {t.products.resultCount}
                {q ? <span> — «{q}»</span> : null}
              </div>
              <form className="sort-form" action={`/${locale}/products`} method="get">
                {q ? <input type="hidden" name="q" value={q} /> : null}
                {category ? <input type="hidden" name="cat" value={category} /> : null}
                {brand ? <input type="hidden" name="brand" value={brand} /> : null}
                {inStock ? <input type="hidden" name="stock" value="1" /> : null}
                <SortSelect
                  value={sort}
                  label={t.common.sort}
                  options={[
                    { value: "newest", label: t.common.newest },
                    { value: "price-asc", label: t.common.priceAsc },
                    { value: "price-desc", label: t.common.priceDesc },
                    { value: "name", label: locale === "fa" ? "الفبا" : "Name A–Z" },
                  ]}
                />
              </form>
            </div>

            {result.items.length === 0 ? (
              <div className="empty-state">
                <p>{t.products.noResults}</p>
                <Link href={`/${locale}/products`} className="link-arrow" style={{ marginTop: 16 }}>
                  {t.common.clearFilters} <ArrowIcon size={14} />
                </Link>
              </div>
            ) : (
              <div className="product-grid" style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
                {result.items.map((product) => (
                  <ProductCard key={product.id} product={product} locale={locale} t={t} />
                ))}
              </div>
            )}

            <Pagination
              locale={locale}
              page={result.page}
              pages={result.pages}
              basePath={`/${locale}/products`}
              params={{ q, cat: category, brand, sort: sort === "newest" ? undefined : sort, stock: inStock ? "1" : undefined }}
            />
          </div>
        </div>
      </section>
    </>
  );
}
