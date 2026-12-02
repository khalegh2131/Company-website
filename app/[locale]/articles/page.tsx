import Link from "next/link";
import type { Metadata } from "next";
import { ArrowIcon } from "@/components/icons";
import { CategoryIcon, iconForCategory } from "@/components/category-icon";
import { getDict, resolveLocale } from "@/lib/i18n";
import { getArticles } from "@/lib/queries";
import { pageMeta } from "@/lib/seo";
import { formatDate } from "@/lib/utils";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const locale = resolveLocale((await params).locale);
  const t = getDict(locale);
  return pageMeta({
    locale,
    path: "/articles",
    title: t.nav.articles,
    description: t.articles.lead,
  });
}

export default async function ArticlesPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = resolveLocale((await params).locale);
  const t = getDict(locale);
  const articles = getArticles();

  return (
    <>
      <section className="page-head">
        <div className="container">
          <nav className="crumbs">
            <Link href={`/${locale}`}>{t.product.breadcrumbHome}</Link>
            <span className="sep">/</span>
            <span>{t.nav.articles}</span>
          </nav>
          <h1>{t.articles.title}</h1>
          <p>{t.articles.lead}</p>
        </div>
      </section>

      <section className="section" style={{ paddingBlock: 44 }}>
        <div className="container">
          {articles.length === 0 ? (
            <div className="empty-state">
              <p>{t.articles.empty}</p>
            </div>
          ) : (
            <div className="article-grid">
              {articles.map((article) => (
                <Link key={article.id} href={`/${locale}/articles/${article.slug}`} className="article-card">
                  <div className={`article-cover cover-${article.cover}`}>
                    <span className="article-tag">{locale === "fa" ? article.tag_fa : article.tag_en}</span>
                    <CategoryIcon icon={iconForCategory(article.cover)} size={54} />
                  </div>
                  <div className="article-body">
                    <h3 className="article-title">{locale === "fa" ? article.title_fa : article.title_en}</h3>
                    <p className="article-excerpt">{locale === "fa" ? article.excerpt_fa : article.excerpt_en}</p>
                    <div className="article-meta">
                      <span>{formatDate(article.created_at, locale)}</span>
                      <span className="link-arrow" style={{ fontSize: 11 }}>
                        {t.common.readMore} <ArrowIcon size={12} />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
