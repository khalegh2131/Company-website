import type { Metadata } from "next";
import { absoluteUrl, siteUrl } from "@/lib/utils";
import type { Locale } from "@/lib/i18n";
import type { ArticleRow, ProductRow } from "@/lib/queries";

type MetaInput = {
  locale: Locale;
  path: string;
  title: string;
  description: string;
  image?: string;
  type?: "website" | "article" | "product";
  noIndex?: boolean;
};

export function pageMeta({ locale, path, title, description, image, type = "website", noIndex }: MetaInput): Metadata {
  const canonical = absoluteUrl(`/${locale}${path}`);
  const fa = absoluteUrl(`/fa${path}`);
  const en = absoluteUrl(`/en${path}`);
  const ar = absoluteUrl(`/ar${path}`);

  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        "fa-IR": fa,
        "en-US": en,
        "ar-SA": ar,
        "x-default": en,
      },
    },
    robots: noIndex ? { index: false, follow: false } : { index: true, follow: true },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: "Arman Sanat",
      locale: locale === "fa" ? "fa_IR" : locale === "ar" ? "ar_SA" : "en_US",
      type: type === "product" ? "website" : type,
      images: image ? [{ url: image }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: image ? [image] : undefined,
    },
  };
}

export function organizationJsonLd(settings: Record<string, string>) {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: settings.site_name_en || "Arman Sanat",
    alternateName: settings.site_name_fa || "آرمان صنعت",
    url: siteUrl(),
    email: settings.email,
    telephone: settings.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: settings.address_en,
      addressLocality: "Tehran",
      addressCountry: "IR",
    },
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    url: siteUrl(),
    potentialAction: {
      "@type": "SearchAction",
      target: `${siteUrl()}/fa/products?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
}

export function productJsonLd(product: ProductRow, locale: Locale, settings: Record<string, string>) {
  const path = `/${locale}/products/${product.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: locale === "fa" ? product.name_fa : product.name_en,
    sku: product.sku,
    description: locale === "fa" ? product.short_fa : product.short_en,
    brand: { "@type": "Brand", name: product.brand },
    category: locale === "fa" ? product.category_fa : product.category_en,
    url: absoluteUrl(path),
    image: product.image ? [product.image] : undefined,
    offers: {
      "@type": "Offer",
      url: absoluteUrl(path),
      priceCurrency: "IRR",
      price: product.price ? product.price * 10 : undefined,
      availability:
        product.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/PreOrder",
      seller: { "@type": "Organization", name: settings.site_name_en || "Arman Sanat" },
    },
  };
}

export function articleJsonLd(article: ArticleRow, locale: Locale) {
  const path = `/${locale}/articles/${article.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: locale === "fa" ? article.title_fa : article.title_en,
    description: locale === "fa" ? article.excerpt_fa : article.excerpt_en,
    datePublished: article.created_at,
    inLanguage: locale === "fa" ? "fa-IR" : locale === "ar" ? "ar-SA" : "en-US",
    mainEntityOfPage: absoluteUrl(path),
    author: { "@type": "Organization", name: "Arman Sanat" },
    publisher: { "@type": "Organization", name: "Arman Sanat" },
  };
}

export function breadcrumbJsonLd(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
