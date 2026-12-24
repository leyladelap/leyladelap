"use client";
import { useState } from "react";

export default function SubscribeForm({ lang = "es" }: { lang?: "es" | "en" }) {
  const es = lang === "es";
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [message, setMessage] = useState("");
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (state === "sending") return;
    setState("sending"); setMessage("");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, lang, source: "suscripcion-correos" }),
      });
      const data = await res.json().catch(() => ({}));
      setMessage(data.message || (es ? "Algo no salió. Inténtalo de nuevo." : "Something went wrong. Try again."));
      setState(data.ok ? "done" : "idle");
    } catch {
      setMessage(es ? "Algo no salió. Inténtalo de nuevo." : "Something went wrong. Try again.");
      setState("idle");
    }
  }
  return (
    <>
      <form onSubmit={submit}>
        <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
          placeholder={es ? "tu correo" : "your email"} aria-label={es ? "Tu correo" : "Your email"} />
        <button type="submit" disabled={state === "sending"}>
          {state === "sending" ? (es ? "guardando…" : "saving…") : (es ? "suscribirme" : "subscribe")}
        </button>
      </form>
      {message && <p role="status">{message}</p>}
    </>
  );
}
