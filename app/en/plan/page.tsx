"use client";
import { useEffect, useState } from "react";

const intentions = ["Lower the noise", "Slow down", "Reconnect with myself", "Sleep and rest", "Start meditating"];
const moments = ["My mind will not stop", "I feel a lot", "I distract myself from me", "I do not let myself feel", "I am in a change"];
const areas = ["Mental clarity", "Emotional stability", "Connection with your body", "Relationship with yourself"];
const levels = ["Low", "Medium", "High"];
const tried = ["Meditation apps", "Loose videos", "Journaling", "Yoga or exercise", "Nothing yet"];
const didntWork = ["I did not sustain it", "It bored me or felt foreign", "I lacked accompaniment", "I stopped when I felt better", "Nothing, I start today"];
const spaces = ["5–15 min","15–30 min","30–60 min"];
const whens = ["In the morning", "In the afternoon", "Before sleep"];
const LOW = "Low";

type Tool = {id:string;text:string;why:string};
const tools: Tool[] = [
  {id:"nadi",text:"Gentle Nadi Shodhana breathing for 2 min + sit in silence and notice",why:"to lower the noise and give your mind a soft anchor"},
  {id:"silencio",text:"Sit in silence, no technique and no intention to meditate, and notice",why:"to observe without judgment, without having to achieve anything"},
  {id:"dibujo",text:"Free drawing on a blank page, no music, observing your thoughts",why:"to return to your body and your hands when your mind drifts"},
  {id:"journal1",text:"Honest journaling: in what moments do I distract myself from me?",why:"to look honestly at where you lose yourself"},
  {id:"journal2",text:"Journaling: how do I talk to myself when no one is listening?",why:"to soften your relationship with yourself"},
  {id:"escaneo",text:"Slow body scan looking for the tension you normally ignore: what am I holding here?",why:"to reconnect with your body and hear what it holds"},
  {id:"luna",text:"Watch the moon, a tree, or a candle with natural breathing",why:"to find the present moment outside your head"},
  {id:"escribir",text:"Write what you cannot say, no order, no filter, and breathe",why:"to give what you feel an outlet without having to explain it"},
  {id:"carta",text:"Write a short letter to your inner child, thanking her for bringing you here",why:"to reconnect with yourself with tenderness"},
  {id:"bailar",text:"Dance to one song without steps, however your body feels, + silence",why:"to release through your body what your mind will not release"},
  {id:"corazon",text:"Hand on your heart, four-count breathing, feel",why:"to steady yourself when you feel a lot"},
  {id:"guiada",text:"A guided meditation by Leyla + write how you feel",why:"to close the week accompanied by a voice"}
];

