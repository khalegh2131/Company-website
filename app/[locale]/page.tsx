import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CategoryIcon, iconForCategory } from "@/components/category-icon";
import { ArrowIcon, CheckIcon, DocIcon, HeadsetIcon, ShieldIcon, TruckIcon } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { ProductCard } from "@/components/product-card";
import { getDict, locales, resolveLocale } from "@/lib/i18n";
import { getArticles, getBrands, getCatalogStats, getCategories, getFeaturedProducts, getSettings } from "@/lib/queries";
import { formatDate, formatNumber } from "@/lib/utils";
import { organizationJsonLd, pageMeta, websiteJsonLd } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const locale = resolveLocale((await params).locale);
  const t = getDict(locale);
  return pageMeta({
    locale,
    path: "",
    title:
      locale === "fa"
        ? "آرمان صنعت | تأمین تخصصی تجهیزات و قطعات صنعتی"
        : "Arman Sanat | Industrial equipment supply",
    description: t.home.heroLead,
  });
}

const BRAND_LOGOS = ["SIEMENS", "ABB", "Schneider", "SKF", "FESTO", "WIKA", "BOSCH", "3M", "OMRON", "DANFOSS"];

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const raw = (await params).locale;
  if (!locales.includes(raw as (typeof locales)[number])) notFound();
  const locale = resolveLocale(raw);
  const t = getDict(locale);
  const categories = getCategories();
  const featured = getFeaturedProducts(8);
  const articles = getArticles(3);
  const stats = getCatalogStats();
  const brands = getBrands();
  const settings = getSettings();

  return (
    <>
      <JsonLd data={[organizationJsonLd(settings), websiteJsonLd()]} />

      <section className="hero">
        <div className="container hero-inner">
          <div>
            <span className="hero-eyebrow">
              <span className="dot" />
              {t.home.heroEyebrow}
            </span>
            <h1>{t.home.heroTitle}</h1>
            <p className="hero-lead">{t.home.heroLead}</p>
            <div className="hero-actions">
              <Link href={`/${locale}/products`} className="btn btn-primary">
                {t.home.ctaCatalog}
                <ArrowIcon size={16} />
              </Link>
              <Link href={`/${locale}/quote`} className="btn btn-ghost-light">
                {t.home.ctaQuote}
              </Link>
            </div>
            <div className="hero-stats">
              <div>
                <div className="stat-value">
                  {formatNumber(stats.products, locale)}
                  <span>+</span>
                </div>
                <div className="stat-label">{t.home.stat1}</div>
              </div>
              <div>
                <div className="stat-value">
                  24<span>h</span>
                </div>
                <div className="stat-label">{t.home.stat2}</div>
              </div>
              <div>
                <div className="stat-value">
                  {formatNumber(brands.length, locale)}
                  <span>+</span>
                </div>
                <div className="stat-label">{t.home.stat3}</div>
              </div>
              <div>
                <div className="stat-value">
                  20<span>+</span>
                </div>
                <div className="stat-label">{t.home.stat4}</div>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <figure className="hero-figure">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/hero.jpg"
                alt={locale === "fa" ? "خط تولید صنعتی با ماشین‌آلات دقیق" : "Industrial production line"}
                width={860}
                height={640}
              />
              <figcaption className="hero-figure-caption">
                <div>
                  <span className="label">Central warehouse · Tehran</span>
                  <strong>{locale === "fa" ? "موجودی زنده، ارسال روزانه" : "Live stock, daily dispatch"}</strong>
                </div>
                <span className="stock-chip">
                  <i />
                  {locale === "fa" ? "موجود در انبار" : "In stock"}
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <div className="brand-strip">
        <div className="container brand-strip-inner">
          <span className="brand-strip-label">{t.home.brandLabel}</span>
          <div className="brand-strip-list">
            {BRAND_LOGOS.map((logo) => (
              <span key={logo} className="brand-logo">
                {logo}
              </span>
            ))}
          </div>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">{t.home.catsEyebrow}</span>
              <h2>{t.home.catsTitle}</h2>
              <p className="section-lead">{t.home.catsLead}</p>
            </div>
            <Link href={`/${locale}/categories`} className="link-arrow">
              {t.common.viewAll} <ArrowIcon size={15} />
            </Link>
          </div>

          <div className="cat-grid">
            {categories.map((category) => (
              <Link key={category.id} href={`/${locale}/categories/${category.slug}`} className="cat-card">
                <span className="cat-icon">
                  <CategoryIcon icon={category.icon} size={24} />
                </span>
                <span className="cat-name">{locale === "fa" ? category.name_fa : category.name_en}</span>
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

      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">{t.home.featuredEyebrow}</span>
              <h2>{t.home.featuredTitle}</h2>
              <p className="section-lead">{t.home.featuredLead}</p>
            </div>
            <Link href={`/${locale}/products`} className="link-arrow">
              {t.common.viewAll} <ArrowIcon size={15} />
            </Link>
          </div>
          <div className="product-grid">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} locale={locale} t={t} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">{t.home.servicesEyebrow}</span>
              <h2>{t.home.servicesTitle}</h2>
            </div>
          </div>
          <div className="service-grid">
            {[
              { num: "01", title: t.home.service1Title, text: t.home.service1Text, icon: <TruckIcon size={20} /> },
              { num: "02", title: t.home.service2Title, text: t.home.service2Text, icon: <HeadsetIcon size={20} /> },
              { num: "03", title: t.home.service3Title, text: t.home.service3Text, icon: <ShieldIcon size={20} /> },
            ].map((service) => (
              <div key={service.num} className="service-card">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span className="num">{service.num}</span>
                  <span style={{ color: "var(--accent-2)" }}>{service.icon}</span>
                </div>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
                <div className="line" />
                <Link href={`/${locale}/about`} className="link-arrow" style={{ color: "#fff" }}>
                  {t.nav.about} <ArrowIcon size={14} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div className="split-media">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/engineering.jpg"
              alt={locale === "fa" ? "کارشناس فنی در حال بازرسی تجهیزات" : "Engineer inspecting equipment"}
              width={760}
              height={560}
            />
            <div className="overlay-card">
              <div className="big">{formatNumber(98, locale)}%</div>
              <small>{locale === "fa" ? "سفارش‌های ارسال‌شده از موجودی" : "Orders shipped from stock"}</small>
            </div>
          </div>
          <div>
            <span className="eyebrow">{t.home.whyEyebrow}</span>
            <h2 style={{ fontSize: "clamp(1.5rem, 2.4vw, 2rem)", lineHeight: 1.45 }}>{t.home.whyTitle}</h2>
            <p className="section-lead">{t.home.whyLead}</p>
            <div className="spec-list">
              {[t.home.why1, t.home.why2, t.home.why3, t.home.why4].map((item) => (
                <div key={item} className="spec-item">
                  <CheckIcon size={17} />
                  <span>{item}</span>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 26 }}>
              <Link href={`/${locale}/about`} className="btn btn-dark">
                {t.nav.about}
                <ArrowIcon size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">{t.home.articlesEyebrow}</span>
              <h2>{t.home.articlesTitle}</h2>
            </div>
            <Link href={`/${locale}/articles`} className="link-arrow">
              {t.common.viewAll} <ArrowIcon size={15} />
            </Link>
          </div>
          <div className="article-grid">
            {articles.map((article) => (
              <Link key={article.id} href={`/${locale}/articles/${article.slug}`} className="article-card">
                <div className={`article-cover cover-${article.cover}`}>
                  <span className="article-tag">{locale === "fa" ? article.tag_fa : article.tag_en}</span>
                  <CategoryIcon icon={iconForCategory(article.cover)} size={54} />
                </div>
                <div className="article-body">
                  <h3 className="article-title">{locale === "fa" ? article.title_fa : article.title_en}</h3>
                  <p className="article-excerpt">
                    {locale === "fa" ? article.excerpt_fa : article.excerpt_en}
                  </p>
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
        </div>
      </section>

      <section className="cta-band">
        <div className="container cta-inner">
          <div>
            <h2>{t.home.ctaTitle}</h2>
            <p>{t.home.ctaLead}</p>
          </div>
          <Link href={`/${locale}/quote`} className="btn btn-primary">
            <DocIcon size={17} />
            {t.home.ctaButton}
          </Link>
        </div>
      </section>
    </>
  );
}
