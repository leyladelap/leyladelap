import { NextResponse } from "next/server";
// El plan ya no se manda por correo: se guarda el correo y se toma screenshot.
export async function POST() {
  return NextResponse.json({ ok: false, status: "gone", message: "El plan ya no se envía por correo." }, { status: 410 });
}