function buildPlan(intention:string,moment:string,scores:Record<string,string>,triedSel:string,didnt:string,space:string) {
  const score: Record<string,number> = {};
  const add=(id:string,n:number)=>{score[id]=(score[id]||0)+n;};
  // Intención (índice)
  const ii=intentions.indexOf(intention);
  if(ii===0){add("nadi",3);add("silencio",3);add("luna",2);}
  if(ii===1){add("corazon",3);add("escaneo",2);add("luna",2);add("silencio",2);}
  if(ii===2){add("carta",3);add("journal2",3);add("corazon",2);add("escaneo",2);}
  if(ii===3){add("escaneo",3);add("luna",3);add("nadi",2);add("corazon",2);}
  if(ii===4){add("nadi",3);add("silencio",2);add("guiada",2);add("dibujo",1);}
  // Momento actual
  const mi=moments.indexOf(moment);
  if(mi===0){add("nadi",3);add("silencio",3);add("luna",2);}
  if(mi===1){add("corazon",3);add("escribir",3);add("bailar",2);}
  if(mi===2){add("journal1",4);add("dibujo",2);add("luna",2);}
  if(mi===3){add("escribir",4);add("carta",2);add("corazon",2);}
  if(mi===4){add("journal2",3);add("carta",2);add("silencio",2);}
  // Autoevaluación: lo bajo pide herramienta
  if(scores[areas[0]]===LOW){add("nadi",3);add("silencio",3);add("luna",2);}
  if(scores[areas[1]]===LOW){add("journal1",2);add("journal2",2);add("carta",3);add("corazon",3);add("escribir",2);}
  if(scores[areas[2]]===LOW){add("escaneo",4);add("dibujo",3);add("bailar",3);}
  if(scores[areas[3]]===LOW){add("journal2",4);add("carta",3);add("corazon",2);}
  // Lo intentado / lo que no funcionó: variar, no repetir lo ajeno
  const ti=tried.indexOf(triedSel);
  if(ti===0){add("dibujo",2);add("bailar",2);add("luna",2);} // apps -> cuerpo y papel
  if(ti===2){add("escaneo",2);add("bailar",2);} // journaling -> cuerpo
  if(ti===3){add("silencio",2);add("journal1",2);} // yoga -> quietud y palabra
  const di=didntWork.indexOf(didnt);
  if(di===0){add("nadi",2);add("luna",2);} // no sostuvo -> anclas cortas y bellas
  if(di===1){add("bailar",3);add("dibujo",3);} // aburrió -> juego
  if(di===2){add("guiada",3);add("corazon",1);} // faltó acompañamiento -> voz
  const ranked=[...tools].sort((a,b)=>(score[b.id]||0)-(score[a.id]||0));
  const picked:Tool[]=[];
  const push=(t?:Tool)=>{if(t&&!picked.find(p=>p.id===t.id))picked.push(t);};
  push(tools.find(t=>t.id==="nadi")); // día 1 ancla
  for(const t of ranked){ if(picked.length>=6)break; if(t.id!=="guiada")push(t); }
  push(tools.find(t=>t.id==="guiada")); // cierre acompañado
  const mins = space==="5–15 min" ? [10,10,10,12,10,12,15] : space==="15–30 min" ? [12,15,12,15,12,15,15] : [15,15,15,15,15,15,15];
  return picked.slice(0,7).map((t,i)=>({...t,mins:mins[i]}));
}

function Opts({items,value,set}:{items:string[];value:string;set:(v:string)=>void}) {
  return <div className="plan-opts">{items.map(k=><button key={k} type="button" className={value===k?"on":""} onClick={()=>set(k)}>{k}</button>)}</div>;
}

