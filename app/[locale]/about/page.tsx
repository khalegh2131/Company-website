import Link from "next/link";
import type { Metadata } from "next";
import { ArrowIcon, CheckIcon } from "@/components/icons";
import { getDict, resolveLocale } from "@/lib/i18n";
import { getCategories, getSettings } from "@/lib/queries";
import { pageMeta } from "@/lib/seo";
import { formatNumber } from "@/lib/utils";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const locale = resolveLocale((await params).locale);
  const t = getDict(locale);
  return pageMeta({
    locale,
    path: "/about",
    title: t.nav.about,
    description: t.about.lead,
  });
}

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = resolveLocale((await params).locale);
  const t = getDict(locale);
  const settings = getSettings();
  const categories = getCategories();
  const siteName = locale === "fa" ? settings.site_name_fa : settings.site_name_en;

  const timeline = [t.about.t1, t.about.t2, t.about.t3, t.about.t4];

  return (
    <>
      <section className="page-head">
        <div className="container">
          <nav className="crumbs">
            <Link href={`/${locale}`}>{t.product.breadcrumbHome}</Link>
            <span className="sep">/</span>
            <span>{t.nav.about}</span>
          </nav>
          <h1>{t.about.title}</h1>
          <p>{t.about.lead}</p>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div>
            <span className="eyebrow">{t.home.whyEyebrow}</span>
            <h2 style={{ fontSize: "clamp(1.5rem, 2.4vw, 2rem)", lineHeight: 1.45 }}>{t.about.storyTitle}</h2>
            <div className="prose" style={{ marginTop: 18 }}>
              <p>{t.about.p1}</p>
              <p>{t.about.p2}</p>
            </div>
          </div>
          <div className="split-media">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/engineering.jpg" alt={siteName} width={760} height={560} />
            <div className="overlay-card">
              <div className="big">{formatNumber(categories.length, locale)}+</div>
              <small>{locale === "fa" ? "گروه تخصصی" : "product groups"}</small>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">{t.home.servicesEyebrow}</span>
              <h2>{t.about.valuesTitle}</h2>
            </div>
          </div>
          <div className="spec-list" style={{ maxWidth: 720 }}>
            {[
              { title: t.about.v1Title, text: t.about.v1Text },
              { title: t.about.v2Title, text: t.about.v2Text },
              { title: t.about.v3Title, text: t.about.v3Text },
            ].map((item) => (
              <div key={item.title} className="spec-item">
                <CheckIcon size={17} />
                <div>
                  <strong style={{ display: "block", marginBottom: 4 }}>{item.title}</strong>
                  <span style={{ color: "var(--steel)" }}>{item.text}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">{t.home.whyEyebrow}</span>
              <h2>{t.about.timelineTitle}</h2>
            </div>
          </div>
          <div className="spec-list">
            {timeline.map((item) => (
              <div key={item} className="spec-item">
                <CheckIcon size={17} />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container" style={{ maxWidth: 720 }}>
          <div className="info-card">
            <h3>{t.about.certsTitle}</h3>
            <p>{t.about.certsLead}</p>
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
            <ArrowIcon size={17} />
            {t.home.ctaButton}
          </Link>
        </div>
      </section>
    </>
  );
}
