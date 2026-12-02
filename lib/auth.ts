import "server-only";
import crypto from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { get, run } from "@/lib/db";

const COOKIE = "arman_session";
const MAX_AGE = 60 * 60 * 12;

export type AdminSession = { uid: number; email: string; name: string; exp: number };

function secret() {
  return process.env.SESSION_SECRET || "dev-only-secret-change-before-production";
}

export function hashPassword(password: string) {
  const salt = crypto.randomBytes(16).toString("hex");
  const key = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${key}`;
}

export function verifyPassword(password: string, stored: string) {
  const [salt, key] = stored.split(":");
  if (!salt || !key) return false;
  const derived = crypto.scryptSync(password, salt, 64);
  const expected = Buffer.from(key, "hex");
  if (derived.length !== expected.length) return false;
  return crypto.timingSafeEqual(derived, expected);
}

function sign(payload: string) {
  return crypto.createHmac("sha256", secret()).update(payload).digest("base64url");
}

export function createToken(session: Omit<AdminSession, "exp">) {
  const full: AdminSession = {
    ...session,
    exp: Math.floor(Date.now() / 1000) + MAX_AGE,
  };
  const payload = Buffer.from(JSON.stringify(full)).toString("base64url");
  return `${payload}.${sign(payload)}`;
}

export function readToken(token: string | undefined): AdminSession | null {
  if (!token) return null;
  const [payload, signature] = token.split(".");
  if (!payload || !signature) return null;
  const expected = sign(payload);
  const a = Buffer.from(signature);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  try {
    const session = JSON.parse(Buffer.from(payload, "base64url").toString()) as AdminSession;
    if (session.exp * 1000 < Date.now()) return null;
    return session;
  } catch {
    return null;
  }
}

export async function getAdmin(): Promise<AdminSession | null> {
  const store = await cookies();
  return readToken(store.get(COOKIE)?.value);
}

export async function requireAdmin(): Promise<AdminSession> {
  const admin = await getAdmin();
  if (!admin) redirect("/fa/admin/login");
  return admin;
}

export async function startSession(email: string, password: string) {
  const row = get<{ id: number; email: string; name: string; password_hash: string }>(
    "SELECT id, email, name, password_hash FROM admins WHERE email = ?",
    [email.trim().toLowerCase()],
  );
  if (!row || !verifyPassword(password, row.password_hash)) return false;
  const token = createToken({ uid: row.id, email: row.email, name: row.name });
  const store = await cookies();
  store.set(COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: MAX_AGE,
  });
  return true;
}

export async function endSession() {
  const store = await cookies();
  store.set(COOKIE, "", { httpOnly: true, path: "/", maxAge: 0 });
}

export async function changePassword(uid: number, current: string, next: string) {
  const row = get<{ password_hash: string }>("SELECT password_hash FROM admins WHERE id = ?", [uid]);
  if (!row || !verifyPassword(current, row.password_hash)) return false;
  run("UPDATE admins SET password_hash = ? WHERE id = ?", [hashPassword(next), uid]);
  return true;
}
