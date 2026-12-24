import { NextResponse } from "next/server";
import { emailOk, rateLimited, clientKey, clean } from "../_resend";

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try { body = await req.json(); } catch {
    return NextResponse.json({ ok: false, status: "error", message: "Solicitud inválida." }, { status: 400 });
  }
  const email = clean(body.email, 254);
  const lang = body.lang === "en" ? "en" : "es";
  const es = lang === "es";
  if (!emailOk(email)) return NextResponse.json({ ok: false, status: "error", message: es ? "Ese correo no se ve válido." : "That email does not look valid." }, { status: 400 });
  if (rateLimited(clientKey(req, email))) return NextResponse.json({ ok: false, status: "error", message: es ? "Demasiados intentos. Espera unos minutos." : "Too many tries. Wait a few minutes." }, { status: 429 });

  const key = process.env.RESEND_API_KEY;
  const audienceId = process.env.RESEND_AUDIENCE_ID;
  if (!key || !audienceId) {
    // Honesto: sin llave/audiencia no queda guardada en ninguna lista.
    return NextResponse.json({ ok: false, status: "pending_connection", message: es
      ? "La suscripción todavía se está conectando. Escríbeme a universe@leyladelap.com y te agrego."
      : "Subscriptions are still being connected. Write to universe@leyladelap.com and I will add you." }, { status: 503 });
  }

  const res = await fetch(`https://api.resend.com/audiences/${encodeURIComponent(audienceId)}/contacts`, {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ email, unsubscribed: false }),
  }).catch(() => null);

  if (!res || !res.ok) {
    return NextResponse.json({ ok: false, status: "error", message: es ? "No se pudo guardar ahorita. Inténtalo de nuevo en un rato." : "It could not be saved right now. Try again in a bit." }, { status: 502 });
  }
  return NextResponse.json({ ok: true, status: "subscribed", message: es ? "Listo ♡ Ya estás en mis correos, sin ruido." : "Done ♡ You are on my list, without noise." });
}
