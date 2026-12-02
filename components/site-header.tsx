"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/components/cart-provider";
import {
  CartIcon,
  ClockIcon,
  CloseIcon,
  MailIcon,
  MenuIcon,
  PhoneIcon,
  SearchIcon,
} from "@/components/icons";
import { isRtl, locales } from "@/lib/i18n";
import type { Dictionary, Locale } from "@/lib/i18n";

export function SiteHeader({
  locale,
  t,
  phone,
  email,
  hours,
  siteNameFa,
  siteNameEn,
  tagline,
}: {
  locale: Locale;
  t: Dictionary;
  phone: string;
  email: string;
  hours: string;
  siteNameFa: string;
  siteNameEn: string;
  tagline: string;
}) {
  const pathname = usePathname() || `/${locale}`;
  const { count, ready } = useCart();
  const [open, setOpen] = useState(false);
  const currentIndex = locales.indexOf(locale);
  const otherLocale: Locale = locales[(currentIndex + 1) % locales.length];
  const switchedPath = pathname.replace(/^\/(en|fa|ar)/, `/${otherLocale}`);
  const siteName = locale === "fa" ? siteNameFa : siteNameEn;

  const links = [
    { href: `/${locale}`, label: t.nav.home, match: "exact" },
    { href: `/${locale}/products`, label: t.nav.products },
    { href: `/${locale}/categories`, label: t.nav.categories },
    { href: `/${locale}/articles`, label: t.nav.articles },
    { href: `/${locale}/about`, label: t.nav.about },
    { href: `/${locale}/contact`, label: t.nav.contact },
  ];

  function isActive(href: string, exact?: boolean) {
    if (exact || href === `/${locale}`) return pathname === href;
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <>
      <div className="topbar">
        <div className="container topbar-inner">
          <div className="topbar-group">
            <a href={`tel:${phone.replace(/\s/g, "")}`} className="mono">
              <PhoneIcon size={13} /> {phone}
            </a>
            <a href={`mailto:${email}`}>
              <MailIcon size={13} /> {email}
            </a>
          </div>
          <div className="topbar-group">
            <span className="topbar-tag">
              {isRtl(locale) ? "ارسال به سراسر ایران" : "Nationwide delivery"}
            </span>
            <span>
              <ClockIcon size={13} /> {hours}
            </span>
          </div>
        </div>
      </div>

      <header className="site-header">
        <div className="container header-inner">
          <Link href={`/${locale}`} className="brand" aria-label={siteName}>
            <span className="brand-mark">AS</span>
            <span className="brand-text">
              <span className="brand-name">{siteName}</span>
              <span className="brand-latin">{tagline}</span>
            </span>
          </Link>

          <nav className="nav" aria-label="main">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`nav-link${isActive(link.href, link.match === "exact") ? " active" : ""}`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="header-actions">
            <form className="search-form" action={`/${locale}/products`} method="get" role="search">
              <SearchIcon size={15} />
              <input type="search" name="q" placeholder={t.nav.searchPlaceholder} aria-label={t.nav.search} />
              <button type="submit" aria-label={t.nav.search}>
                <SearchIcon size={15} />
              </button>
            </form>
            <Link href={`/${locale}/quote`} className="btn btn-primary btn-sm" style={{ minHeight: 40 }}>
              {t.nav.quote}
            </Link>
            <Link href={switchedPath} className="lang-switch" hrefLang={otherLocale}>
              {otherLocale.toUpperCase()}
            </Link>
            <Link href={`/${locale}/cart`} className="icon-btn" aria-label={t.nav.cart}>
              <CartIcon size={19} />
              {ready && count > 0 ? <span className="cart-count">{count}</span> : null}
            </Link>
            <button
              type="button"
              className="icon-btn mobile-toggle"
              onClick={() => setOpen((value) => !value)}
              aria-label="menu"
              aria-expanded={open}
            >
              {open ? <CloseIcon size={19} /> : <MenuIcon size={19} />}
            </button>
          </div>
        </div>

        <div className={`mobile-nav${open ? " open" : ""}`}>
          <div className="container" onClick={() => setOpen(false)}>
            <form className="search-form" action={`/${locale}/products`} method="get" role="search" style={{ margin: "10px 0 14px", display: "flex", minWidth: 0 }}>
              <SearchIcon size={15} />
              <input type="search" name="q" placeholder={t.nav.searchPlaceholder} aria-label={t.nav.search} />
            </form>
            {links.map((link) => (
              <Link key={link.href} href={link.href}>
                {link.label}
              </Link>
            ))}
            <Link href={`/${locale}/quote`}>{t.nav.quote}</Link>
          </div>
        </div>
      </header>
    </>
  );
}
