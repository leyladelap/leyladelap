"use client";
import { useEffect, useState } from "react";

const intentions = ["Bajar el ruido", "Bajar el ritmo", "Reconectar conmigo", "Dormir y descansar", "Empezar a meditar"];
const moments = ["Mi mente no para", "Siento mucho", "Me distraigo de mí", "No me permito sentir", "Estoy en un cambio"];
const areas = ["Claridad mental", "Estabilidad emocional", "Conexión con tu cuerpo", "Relación contigo misma"];
const levels = ["Baja", "Media", "Alta"];
const tried = ["Apps de meditación", "Videos sueltos", "Journaling", "Yoga o ejercicio", "Nada todavía"];
const didntWork = ["No lo sostuve", "Me aburrió o se sintió ajeno", "Me faltó acompañamiento", "Lo dejé cuando me sentí mejor", "Nada, empiezo hoy"];
const spaces = ["5–15 min","15–30 min","30–60 min"];
const whens = ["En la mañana", "En la tarde", "Antes de dormir"];
const LOW = "Baja";

type Tool = {id:string;text:string;why:string};
const tools: Tool[] = [
  {id:"nadi",text:"Respiración suave Nadi Shodhana 2 min + sentarte en silencio y notar",why:"para bajar el ruido y darle a tu mente un ancla suave"},
  {id:"silencio",text:"Sentarte en silencio, sin técnica ni intención de meditar, y notar",why:"para observar sin juicio, sin tener que lograr nada"},
  {id:"dibujo",text:"Dibujo libre en hoja en blanco, sin música, observando tus pensamientos",why:"para volver a tu cuerpo y a tus manos cuando la mente se va"},
  {id:"journal1",text:"Journaling honesto: ¿en qué momentos me distraigo de mí?",why:"para mirar con honestidad dónde te pierdes de ti"},
  {id:"journal2",text:"Journaling: ¿cómo me hablo cuando nadie me escucha?",why:"para suavizar tu relación contigo misma"},
  {id:"escaneo",text:"Escaneo corporal lento buscando la tensión que normalmente ignoras: ¿qué estoy sosteniendo aquí?",why:"para reconectar con tu cuerpo y escuchar lo que sostiene"},
  {id:"luna",text:"Observar la luna, un árbol o una vela con respiración natural",why:"para encontrar el momento presente afuera de tu cabeza"},
  {id:"escribir",text:"Escribir lo que no puedes decir, sin orden ni filtro, y respirar",why:"para darle salida a lo que sientes sin tener que explicarlo"},
  {id:"carta",text:"Escribir una carta breve a tu niña, agradeciéndole traerte hasta aquí",why:"para reconectar contigo con ternura"},
  {id:"bailar",text:"Bailar una canción sin pasos, como se sienta tu cuerpo, + silencio",why:"para soltar por el cuerpo lo que la mente no suelta"},
  {id:"corazon",text:"Mano en el corazón, respiración en cuatro tiempos, sentir",why:"para estabilizarte cuando sientes mucho"},
  {id:"guiada",text:"Meditación guiada de Leyla + escribir cómo te sientes",why:"para cerrar la semana acompañada por una voz"}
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

export default function Plan() {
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
  const planText = plan.map((t,i)=>`Día ${i+1} (${t.mins} min): ${t.text}`).join("\n");
  return <main className="casa-page">
    <a className="casa-back" href="/">← leyladelap.com</a>{" "}
    <span className="lang-toggle"><strong>ES</strong> | <a href="/en/plan">EN</a></span>
    <p className="section-kicker">GRATIS · PARA PRINCIPIANTES</p>
    <h1>Tu plan meditativo de 7 días</h1>
    <p className="casa-intro">Este es un primer espacio para ti. Para pausar… y que mires con honestidad dónde estás hoy. Lo que es verdad para ti en este momento, es la respuesta correcta.</p>
    <p>Prácticas de 10 a 15 minutos al día, con herramientas de Casa Interior. Tu plan se arma según tus respuestas, no es genérico.</p>
    <h2>¿Cuál es tu intención?</h2><Opts items={intentions} value={intention} set={setIntention}/>
    <h2>¿Qué momento estás viviendo?</h2><Opts items={moments} value={moment} set={setMoment}/>
    <h2>Obsérvate sin juicio</h2><p>Hoy, ¿cómo sientes cada una?</p>
    {areas.map(a=><div key={a}><p><strong>{a}</strong></p><Opts items={levels} value={scores[a]||""} set={v=>setScores({...scores,[a]:v})}/></div>)}
    <h2>¿Qué has intentado antes?</h2><Opts items={tried} value={triedSel} set={setTriedSel}/>
    <h2>¿Y qué no te ha funcionado?</h2><Opts items={didntWork} value={didnt} set={setDidnt}/>
    <h2>¿Cuánto espacio consciente quieres dedicarte cada día?</h2><Opts items={spaces} value={space} set={setSpace}/>
    <p>Tu plan gratis empieza con 10–15 minutos. Si quieres más espacio, en Casa Interior lo diseñamos a tu medida.</p>
    <h2>¿Cuándo puedes?</h2><Opts items={whens} value={when} set={setWhen}/>
    {ready && <section>
      <h2>Tu plan · {intention.toLowerCase()} · {when.toLowerCase()}</h2>
      <p><strong>Por qué este plan es para ti:</strong> {intention} · {moment}{lows.length?` · ${lows.join(", ")}`:''} · {didnt}.</p>
      {plan.map((t,i)=><label key={t.id} className="plan-day"><input type="checkbox" checked={done.includes(i)} onChange={()=>setDone(done.includes(i)?done.filter(x=>x!==i):[...done,i])}/> <strong>Día {i+1} · {t.mins} min.</strong> {t.text} <em>— {t.why}.</em></label>)}
      <p>Marca cada día en tu tracker: qué practicaste y cómo te sentiste. Nada está bien y nada está mal, solo lo que sientes en este momento.</p>
      <p className="casa-doodle">tómale screenshot a tu plan ♡</p>
      <p><button type="button" className="casa-cta" onClick={()=>{ const c=document.createElement("canvas"); c.width=1080; const x=c.getContext("2d"); if(!x)return; const lines:string[]=[]; const wrap=(t:string)=>{ const words=t.split(" "); let line=""; for(const w of words){ if((line+" "+w).length>52){lines.push(line);line=w;} else line=line?line+" "+w:w; } if(line)lines.push(line); }; plan.forEach((t,i)=>{ wrap(`Día ${i+1} · ${t.mins} min. ${t.text}`); lines.push(""); }); c.height=340+lines.length*44; x.fillStyle="#fbf6f0"; x.fillRect(0,0,c.width,c.height); x.strokeStyle="#e6d5c3"; x.strokeRect(36,36,c.width-72,c.height-72); x.fillStyle="#b76e79"; x.font="italic 54px Georgia"; x.fillText("Tu plan meditativo de 7 días ♡",80,130); x.fillStyle="#5e4636"; x.font="34px Georgia"; lines.forEach((l,i)=>x.fillText(l,80,220+i*44)); x.fillStyle="#b76e79"; x.font="italic 38px Georgia"; x.fillText("habitarte, elegirte, construir.",80,c.height-90); const a=document.createElement("a"); a.download="mi-plan-7-dias.png"; a.href=c.toDataURL("image/png"); a.click(); }}>descargar mi plan como imagen ↓</button></p>
      <h3>Déjame tu correo</h3>
      <form className="plan-email" onSubmit={async e=>{e.preventDefault(); if(sending)return; setSending(true); setSendState(""); try{localStorage.setItem("leyla-plan-email",email);}catch{} try{ const res=await fetch("/api/subscribe",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email,lang:"es",source:"plan-gratis",summary:`${intention} · ${moment}${lows.length?` · ${lows.join(", ")}`:''} · ${didnt}`})}); const data=await res.json().catch(()=>({})); setSendState(data.message||""); }catch{ setSendState(""); } setSending(false); }}>
        <input type="email" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="tu correo" aria-label="tu correo" />
        <button type="submit" disabled={sending}>{sending?"guardando…":"guardar mi correo"}</button>
      </form>
      {sendState && <p role="status">{sendState}</p>}
      <p>¿Quieres tu plan personalizado, con acompañamiento semanal y seguimiento por WhatsApp?</p>
      <a className="casa-cta" href="/casa-interior">conoce Casa Interior →</a>
    </section>}
  </main>;
}
