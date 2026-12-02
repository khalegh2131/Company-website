import { NextResponse } from "next/server";
import { get, run } from "@/lib/db";
import { orderCode } from "@/lib/utils";

type Incoming = {
  name?: string;
  company?: string;
  phone?: string;
  email?: string;
  city?: string;
  address?: string;
  note?: string;
  locale?: string;
  items?: Array<{ id?: number; qty?: number }>;
};

export async function POST(request: Request) {
  let body: Incoming;
  try {
    body = (await request.json()) as Incoming;
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }

  const name = (body.name || "").trim().slice(0, 120);
  const phone = (body.phone || "").trim().slice(0, 40);
  if (!name || !phone) {
    return NextResponse.json({ error: "missing_contact" }, { status: 400 });
  }

  const requested = Array.isArray(body.items) ? body.items.slice(0, 100) : [];
  if (requested.length === 0) {
    return NextResponse.json({ error: "empty_cart" }, { status: 400 });
  }

  const items: Array<{
    id: number;
    sku: string;
    slug: string;
    name_fa: string;
    name_en: string;
    price: number;
    unit_fa: string;
    unit_en: string;
    qty: number;
  }> = [];

  for (const entry of requested) {
    const product = get<{
      id: number;
      sku: string;
      slug: string;
      name_fa: string;
      name_en: string;
      price: number;
      unit_fa: string;
      unit_en: string;
      min_qty: number;
    }>("SELECT id, sku, slug, name_fa, name_en, price, unit_fa, unit_en, min_qty FROM products WHERE id = ? AND active = 1", [
      Number(entry.id) || 0,
    ]);
    if (!product) continue;
    const qty = Math.max(product.min_qty || 1, Math.min(100000, Math.floor(Number(entry.qty) || 1)));
    items.push({
      id: product.id,
      sku: product.sku,
      slug: product.slug,
      name_fa: product.name_fa,
      name_en: product.name_en,
      price: product.price,
      unit_fa: product.unit_fa,
      unit_en: product.unit_en,
      qty,
    });
  }

  if (items.length === 0) {
    return NextResponse.json({ error: "no_valid_items" }, { status: 400 });
  }

  const total = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const code = orderCode();

  run(
    `INSERT INTO orders (code, name, company, phone, email, city, address, note, items, total, status, kind, locale)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'new', 'order', ?)`,
    [
      code,
      name,
      (body.company || "").trim().slice(0, 160),
      phone,
      (body.email || "").trim().slice(0, 160),
      (body.city || "").trim().slice(0, 80),
      (body.address || "").trim().slice(0, 400),
      (body.note || "").trim().slice(0, 1500),
      JSON.stringify(items),
      total,
      body.locale === "en" ? "en" : "fa",
    ],
  );

  return NextResponse.json({ ok: true, code, total });
}
