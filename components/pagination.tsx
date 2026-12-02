import Link from "next/link";
import type { Locale } from "@/lib/i18n";

export function Pagination({
  page,
  pages,
  basePath,
  params,
  locale,
}: {
  page: number;
  pages: number;
  basePath: string;
  params: Record<string, string | undefined>;
  locale: Locale;
}) {
  if (pages <= 1) return null;

  function href(target: number) {
    const search = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value) search.set(key, value);
    });
    if (target > 1) search.set("page", String(target));
    const query = search.toString();
    return `${basePath}${query ? `?${query}` : ""}`;
  }

  const windowStart = Math.max(1, Math.min(page - 2, pages - 4));
  const numbers = Array.from({ length: Math.min(5, pages) }, (_, index) => windowStart + index).filter(
    (value) => value <= pages,
  );

  return (
    <nav className="pagination" aria-label="pagination">
      <Link
        href={href(page - 1)}
        className={`page-btn${page <= 1 ? " disabled" : ""}`}
        aria-disabled={page <= 1}
      >
        {locale === "fa" ? "قبلی" : "Prev"}
      </Link>
      {numbers.map((number) => (
        <Link key={number} href={href(number)} className={`page-btn${number === page ? " active" : ""}`}>
          {number}
        </Link>
      ))}
      <Link
        href={href(page + 1)}
        className={`page-btn${page >= pages ? " disabled" : ""}`}
        aria-disabled={page >= pages}
      >
        {locale === "fa" ? "بعدی" : "Next"}
      </Link>
    </nav>
  );
}
