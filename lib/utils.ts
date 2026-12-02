export function cn(...values: Array<string | false | null | undefined>) {
  return values.filter(Boolean).join(" ");
}

const faDigits = new Intl.NumberFormat("fa-IR");
const enDigits = new Intl.NumberFormat("en-US");

export function formatNumber(value: number, locale: string) {
  return locale === "fa" ? faDigits.format(value) : enDigits.format(value);
}

export function formatPrice(value: number, locale: string) {
  if (!value) return "";
  return formatNumber(value, locale);
}

export function slugify(input: string) {
  return input
    .toString()
    .trim()
    .toLowerCase()
    .replace(/['"]/g, "")
    .replace(/[^a-z0-9\u0600-\u06FF]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 90);
}

export function siteUrl() {
  return (process.env.NEXT_PUBLIC_SITE_URL || "http://127.0.0.1:3000").replace(/\/$/, "");
}

export function absoluteUrl(path: string) {
  return `${siteUrl()}${path.startsWith("/") ? path : `/${path}`}`;
}

export function formatDate(value: string, locale: string) {
  const date = new Date(value.includes("T") ? value : `${value.replace(" ", "T")}Z`);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat(locale === "fa" ? "fa-IR" : "en-GB", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(date);
}

export function orderCode() {
  const now = new Date();
  const stamp = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}${String(now.getDate()).padStart(2, "0")}`;
  const random = Math.floor(1000 + Math.random() * 9000);
  return `AS-${stamp}-${random}`;
}

export function stockState(stock: number) {
  if (stock <= 0) return "out" as const;
  if (stock <= 8) return "low" as const;
  return "in" as const;
}
