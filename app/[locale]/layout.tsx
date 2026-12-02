import type { Metadata } from "next";
import { notFound } from "next/navigation";
import "../globals.css";
import { CartProvider } from "@/components/cart-provider";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { getDict, isRtl, locales, resolveLocale } from "@/lib/i18n";
import { getCategories, getSettings } from "@/lib/queries";
import { siteUrl } from "@/lib/utils";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: {
    default: "آرمان صنعت | تأمین تخصصی تجهیزات صنعتی",
    template: "%s — آرمان صنعت",
  },
  description:
    "تأمین‌کننده تجهیزات برق صنعتی، اتوماسیون، ابزار دقیق، پنوماتیک و قطعات مکانیکی برای صنایع ایران.",
  applicationName: "Arman Sanat",
  formatDetection: { telephone: true, email: true, address: true },
  icons: {
    icon: "/favicon.svg",
  },
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!locales.includes(raw as (typeof locales)[number])) notFound();
  const locale = resolveLocale(raw);
  const t = getDict(locale);
  const settings = getSettings();
  const categories = getCategories();
  const hours = locale === "fa" ? settings.hours_fa : settings.hours_en;

  return (
    <html lang={locale} dir={isRtl(locale) ? "rtl" : "ltr"} suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@300;400;500;600;700;800&family=Inter:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <CartProvider>
          <SiteHeader
            locale={locale}
            t={t}
            phone={settings.phone}
            email={settings.email}
            hours={hours}
            siteNameFa={settings.site_name_fa}
            siteNameEn={settings.site_name_en}
            tagline={t.brand.tagline}
          />
          <main>{children}</main>
          <SiteFooter locale={locale} t={t} settings={settings} categories={categories} />
        </CartProvider>
      </body>
    </html>
  );
}
