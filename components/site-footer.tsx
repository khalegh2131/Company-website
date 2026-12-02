import Link from "next/link";
import { MailIcon, PhoneIcon, PinIcon } from "@/components/icons";
import type { Dictionary, Locale } from "@/lib/i18n";
import type { CategoryRow } from "@/lib/queries";

export function SiteFooter({
  locale,
  t,
  settings,
  categories,
}: {
  locale: Locale;
  t: Dictionary;
  settings: Record<string, string>;
  categories: CategoryRow[];
}) {
  const year = new Date().getFullYear();
  const siteName = locale === "fa" ? settings.site_name_fa : settings.site_name_en;
  const address = locale === "fa" ? settings.address_fa : settings.address_en;

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link href={`/${locale}`} className="brand">
              <span className="brand-mark">AS</span>
              <span className="brand-text">
                <span className="brand-name">{siteName}</span>
                <span className="brand-latin">ARMAN SANAT</span>
              </span>
            </Link>
            <p className="footer-about">{t.footer.about}</p>
            <div style={{ display: "flex", gap: 10, marginTop: 18 }}>
              <span className="badge" style={{ background: "rgba(255,255,255,.08)", color: "#c7d2de" }}>
                ISO 9001
              </span>
              <span className="badge" style={{ background: "rgba(255,255,255,.08)", color: "#c7d2de" }}>
                IEC / DIN
              </span>
            </div>
          </div>

          <div>
            <h3 className="footer-title">{t.footer.quick}</h3>
            <div className="footer-links">
              <Link href={`/${locale}/products`}>{t.nav.products}</Link>
              <Link href={`/${locale}/categories`}>{t.nav.categories}</Link>
              <Link href={`/${locale}/articles`}>{t.nav.articles}</Link>
              <Link href={`/${locale}/about`}>{t.nav.about}</Link>
              <Link href={`/${locale}/contact`}>{t.nav.contact}</Link>
              <Link href={`/${locale}/quote`}>{t.nav.quote}</Link>
            </div>
          </div>

          <div>
            <h3 className="footer-title">{t.footer.cats}</h3>
            <div className="footer-links">
              {categories.slice(0, 6).map((category) => (
                <Link key={category.id} href={`/${locale}/categories/${category.slug}`}>
                  {locale === "fa" ? category.name_fa : category.name_en}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="footer-title">{t.footer.contact}</h3>
            <div className="footer-contact">
              <div>
                <PhoneIcon size={14} />
                <a href={`tel:${settings.phone.replace(/\s/g, "")}`} className="mono">
                  {settings.phone}
                </a>
              </div>
              <div>
                <MailIcon size={14} />
                <a href={`mailto:${settings.email}`}>{settings.email}</a>
              </div>
              <div>
                <PinIcon size={14} />
                <span>{address}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {year} {siteName} — {t.footer.rights}
          </span>
          <div className="footer-bottom-links">
            <Link href={`/${locale}/about`}>{t.footer.terms}</Link>
            <Link href={`/${locale}/about`}>{t.footer.privacy}</Link>
            <Link href={`/${locale}/admin`} style={{ opacity: 0.7 }}>
              {locale === "fa" ? "ورود مدیریت" : "Admin"}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
