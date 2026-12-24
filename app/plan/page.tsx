"use client";
import { useState } from "react";
const focus: Record<string, string[]> = {
  "Mi mente no para": ["Respiración 4-4-6, 10 min","Escaneo corporal acostada, 12 min","Meditar contando respiraciones, 10 min","Breathwork suave + journal, 15 min","Caminata consciente sin celular, 12 min","Respiración alterna, 10 min","Meditación guiada de Leyla en Spotify, 15 min"],
  "Siento mucho": ["Mano en el corazón, respirar, 10 min","Escribir sin parar y luego meditar, 15 min","Respiración 4-4-6, 10 min","Estiramientos suaves + respiración, 12 min","Meditar con un sonido, 10 min","Journal: ¿qué necesito hoy?, 15 min","Meditación guiada de Leyla, 15 min"],
  "Quiero dormir mejor": ["Respiración lenta antes de dormir, 10 min","Escaneo corporal en la cama, 15 min","Sin pantallas + respiración, 10 min","Yoga nidra cortito, 15 min","Respiración 4-7-8, 10 min","Escribir lo que quedó pendiente, 12 min","Meditación guiada de Leyla, 15 min"],
  "Quiero empezar": ["Sentarte y respirar, 10 min","Meditar con música suave, 10 min","Respiración consciente, 12 min","Caminata consciente, 10 min","Escaneo corporal, 12 min","Journal después de meditar, 15 min","Meditación guiada de Leyla, 15 min"],
};
export default function Plan() {
  const [sel, setSel] = useState(""); const [time, setTime] = useState(""); const [done, setDone] = useState<number[]>([]);
  return <main className="casa-page">
    <a className="casa-back" href="/">← leyladelap.com</a>{" "}
    <span className="lang-toggle"><strong>ES</strong> | <a href="/en/plan">EN</a></span>
    <p className="section-kicker">GRATIS · PARA PRINCIPIANTES</p>
    <h1>Tu plan meditativo de 7 días</h1>
    <p className="casa-intro">Prácticas de 10 a 15 minutos al día. Responde y te armo tu plan para empezar, a tu ritmo.</p>
    <h2>¿Cómo estás hoy?</h2>
    <div className="plan-opts">{Object.keys(focus).map(k => <button key={k} className={sel===k?"on":""} onClick={()=>setSel(k)}>{k}</button>)}</div>
    <h2>¿Cuándo puedes?</h2>
    <div className="plan-opts">{["En la mañana","En la tarde","Antes de dormir"].map(k => <button key={k} className={time===k?"on":""} onClick={()=>setTime(k)}>{k}</button>)}</div>
    {sel && time && <section><h2>Tu plan · {time.toLowerCase()}</h2>
      {focus[sel].map((d,i)=><label key={d} className="plan-day"><input type="checkbox" checked={done.includes(i)} onChange={()=>setDone(done.includes(i)?done.filter(x=>x!==i):[...done,i])}/> <strong>Día {i+1}.</strong> {d}</label>)}
      <p>Marca cada día en tu tracker. Si un día no sale, no pasa nada: sigues al siguiente.</p>
      <p>¿Quieres hacerlo acompañada, con tu plan personalizado, acompañamiento semanal y seguimiento por WhatsApp?</p>
      <a className="casa-cta" href="/casa-interior">conoce Casa Interior →</a>
    </section>}
  </main>;
}
