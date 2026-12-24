import { NextResponse } from "next/server";
import { emailOk, rateLimited, clientKey, clean } from "../_resend";

// Supabase existente de Leyla (llave publishable, ya pública en el repo).
// Variables de entorno tienen prioridad si se configuran en Vercel.
const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://uftpwopqxrhqsrpcguex.supabase.co";
const SUPABASE_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "sb_publishable_-9tR57jqc0K4dexcv4mJ2A_Zlxu8kxb";

async function insert(table: string, row: Record<string, unknown>) {
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}`, {
      method: "POST",
      headers: {
        apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}`,
        "Content-Type": "application/json", Prefer: "return=minimal",
      },
      body: JSON.stringify(row),
      signal: AbortSignal.timeout(8000),
    });
    return res.status;
  } catch { return 0; }
}

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try { body = await req.json(); } catch {
    return NextResponse.json({ ok: false, status: "error", message: "Solicitud inválida." }, { status: 400 });
  }
  const email = clean(body.email, 254).toLowerCase();
  const lang = body.lang === "en" ? "en" : "es";
  const es = lang === "es";
  const source = ["plan-gratis", "suscripcion-correos"].includes(String(body.source)) ? String(body.source) : "suscripcion-correos";
  const summary = clean(body.summary, 600);
  if (!emailOk(email)) return NextResponse.json({ ok: false, status: "error", message: es ? "Ese correo no se ve válido." : "That email does not look valid." }, { status: 400 });
  if (rateLimited(clientKey(req, email))) return NextResponse.json({ ok: false, status: "error", message: es ? "Demasiados intentos. Espera unos minutos." : "Too many tries. Wait a few minutes." }, { status: 429 });

  // Tabla ideal: email_signups (email, source, locale, summary).
  let status = await insert("email_signups", { email, source, locale: lang, summary: summary || null });
  if (status === 404 || status === 400) {
    // Respaldo: tabla existente waitlist_signups (email, source, locale).
    status = await insert("waitlist_signups", { email, source, locale: lang });
  }
  if (status >= 200 && status < 300 || status === 409) {
    return NextResponse.json({ ok: true, status: "saved", message: es ? "Listo ♡ Tu correo quedó guardado." : "Done ♡ Your email is saved." });
  }
  // Honesto: no se guardó (base pausada o tabla por crear).
  return NextResponse.json({ ok: false, status: "pending_database", message: es
    ? "Ahorita no pude guardar tu correo. Tu plan está aquí mismo; tómale screenshot ♡"
    : "I could not save your email right now. Your plan is right here; take a screenshot ♡" }, { status: 503 });
}