export default function PlanEn() {
  const [intention,setIntention]=useState(""); const [moment,setMoment]=useState("");
  const [scores,setScores]=useState<Record<string,string>>({});
  const [triedSel,setTriedSel]=useState(""); const [didnt,setDidnt]=useState("");
  const [space,setSpace]=useState(""); const [when,setWhen]=useState("");
  const [done,setDone]=useState<number[]>([]);
  const [email,setEmail]=useState(""); const [sendState,setSendState]=useState(""); const [sending,setSending]=useState(false);
  useEffect(()=>{ const e=new URLSearchParams(window.location.search).get("email"); if(e)setEmail(e); },[]);
  const ready = intention && moment && areas.every(a=>scores[a]) && triedSel && didnt && space && when;
  const plan = ready ? buildPlan(intention,moment,scores,triedSel,didnt,space) : [];
  const lows = areas.filter(a=>scores[a]===LOW);
  const planText = plan.map((t,i)=>`Day ${i+1} (${t.mins} min): ${t.text}`).join("\n");
  return <main className="casa-page">
    <a className="casa-back" href="/en">← leyladelap.com</a>{" "}
    <span className="lang-toggle"><a href="/plan">ES</a> | <strong>EN</strong></span>
    <p className="section-kicker">FREE · FOR BEGINNERS</p>
    <h1>Your 7-day meditation plan</h1>
    <p className="casa-intro">This is a first space for you. To pause… and look honestly at where you are today. What is true for you in this moment is the right answer.</p>
    <p>Practices of 10 to 15 minutes a day, with Casa Interior tools. Your plan is built from your answers, it is not generic.</p>
    <h2>What is your intention?</h2><Opts items={intentions} value={intention} set={setIntention}/>
    <h2>What moment are you living?</h2><Opts items={moments} value={moment} set={setMoment}/>
    <h2>Observe yourself without judgment</h2><p>Today, how does each one feel?</p>
    {areas.map(a=><div key={a}><p><strong>{a}</strong></p><Opts items={levels} value={scores[a]||""} set={v=>setScores({...scores,[a]:v})}/></div>)}
    <h2>What have you tried before?</h2><Opts items={tried} value={triedSel} set={setTriedSel}/>
    <h2>And what has not worked for you?</h2><Opts items={didntWork} value={didnt} set={setDidnt}/>
    <h2>How much conscious space do you want to give yourself each day?</h2><Opts items={spaces} value={space} set={setSpace}/>
    <p>Your free plan begins with 10–15 minutes. If you want more space, in Casa Interior we design it around you.</p>
    <h2>When can you?</h2><Opts items={whens} value={when} set={setWhen}/>
    {ready && <section>
      <h2>Your plan · {intention.toLowerCase()} · {when.toLowerCase()}</h2>
      <p><strong>Why this plan is for you:</strong> {intention} · {moment}{lows.length?` · ${lows.join(", ")}`:''} · {didnt}.</p>
      {plan.map((t,i)=><label key={t.id} className="plan-day"><input type="checkbox" checked={done.includes(i)} onChange={()=>setDone(done.includes(i)?done.filter(x=>x!==i):[...done,i])}/> <strong>Day {i+1} · {t.mins} min.</strong> {t.text} <em>— {t.why}.</em></label>)}
      <p>Mark each day in your tracker: what you practiced and how you felt. Nothing is right and nothing is wrong, only what you feel in this moment.</p>
      <p className="casa-doodle">take a screenshot of your plan ♡</p>
      <p><button type="button" className="casa-cta" onClick={()=>{ const c=document.createElement("canvas"); c.width=1080; const x=c.getContext("2d"); if(!x)return; const lines:string[]=[]; const wrap=(t:string)=>{ const words=t.split(" "); let line=""; for(const w of words){ if((line+" "+w).length>52){lines.push(line);line=w;} else line=line?line+" "+w:w; } if(line)lines.push(line); }; plan.forEach((t,i)=>{ wrap(`Day ${i+1} · ${t.mins} min. ${t.text}`); lines.push(""); }); c.height=340+lines.length*44; x.fillStyle="#fbf6f0"; x.fillRect(0,0,c.width,c.height); x.strokeStyle="#e6d5c3"; x.strokeRect(36,36,c.width-72,c.height-72); x.fillStyle="#b76e79"; x.font="italic 54px Georgia"; x.fillText("Your 7-day meditation plan ♡",80,130); x.fillStyle="#5e4636"; x.font="34px Georgia"; lines.forEach((l,i)=>x.fillText(l,80,220+i*44)); x.fillStyle="#b76e79"; x.font="italic 38px Georgia"; x.fillText("inhabit yourself, choose yourself, build.",80,c.height-90); const a=document.createElement("a"); a.download="mi-plan-7-dias.png"; a.href=c.toDataURL("image/png"); a.click(); }}>download my plan as an image ↓</button></p>
      <h3>Leave me your email</h3>
      <form className="plan-email" onSubmit={async e=>{e.preventDefault(); if(sending)return; setSending(true); setSendState(""); try{localStorage.setItem("leyla-plan-email",email);}catch{} try{ const res=await fetch("/api/subscribe",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email,lang:"en",source:"plan-gratis",summary:`${intention} · ${moment}${lows.length?` · ${lows.join(", ")}`:''} · ${didnt}`})}); const data=await res.json().catch(()=>({})); setSendState(data.message||""); }catch{ setSendState(""); } setSending(false); }}>
        <input type="email" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="your email" aria-label="your email" />
        <button type="submit" disabled={sending}>{sending?"saving…":"save my email"}</button>
      </form>
      {sendState && <p role="status">{sendState}</p>}
      <p>Want your personalized plan, with weekly accompaniment and WhatsApp follow-up?</p>
      <a className="casa-cta" href="/en/casa-interior">discover Casa Interior →</a>
    </section>}
  </main>;
}
