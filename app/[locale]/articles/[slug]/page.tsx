import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowIcon } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { CategoryIcon, iconForCategory } from "@/components/category-icon";
import { getDict, resolveLocale } from "@/lib/i18n";
import { getArticleBySlug } from "@/lib/queries";
import { renderMarkdown } from "@/lib/markdown";
import { articleJsonLd, breadcrumbJsonLd, pageMeta } from "@/lib/seo";
import { formatDate } from "@/lib/utils";

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  const locale = resolveLocale(raw);
  const article = getArticleBySlug(slug);
  if (!article) return {};
  return pageMeta({
    locale,
    path: `/articles/${slug}`,
    title: locale === "fa" ? article.title_fa : article.title_en,
    description: locale === "fa" ? article.excerpt_fa : article.excerpt_en,
    type: "article",
  });
}

export default async function ArticlePage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale: raw, slug } = await params;
  const locale = resolveLocale(raw);
  const t = getDict(locale);
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const title = locale === "fa" ? article.title_fa : article.title_en;
  const body = locale === "fa" ? article.body_fa : article.body_en;
  const tag = locale === "fa" ? article.tag_fa : article.tag_en;

  return (
    <>
      <JsonLd data={[articleJsonLd(article, locale), breadcrumbJsonLd([{ name: t.product.breadcrumbHome, path: `/${locale}` }, { name: t.nav.articles, path: `/${locale}/articles` }, { name: title, path: `/${locale}/articles/${article.slug}` }])]} />
      <section className="page-head">
        <div className="container">
          <nav className="crumbs">
            <Link href={`/${locale}`}>{t.product.breadcrumbHome}</Link>
            <span className="sep">/</span>
            <Link href={`/${locale}/articles`}>{t.nav.articles}</Link>
            <span className="sep">/</span>
            <span>{title}</span>
          </nav>
        </div>
      </section>

      <article className="section" style={{ paddingBlock: 44 }}>
        <div className="container" style={{ maxWidth: 820 }}>
          <div className={`article-cover cover-${article.cover}`} style={{ height: 260, marginBottom: 28 }}>
            <span className="article-tag">{tag}</span>
            <CategoryIcon icon={iconForCategory(article.cover)} size={72} />
          </div>
          <h1 style={{ fontSize: "clamp(1.6rem, 3vw, 2.2rem)", lineHeight: 1.45, fontWeight: 800 }}>{title}</h1>
          <div className="article-meta" style={{ marginBottom: 24 }}>
            <span>{formatDate(article.created_at, locale)}</span>
            <span>{t.articles.published}</span>
          </div>
          <div className="prose" dangerouslySetInnerHTML={{ __html: renderMarkdown(body) }} />
          <div style={{ marginTop: 32 }}>
            <Link href={`/${locale}/articles`} className="link-arrow">
              {t.common.back} <ArrowIcon size={14} />
            </Link>
          </div>
        </div>
      </article>
    </>
  );
}
