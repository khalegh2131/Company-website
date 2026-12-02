import "server-only";
import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import { seedDatabase } from "@/lib/seed";
import { hashPassword } from "@/lib/auth-password";

const SCHEMA = `
CREATE TABLE IF NOT EXISTS categories (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  slug TEXT NOT NULL UNIQUE,
  name_fa TEXT NOT NULL,
  name_en TEXT NOT NULL,
  desc_fa TEXT DEFAULT '',
  desc_en TEXT DEFAULT '',
  icon TEXT DEFAULT 'gear',
  sort INTEGER DEFAULT 0
);

CREATE TABLE IF NOT EXISTS products (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  sku TEXT NOT NULL UNIQUE,
  slug TEXT NOT NULL UNIQUE,
  category_id INTEGER REFERENCES categories(id) ON DELETE SET NULL,
  name_fa TEXT NOT NULL,
  name_en TEXT NOT NULL,
  short_fa TEXT DEFAULT '',
  short_en TEXT DEFAULT '',
  desc_fa TEXT DEFAULT '',
  desc_en TEXT DEFAULT '',
  brand TEXT DEFAULT '',
  price INTEGER DEFAULT 0,
  unit_fa TEXT DEFAULT 'عدد',
  unit_en TEXT DEFAULT 'pc',
  stock INTEGER DEFAULT 0,
  min_qty INTEGER DEFAULT 1,
  specs TEXT DEFAULT '[]',
  image TEXT DEFAULT '',
  datasheet TEXT DEFAULT '',
  featured INTEGER DEFAULT 0,
  active INTEGER DEFAULT 1,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_products_cat ON products(category_id);
CREATE INDEX IF NOT EXISTS idx_products_brand ON products(brand);
CREATE INDEX IF NOT EXISTS idx_products_featured ON products(featured);
CREATE INDEX IF NOT EXISTS idx_products_active ON products(active);
CREATE INDEX IF NOT EXISTS idx_products_created ON products(created_at);

CREATE TABLE IF NOT EXISTS articles (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  slug TEXT NOT NULL UNIQUE,
  title_fa TEXT NOT NULL,
  title_en TEXT NOT NULL,
  excerpt_fa TEXT DEFAULT '',
  excerpt_en TEXT DEFAULT '',
  body_fa TEXT DEFAULT '',
  body_en TEXT DEFAULT '',
  cover TEXT DEFAULT 'automation',
  tag_fa TEXT DEFAULT '',
  tag_en TEXT DEFAULT '',
  published INTEGER DEFAULT 1,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS orders (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  code TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  company TEXT DEFAULT '',
  phone TEXT NOT NULL,
  email TEXT DEFAULT '',
  city TEXT DEFAULT '',
  address TEXT DEFAULT '',
  note TEXT DEFAULT '',
  items TEXT DEFAULT '[]',
  total INTEGER DEFAULT 0,
  status TEXT DEFAULT 'new',
  kind TEXT DEFAULT 'order',
  locale TEXT DEFAULT 'fa',
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS messages (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  company TEXT DEFAULT '',
  phone TEXT DEFAULT '',
  email TEXT DEFAULT '',
  subject TEXT DEFAULT '',
  body TEXT DEFAULT '',
  kind TEXT DEFAULT 'contact',
  handled INTEGER DEFAULT 0,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS admins (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  password_hash TEXT NOT NULL,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS settings (
  key TEXT PRIMARY KEY,
  value TEXT DEFAULT ''
);
`;

const DEFAULT_SETTINGS: Record<string, string> = {
  site_name_fa: "آرمان صنعت",
  site_name_en: "Arman Sanat",
  phone: "+98 912 014 3697",
  mobile: "+98 912 014 3697",
  email: "khaleq.sa@gmail.com",
  telegram: "@Khaleq_salehi",
  contact_name: "khaleq salehi",
  address_fa: "تهران، خیابان امیرکبیر، پلاک ۱۲۰، طبقه سوم، واحد ۹",
  address_en: "No. 120, Amir Kabir St., Tehran, Iran",
  warehouse_fa: "انبار مرکزی: تهران، جاده قدیم کرج، شهرک صنعتی گلگون، سالن B2",
  warehouse_en: "Central warehouse: Golgun Industrial Park, Hall B2, Tehran",
  hours_fa: "شنبه تا چهارشنبه ۸:۳۰ تا ۱۷:۳۰ — پنجشنبه ۸:۳۰ تا ۱۳:۰۰",
  hours_en: "Sat–Wed 08:30–17:30 — Thu 08:30–13:00",
  instagram: "armansanat",
};

declare global {
  // eslint-disable-next-line no-var
  var __armanDb: DatabaseSync | undefined;
}

function databaseFile() {
  return process.env.DB_PATH || path.join(process.cwd(), "data", "store.db");
}

function openDatabase(): DatabaseSync {
  const file = databaseFile();
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const database = new DatabaseSync(file);
  database.exec("PRAGMA journal_mode = WAL;");
  database.exec("PRAGMA foreign_keys = ON;");
  database.exec(SCHEMA);

  for (const [key, value] of Object.entries(DEFAULT_SETTINGS)) {
    database.prepare("INSERT OR IGNORE INTO settings (key, value) VALUES (?, ?)").run(key, value);
  }

  const adminCount = database.prepare("SELECT COUNT(*) AS c FROM admins").get() as { c: number };
  if (!adminCount.c) {
    database
      .prepare("INSERT INTO admins (email, name, password_hash) VALUES (?, ?, ?)")
      .run(
        (process.env.ADMIN_EMAIL || "admin@armansanat.ir").toLowerCase(),
        "مدیر سایت",
        hashPassword(process.env.ADMIN_PASSWORD || "Admin@1404"),
      );
  }

  seedDatabase(database);
  return database;
}

export function getDb(): DatabaseSync {
  if (!globalThis.__armanDb) {
    globalThis.__armanDb = openDatabase();
  }
  return globalThis.__armanDb;
}

type Param = string | number | null | bigint | Uint8Array;

export function all<T>(sql: string, params: Param[] = []): T[] {
  return getDb()
    .prepare(sql)
    .all(...params)
    .map((row) => ({ ...(row as Record<string, unknown>) })) as T[];
}

export function get<T>(sql: string, params: Param[] = []): T | undefined {
  const row = getDb().prepare(sql).get(...params);
  return row ? ({ ...(row as Record<string, unknown>) } as T) : undefined;
}

export function run(sql: string, params: Param[] = []) {
  return getDb().prepare(sql).run(...params);
}

export function resetDemoData() {
  const file = databaseFile();
  getDb().close();
  globalThis.__armanDb = undefined;
  for (const suffix of ["", "-wal", "-shm"]) {
    try {
      fs.rmSync(`${file}${suffix}`);
    } catch {
      /* ignore */
    }
  }
  getDb();
}
