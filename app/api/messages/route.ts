import { NextResponse } from "next/server";
import { run } from "@/lib/db";

type Incoming = {
  name?: string;
  company?: string;
  phone?: string;
  email?: string;
  subject?: string;
  body?: string;
  kind?: string;
};

export async function POST(request: Request) {
  let payload: Incoming;
  try {
    payload = (await request.json()) as Incoming;
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }

  const name = (payload.name || "").trim().slice(0, 120);
  const text = (payload.body || "").trim().slice(0, 4000);
  if (!name || (!text && !payload.phone)) {
    return NextResponse.json({ error: "missing_fields" }, { status: 400 });
  }

  run(
    `INSERT INTO messages (name, company, phone, email, subject, body, kind, handled)
     VALUES (?, ?, ?, ?, ?, ?, ?, 0)`,
    [
      name,
      (payload.company || "").trim().slice(0, 160),
      (payload.phone || "").trim().slice(0, 40),
      (payload.email || "").trim().slice(0, 160),
      (payload.subject || "").trim().slice(0, 200),
      text,
      payload.kind === "quote" ? "quote" : "contact",
    ],
  );

  return NextResponse.json({ ok: true });
}
