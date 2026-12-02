import Link from "next/link";
import type { Metadata } from "next";
import { MailIcon, PhoneIcon, PinIcon } from "@/components/icons";
import { ContactForm } from "@/components/contact-form";
import { getDict, resolveLocale } from "@/lib/i18n";
import { getSettings } from "@/lib/queries";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const locale = resolveLocale((await params).locale);
  const t = getDict(locale);
  return pageMeta({
    locale,
    path: "/contact",
    title: t.nav.contact,
    description: t.contact.lead,
  });
}

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = resolveLocale((await params).locale);
  const t = getDict(locale);
  const settings = getSettings();
  const address = locale === "fa" ? settings.address_fa : settings.address_en;
  const hours = locale === "fa" ? settings.hours_fa : settings.hours_en;

  return (
    <>
      <section className="page-head">
        <div className="container">
          <nav className="crumbs">
            <Link href={`/${locale}`}>{t.product.breadcrumbHome}</Link>
            <span className="sep">/</span>
            <span>{t.nav.contact}</span>
          </nav>
          <h1>{t.contact.title}</h1>
          <p>{t.contact.lead}</p>
        </div>
      </section>

      <section className="section" style={{ paddingBlock: 44 }}>
        <div className="container contact-grid">
          <div>
            <div className="info-card">
              <h3>{t.contact.officeTitle}</h3>
              <p>{address}</p>
            </div>
            <div className="info-card" style={{ marginTop: 12 }}>
              <h3>{t.contact.warehouseTitle}</h3>
              <p>{locale === "fa" ? settings.warehouse_fa : settings.warehouse_en}</p>
            </div>
            <div className="info-card" style={{ marginTop: 12 }}>
              <h3>{t.contact.hoursTitle}</h3>
              <p>{hours}</p>
            </div>
            <div className="info-card" style={{ marginTop: 12 }}>
              <h3>{t.footer.contact}</h3>
              <p className="mono">{settings.phone}</p>
              <p className="mono" style={{ fontSize: 12 }}>{settings.mobile}</p>
              <p>
                <a href={`mailto:${settings.email}`}>{settings.email}</a>
              </p>
              <p>
                <a href="https://t.me/Khaleq_salehi" target="_blank" rel="noreferrer">{settings.telegram}</a>
              </p>
              <p>{settings.contact_name}</p>
            </div>
            <div style={{ display: "flex", gap: 10, marginTop: 16, flexWrap: "wrap" }}>
              <a href={`tel:${settings.phone.replace(/\s/g, "")}`} className="btn btn-outline btn-sm">
                <PhoneIcon size={14} /> {settings.phone}
              </a>
              <a href={`mailto:${settings.email}`} className="btn btn-outline btn-sm">
                <MailIcon size={14} /> {settings.email}
              </a>
              <a href="https://t.me/Khaleq_salehi" target="_blank" rel="noreferrer" className="btn btn-outline btn-sm">
                <MailIcon size={14} /> {settings.telegram}
              </a>
              <span className="btn btn-outline btn-sm" style={{ cursor: "default" }}>
                <PinIcon size={14} /> {locale === "fa" ? "تهران" : "Tehran"}
              </span>
            </div>
          </div>
          <ContactForm locale={locale} t={t} />
        </div>
      </section>
    </>
  );
}
