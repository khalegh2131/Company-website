import Link from "next/link";
import type { Metadata } from "next";
import { CategoryIcon } from "@/components/category-icon";
import { ArrowIcon } from "@/components/icons";
import { getDict, resolveLocale } from "@/lib/i18n";
import { getCategories } from "@/lib/queries";
import { pageMeta } from "@/lib/seo";
import { formatNumber } from "@/lib/utils";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const locale = resolveLocale((await params).locale);
  const t = getDict(locale);
  return pageMeta({
    locale,
    path: "/categories",
    title: locale === "fa" ? "گروه‌های کالا" : "Product groups",
    description: t.home.catsLead,
  });
}

export default async function CategoriesPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = resolveLocale((await params).locale);
  const t = getDict(locale);
  const categories = getCategories();

  return (
    <>
      <section className="page-head">
        <div className="container">
          <nav className="crumbs">
            <Link href={`/${locale}`}>{t.product.breadcrumbHome}</Link>
            <span className="sep">/</span>
            <span>{t.nav.categories}</span>
          </nav>
          <h1>{locale === "fa" ? "گروه‌های کالای صنعتی" : "Industrial product groups"}</h1>
          <p>{t.home.catsLead}</p>
        </div>
      </section>

      <section className="section" style={{ paddingBlock: 44 }}>
        <div className="container">
          <div className="cat-grid" style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
            {categories.map((category) => (
              <Link key={category.id} href={`/${locale}/categories/${category.slug}`} className="cat-card" style={{ minHeight: 210 }}>
                <span className="cat-icon">
                  <CategoryIcon icon={category.icon} size={24} />
                </span>
                <span className="cat-name">{locale === "fa" ? category.name_fa : category.name_en}</span>
                <span style={{ fontSize: 12, color: "var(--steel)", lineHeight: 1.9 }}>
                  {locale === "fa" ? category.desc_fa : category.desc_en}
                </span>
                <span className="cat-meta">
                  <span>
                    {formatNumber(category.product_count || 0, locale)} {locale === "fa" ? "کالا" : "items"}
                  </span>
                  <ArrowIcon size={14} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
