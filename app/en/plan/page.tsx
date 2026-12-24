"use client";
import { useState } from "react";
const focus: Record<string, string[]> = {
  "My mind will not stop": ["4-4-6 breathing, 10 min","Body scan lying down, 12 min","Meditate counting your breaths, 10 min","Gentle breathwork + journal, 15 min","Mindful walk without your phone, 12 min","Alternate-nostril breathing, 10 min","A guided meditation by Leyla on Spotify, 15 min"],
  "I feel a lot": ["Hand on your heart, breathe, 10 min","Write without stopping, then meditate, 15 min","4-4-6 breathing, 10 min","Gentle stretches + breathing, 12 min","Meditate with a sound, 10 min","Journal: what do I need today?, 15 min","A guided meditation by Leyla, 15 min"],
  "I want to sleep better": ["Slow breathing before sleep, 10 min","Body scan in bed, 15 min","No screens + breathing, 10 min","Short yoga nidra, 15 min","4-7-8 breathing, 10 min","Write down what is still pending, 12 min","A guided meditation by Leyla, 15 min"],
  "I want to begin": ["Sit down and breathe, 10 min","Meditate with soft music, 10 min","Conscious breathing, 12 min","Mindful walk, 10 min","Body scan, 12 min","Journal after meditating, 15 min","A guided meditation by Leyla, 15 min"],
};
export default function PlanEn() {
  const [sel, setSel] = useState(""); const [time, setTime] = useState(""); const [done, setDone] = useState<number[]>([]);
  return <main className="casa-page">
    <a className="casa-back" href="/en">← leyladelap.com</a>{" "}
    <span className="lang-toggle"><a href="/plan">ES</a> | <strong>EN</strong></span>
    <p className="section-kicker">FREE · FOR BEGINNERS</p>
    <h1>Your 7-day meditation plan</h1>
    <p className="casa-intro">Practices of 10 to 15 minutes a day. Answer, and I will build your plan to begin, at your own pace.</p>
    <h2>How are you today?</h2>
    <div className="plan-opts">{Object.keys(focus).map(k => <button key={k} className={sel===k?"on":""} onClick={()=>setSel(k)}>{k}</button>)}</div>
    <h2>When can you?</h2>
    <div className="plan-opts">{["In the morning","In the afternoon","Before sleep"].map(k => <button key={k} className={time===k?"on":""} onClick={()=>setTime(k)}>{k}</button>)}</div>
    {sel && time && <section><h2>Your plan · {time.toLowerCase()}</h2>
      {focus[sel].map((d,i)=><label key={d} className="plan-day"><input type="checkbox" checked={done.includes(i)} onChange={()=>setDone(done.includes(i)?done.filter(x=>x!==i):[...done,i])}/> <strong>Day {i+1}.</strong> {d}</label>)}
      <p>Mark each day in your tracker. If one day does not happen, nothing is wrong: you continue with the next.</p>
      <p>Want to do it accompanied, with your personalized plan, weekly accompaniment, and WhatsApp follow-up?</p>
      <a className="casa-cta" href="/en/casa-interior">discover Casa Interior →</a>
    </section>}
  </main>;
}
