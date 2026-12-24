import { NextResponse } from "next/server";
import { emailOk, rateLimited, clientKey, esc, clean } from "../_resend";

type Day = { text: string; why: string; mins: number };

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try { body = await req.json(); } catch {
    return NextResponse.json({ ok: false, status: "error", message: "Solicitud inválida." }, { status: 400 });
  }
  const email = clean(body.email, 254);
  const lang = body.lang === "en" ? "en" : "es";
  const summary = clean(body.summary, 600);
  const rawDays = Array.isArray(body.days) ? body.days.slice(0, 7) : [];
  const days: Day[] = rawDays.map((d) => {
    const o = (d || {}) as Record<string, unknown>;
    return { text: clean(o.text, 400), why: clean(o.why, 300), mins: Math.min(60, Math.max(1, Number(o.mins) || 10)) };
  }).filter((d) => d.text);

  if (!emailOk(email)) return NextResponse.json({ ok: false, status: "error", message: lang === "en" ? "That email does not look valid." : "Ese correo no se ve válido." }, { status: 400 });
  if (!days.length) return NextResponse.json({ ok: false, status: "error", message: lang === "en" ? "Your plan is empty." : "Tu plan viene vacío." }, { status: 400 });
  if (rateLimited(clientKey(req, email))) return NextResponse.json({ ok: false, status: "error", message: lang === "en" ? "Too many tries. Wait a few minutes." : "Demasiados intentos. Espera unos minutos." }, { status: 429 });

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    // Honesto: sin llave no se envía nada.
    return NextResponse.json({ ok: false, status: "pending_connection", message: lang === "en"
      ? "Email sending is still being connected. Your plan is right here on screen for now."
      : "El envío por correo todavía se está conectando. Tu plan está aquí mismo, en pantalla, por ahora." }, { status: 503 });
  }

  const es = lang === "es";
  const dayWord = es ? "Día" : "Day";
  const textLines = days.map((d, i) => `${dayWord} ${i + 1} · ${d.mins} min. ${d.text}${d.why ? ` — ${d.why}.` : ""}`).join("\n");
  const text = `${es ? "Hola ♡\n\nEste es tu plan meditativo de 7 días, armado según tus respuestas." : "Hello ♡\n\nThis is your 7-day meditation plan, built from your answers."}${summary ? `\n\n${es ? "Por qué este plan es para ti" : "Why this plan is for you"}: ${summary}` : ""}\n\n${textLines}\n\n${es ? "Marca cada día: qué practicaste y cómo te sentiste. Nada está bien y nada está mal, solo lo que sientes en este momento.\n\n¿Quieres tu plan personalizado, con acompañamiento semanal y seguimiento por WhatsApp? Conoce Casa Interior: https://leyladelap.com/casa-interior\n\nhabitarte, elegirte, construir.\nLeyla de la Peña · universe@leyladelap.com" : "Mark each day: what you practiced and how you felt. Nothing is right and nothing is wrong, only what you feel in this moment.\n\nWant your personalized plan, with weekly accompaniment and WhatsApp follow-up? Discover Casa Interior: https://leyladelap.com/en/casa-interior\n\ninhabit yourself, choose yourself, build.\nLeyla de la Peña · universe@leyladelap.com"}`;

  const daysHtml = days.map((d, i) =>
    `<div style="border:1px solid #e6d5c3;background:#fffaf4;padding:14px 16px;margin:0 0 10px">
       <p style="margin:0;font-size:15px;color:#5e4636"><strong>${dayWord} ${i + 1} · ${d.mins} min.</strong> ${esc(d.text)}${d.why ? ` <em style="color:#8a6d5c">— ${esc(d.why)}.</em>` : ""}</p>
     </div>`).join("");
  const html = `<div style="background:#fbf6f0;padding:32px 16px;font-family:Georgia,'Times New Roman',serif">
  <div style="max-width:560px;margin:0 auto;background:#fdf9f3;border:1px solid #e6d5c3;padding:36px 32px">
    <p style="margin:0 0 6px;letter-spacing:3px;font-size:11px;color:#b76e79;font-family:Arial,sans-serif">${es ? "TU PLAN GRATIS" : "YOUR FREE PLAN"}</p>
    <h1 style="margin:0 0 14px;font-size:28px;font-weight:normal;font-style:italic;color:#5e4636">${es ? "Tu plan meditativo de 7 días ♡" : "Your 7-day meditation plan ♡"}</h1>
    <p style="margin:0 0 18px;font-size:16px;line-height:1.6;color:#5e4636">${es ? "Hola ♡ Este plan se armó según tus respuestas, no es genérico. Prácticas cortas, con herramientas de Casa Interior, para bajar el ruido y bajar el ritmo." : "Hello ♡ This plan was built from your answers, it is not generic. Short practices, with Casa Interior tools, to turn down the noise and slow the pace."}</p>
    ${summary ? `<p style="margin:0 0 20px;font-size:15px;line-height:1.6;color:#5e4636"><strong>${es ? "Por qué este plan es para ti:" : "Why this plan is for you:"}</strong> ${esc(summary)}</p>` : ""}
    ${daysHtml}
    <p style="margin:20px 0;font-size:15px;line-height:1.6;color:#5e4636">${es ? "Marca cada día: qué practicaste y cómo te sentiste. Nada está bien y nada está mal, solo lo que sientes en este momento." : "Mark each day: what you practiced and how you felt. Nothing is right and nothing is wrong, only what you feel in this moment."}</p>
    <p style="margin:0 0 26px"><a href="https://leyladelap.com${es ? "/casa-interior" : "/en/casa-interior"}" style="display:inline-block;border:1px solid #b76e79;color:#b76e79;text-decoration:none;padding:12px 22px;font-size:14px;letter-spacing:2px;font-family:Arial,sans-serif">${es ? "CONOCE CASA INTERIOR →" : "DISCOVER CASA INTERIOR →"}</a></p>
    <p style="margin:0;font-size:16px;font-style:italic;color:#b76e79">${es ? "habitarte, elegirte, construir." : "inhabit yourself, choose yourself, build."}</p>
    <p style="margin:6px 0 0;font-size:14px;color:#8a6d5c">Leyla de la Peña · universe@leyladelap.com</p>
  </div>
</div>`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: "Leyla de la Peña <universe@leyladelap.com>",
      to: [email],
      reply_to: "universe@leyladelap.com",
      subject: es ? "Tu plan meditativo de 7 días ♡" : "Your 7-day meditation plan ♡",
      text, html,
    }),
  }).catch(() => null);

  if (!res || !res.ok) {
    return NextResponse.json({ ok: false, status: "error", message: es ? "No se pudo enviar ahorita. Tu plan sigue aquí en pantalla; inténtalo de nuevo en un rato." : "It could not be sent right now. Your plan is still here on screen; try again in a bit." }, { status: 502 });
  }
  return NextResponse.json({ ok: true, status: "sent", message: es ? `Listo ♡ Tu plan va en camino a ${email}.` : `Done ♡ Your plan is on its way to ${email}.` });
}
