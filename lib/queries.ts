import { all, get } from "@/lib/db";

export const PAGE_SIZE = 12;

export type CategoryRow = {
  id: number;
  slug: string;
  name_fa: string;
  name_en: string;
  desc_fa: string;
  desc_en: string;
  icon: string;
  sort: number;
  product_count?: number;
};

export type ProductRow = {
  id: number;
  sku: string;
  slug: string;
  category_id: number | null;
  name_fa: string;
  name_en: string;
  short_fa: string;
  short_en: string;
  desc_fa: string;
  desc_en: string;
  brand: string;
  price: number;
  unit_fa: string;
  unit_en: string;
  stock: number;
  min_qty: number;
  specs: string;
  image: string;
  datasheet: string;
  featured: number;
  active: number;
  created_at: string;
  category_slug?: string | null;
  category_fa?: string | null;
  category_en?: string | null;
};

export type SpecRow = { k_fa: string; k_en: string; v_fa: string; v_en: string };

export function parseSpecs(raw: string | null | undefined): SpecRow[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as SpecRow[]) : [];
  } catch {
    return [];
  }
}

export function getCategories(): CategoryRow[] {
  return all<CategoryRow>(
    `SELECT c.*, (SELECT COUNT(*) FROM products p WHERE p.category_id = c.id AND p.active = 1) AS product_count
     FROM categories c ORDER BY c.sort ASC, c.id ASC`,
  );
}

export function getCategoryBySlug(slug: string): CategoryRow | undefined {
  return get<CategoryRow>("SELECT * FROM categories WHERE slug = ?", [slug]);
}

type ProductOptions = {
  q?: string;
  category?: string;
  brand?: string;
  sort?: string;
  page?: number;
  perPage?: number;
  featured?: boolean;
  inStock?: boolean;
  includeInactive?: boolean;
};

export function getProducts(options: ProductOptions = {}) {
  const perPage = options.perPage || PAGE_SIZE;
  const page = Math.max(1, options.page || 1);
  const where: string[] = [];
  const params: Array<string | number | null> = [];

  if (!options.includeInactive) where.push("p.active = 1");
  if (options.featured) where.push("p.featured = 1");
  if (options.inStock) where.push("p.stock > 0");

  if (options.q) {
    where.push("(p.name_fa LIKE ? OR p.name_en LIKE ? OR p.sku LIKE ? OR p.brand LIKE ? OR p.short_fa LIKE ?)");
    const like = `%${options.q.trim()}%`;
    params.push(like, like, like, like, like);
  }
  if (options.category) {
    where.push("c.slug = ?");
    params.push(options.category);
  }
  if (options.brand) {
    where.push("p.brand = ?");
    params.push(options.brand);
  }

  const clause = where.length ? `WHERE ${where.join(" AND ")}` : "";

  const orderBy =
    options.sort === "price-asc"
      ? "CASE WHEN p.price = 0 THEN 1 ELSE 0 END ASC, p.price ASC"
      : options.sort === "price-desc"
        ? "p.price DESC"
        : options.sort === "name"
          ? "p.name_fa ASC"
          : "p.featured DESC, p.created_at DESC";

  const total = get<{ c: number }>(
    `SELECT COUNT(*) AS c FROM products p LEFT JOIN categories c ON c.id = p.category_id ${clause}`,
    params,
  );

  const items = all<ProductRow>(
    `SELECT p.*, c.slug AS category_slug, c.name_fa AS category_fa, c.name_en AS category_en
     FROM products p LEFT JOIN categories c ON c.id = p.category_id
     ${clause}
     ORDER BY ${orderBy}
     LIMIT ? OFFSET ?`,
    [...params, perPage, (page - 1) * perPage],
  );

  const count = total?.c ?? 0;
  return {
    items,
    total: count,
    page,
    perPage,
    pages: Math.max(1, Math.ceil(count / perPage)),
  };
}

export function getProductBySlug(slug: string): ProductRow | undefined {
  return get<ProductRow>(
    `SELECT p.*, c.slug AS category_slug, c.name_fa AS category_fa, c.name_en AS category_en
     FROM products p LEFT JOIN categories c ON c.id = p.category_id
     WHERE p.slug = ? AND p.active = 1`,
    [slug],
  );
}

export function getRelatedProducts(product: ProductRow, limit = 4): ProductRow[] {
  return all<ProductRow>(
    `SELECT p.*, c.slug AS category_slug, c.name_fa AS category_fa, c.name_en AS category_en
     FROM products p LEFT JOIN categories c ON c.id = p.category_id
     WHERE p.active = 1 AND p.id <> ? AND p.category_id = ?
     ORDER BY p.featured DESC, RANDOM() LIMIT ?`,
    [product.id, product.category_id, limit],
  );
}

export function getFeaturedProducts(limit = 8): ProductRow[] {
  return all<ProductRow>(
    `SELECT p.*, c.slug AS category_slug, c.name_fa AS category_fa, c.name_en AS category_en
     FROM products p LEFT JOIN categories c ON c.id = p.category_id
     WHERE p.active = 1 AND p.featured = 1
     ORDER BY p.created_at DESC LIMIT ?`,
    [limit],
  );
}

export function getBrands(categorySlug?: string): Array<{ brand: string; count: number }> {
  if (categorySlug) {
    return all<{ brand: string; count: number }>(
      `SELECT p.brand, COUNT(*) AS count FROM products p
       JOIN categories c ON c.id = p.category_id
       WHERE p.active = 1 AND c.slug = ? GROUP BY p.brand ORDER BY p.brand ASC`,
      [categorySlug],
    );
  }
  return all<{ brand: string; count: number }>(
    "SELECT brand, COUNT(*) AS count FROM products WHERE active = 1 GROUP BY brand ORDER BY brand ASC",
  );
}

export type ArticleRow = {
  id: number;
  slug: string;
  title_fa: string;
  title_en: string;
  excerpt_fa: string;
  excerpt_en: string;
  body_fa: string;
  body_en: string;
  cover: string;
  tag_fa: string;
  tag_en: string;
  published: number;
  created_at: string;
};

export function getArticles(limit?: number): ArticleRow[] {
  const sql = `SELECT * FROM articles WHERE published = 1 ORDER BY created_at DESC${limit ? " LIMIT ?" : ""}`;
  return all<ArticleRow>(sql, limit ? [limit] : []);
}

export function getArticleBySlug(slug: string): ArticleRow | undefined {
  return get<ArticleRow>("SELECT * FROM articles WHERE slug = ? AND published = 1", [slug]);
}

export function getSettings(): Record<string, string> {
  const rows = all<{ key: string; value: string }>("SELECT key, value FROM settings");
  return Object.fromEntries(rows.map((row) => [row.key, row.value]));
}

export function getOrderByCode(code: string) {
  return get<{
    id: number;
    code: string;
    name: string;
    company: string;
    phone: string;
    email: string;
    city: string;
    address: string;
    note: string;
    items: string;
    total: number;
    status: string;
    kind: string;
    locale: string;
    created_at: string;
  }>("SELECT * FROM orders WHERE code = ?", [code]);
}

export function getCatalogStats() {
  const products = get<{ c: number }>("SELECT COUNT(*) AS c FROM products WHERE active = 1");
  const categories = get<{ c: number }>("SELECT COUNT(*) AS c FROM categories");
  const brands = get<{ c: number }>("SELECT COUNT(DISTINCT brand) AS c FROM products WHERE active = 1");
  return {
    products: products?.c ?? 0,
    categories: categories?.c ?? 0,
    brands: brands?.c ?? 0,
  };
}
