"use client";
import { useState } from "react";

const catalog = [
  { keys: ["ansiedad","ansioso","ansiosa","anxiety","anxious","panico","panic"], title: "Meditación Guiada: Para cuando te sientes ansioso", href: "https://open.spotify.com/episode/4cOXcjIkfxQiClaLbjpJf1", whyEs: "para bajar la ansiedad y respirar con calma", whyEn: "to ease anxiety and breathe calmly" },
  { keys: ["estres","estrés","trabajo","laboral","stress","work","burnout","agotad","cansad","tired"], title: "Meditación para soltar el estrés y volver a ti (10 min)", href: "https://open.spotify.com/episode/4KduPUdE1SOLxaP5oy1jPd", whyEs: "para soltar el estrés y volver a ti", whyEn: "to release stress and come back to yourself" },
  { keys: ["duelo","perdi","perdí","murio","murió","mama","mamá","grief","loss","died","triste","sad","llorar"], title: "lo que aprendí después de perder a mi mamá — cuatro años después", href: "https://open.spotify.com/episode/7Ml7q5xNSqn05GOgQv5e4b", whyEs: "para acompañarte en el duelo, sin prisa", whyEn: "to accompany you in grief, without rushing" },
  { keys: ["dormir","sueno","sueño","insomnio","sleep","insomnia","noche","night","descans"], title: "Dormir Profundo — Yoga Nidra Guiado (30 min)", href: "https://open.spotify.com/episode/3tWD4lIydlcEkQ0yjIoLiK", whyEs: "para dormir profundo y descansar", whyEn: "for deep sleep and rest" },
  { keys: ["frustr","control","enoj","enojo","ira","anger","frustrat","impacien"], title: "Meditación guiada todo fluye a mi favor — Soltar el control y confiar", href: "https://open.spotify.com/episode/3jjdeIfj9drKFa3AuesIwc", whyEs: "para soltar el control cuando hay frustración", whyEn: "to release control when frustration shows up" },
  { keys: ["limite","límite","limites","límites","boundar","culpa","guilt","valor","worth","voz","voice","escucharme","perdon","perdón","forgiv"], title: "Perdón y liberación — Ho’oponopono", href: "https://open.spotify.com/episode/6eBXluE8B6q8V3amPZwF4B", whyEs: "para soltar peso, culpa y volver a tu voz", whyEn: "to release weight and guilt and return to your voice" },
  { keys: ["cuerpo","body","tension","tensión","principiante","beginner","empezar","start"], title: "Meditación Guiada para Principiantes: Volver a tu Cuerpo", href: "https://open.spotify.com/episode/0iZov8VjRsZQWPI5sODkHf", whyEs: "para volver a tu cuerpo, paso a paso", whyEn: "to come back to your body, step by step" },
  { keys: ["calma","calm","mente","mind","ruido","noise","pensamiento","thought","claridad","clarity","relaj"], title: "Meditación para Calmar la Mente y Volver a tu Centro", href: "https://open.spotify.com/episode/7vfjsMjggqEDSHfhB8WlkE", whyEs: "para calmar la mente y volver a tu centro", whyEn: "to calm your mind and return to your center" },
];
const fallback = catalog[catalog.length - 1];

export default function MeditationRecommender({ lang = "es" }: { lang?: "es" | "en" }) {
  const [text, setText] = useState("");
  const [rec, setRec] = useState<typeof fallback | null>(null);
  const en = lang === "en";
  function recommend() {
    const t = text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    const found = catalog.find((c) => c.keys.some((k) => t.includes(k.normalize("NFD").replace(/[\u0300-\u036f]/g, ""))));
    setRec(found || fallback);
  }
  return (
    <div style={{ marginTop: "1rem", display: "grid", gap: ".6rem" }}>
      <label style={{ fontWeight: 600 }}>{en ? "How do you feel today?" : "¿Cómo te sientes hoy?"}
        <input value={text} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => e.key === "Enter" && recommend()}
          placeholder={en ? "e.g. anxious, work stress, can't sleep…" : "ej. ansiedad, estrés laboral, no duermo…"}
          style={{ display: "block", width: "100%", marginTop: ".4rem", padding: ".7rem .8rem", border: "1px solid #d6bfab", borderRadius: 0, background: "#fffdf9", font: "inherit" }} />
      </label>
      <button type="button" onClick={recommend} style={{ justifySelf: "start", padding: ".65rem 1rem", border: "1px solid #b76e79", borderRadius: 0, background: "transparent", color: "#9c5563", font: "inherit", cursor: "pointer" }}>
        {en ? "recommend me one →" : "recomiéndame una →"}
      </button>
      {rec ? (
        <p style={{ margin: 0 }}>
          {en ? "For you today: " : "Para ti hoy: "}
          <a href={rec.href} target="_blank" rel="noreferrer">▶ {rec.title} 🔗</a>
          <br /><span>{en ? rec.whyEn : rec.whyEs}.</span>
        </p>
      ) : null}
    </div>
  );
}
