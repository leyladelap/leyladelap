"use client";
import { useState } from "react";

const intentions = ["Bajar el ruido","Bajar el ritmo","Reconectar conmigo","Dormir y descansar","Empezar a meditar"];
const moments = ["Mi mente no para","Siento mucho","Me distraigo de mí","No me permito sentir","Estoy en un cambio"];
const areas = ["Claridad mental","Estabilidad emocional","Conexión con tu cuerpo","Relación contigo misma"];
const levels = ["Baja","Media","Alta"];
const tried = ["Apps de meditación","Videos sueltos","Journaling","Yoga o ejercicio","Nada todavía"];
const didntWork = ["No lo sostuve","Me aburrió o se sintió ajeno","Me faltó acompañamiento","Lo dejé cuando me sentí mejor","Nada, empiezo hoy"];
const spaces = ["5–15 min","15–30 min","30–60 min"];
const whens = ["En la mañana","En la tarde","Antes de dormir"];

const plans: Record<string,string[]> = {
  "Bajar el ruido": [
    "Nadi Shodhana suave 2 min + sentarte en silencio y notar los sonidos, 10 min en total.",
    "Dibujo libre en hoja en blanco, sin música, observando tus pensamientos sin juzgar, 12 min.",
    "Journaling honesto: ¿en qué momentos me distraigo de mí?, 10 min.",
    "Escaneo corporal lento buscando la tensión que normalmente ignoras, 15 min.",
    "Observar la luna, un árbol o una vela con respiración natural, 10 min.",
    "Escribir lo que no puedes decir, sin orden ni filtro, y respirar, 12 min.",
    "Silencio sin técnica + una meditación guiada de Leyla, 15 min."],
  "Bajar el ritmo": [
    "Respiración en cuatro tiempos, mano en abdomen y pecho, sentir, 10 min.",
    "Sentarte en silencio, sin técnica ni intención de meditar, y notar, 10 min.",
    "Journaling: ¿cómo me hablo cuando nadie me escucha?, 12 min.",
    "Escaneo corporal muy lento, de los dedos de los pies a la cabeza, 15 min.",
    "Dibujo libre con lápiz o pluma, despacio, 10 min.",
    "Observar la naturaleza o una vela, respiración natural, 12 min.",
    "Bailar una canción sin pasos, como se sienta tu cuerpo, + silencio, 12 min."],
  "Reconectar conmigo": [
    "Nadi Shodhana suave 2 min + mano en el corazón, respirar y sentir, 10 min.",
    "Journaling: ¿quién soy sin todas las etiquetas que elijo ponerme?, 12 min.",
    "Dibujo libre en hoja en blanco, libre, sin bien ni mal, 12 min.",
    "Escaneo corporal: ¿qué estoy sosteniendo aquí?, deja que el cuerpo responda, 15 min.",
    "Escribir una carta breve a tu niña, agradeciéndole traerte hasta aquí, 15 min.",
    "Sentarte en silencio y notar cómo suena tu voz interna hoy, 10 min.",
    "Bailar sin pasos + meditación guiada de Leyla, 15 min."],
  "Dormir y descansar": [
    "Respiración suave antes de dormir, exhalando un poco más largo, 10 min.",
    "Escaneo corporal acostada, soltando cada parte, 15 min.",
    "Journaling: escribir lo que quedó pendiente y soltarlo por hoy, 10 min.",
    "Observar una vela con luz tenue y respiración natural, 10 min.",
    "Nadi Shodhana suave + silencio, 10 min.",
    "Dibujo libre sin música, bajando el ruido del día, 12 min.",
    "Meditación guiada de Leyla antes de dormir, 15 min."],
  "Empezar a meditar": [
    "Nadi Shodhana suave 2 min + sentarte y respirar, 10 min en total.",
    "Sentarte en silencio, sin técnica, solo notar, 10 min.",
    "Dibujo libre en hoja en blanco observando tus pensamientos, 10 min.",
    "Journaling: ¿qué necesito hoy?, sin pensar en bien o mal, 12 min.",
    "Escaneo corporal lento, 12 min.",
    "Observar la luna, un árbol o una vela, respiración natural, 10 min.",
    "Meditación guiada de Leyla + escribir cómo te sientes, 15 min."],
};

function Opts({items,value,set}:{items:string[];value:string;set:(v:string)=>void}) {
  return <div className="plan-opts">{items.map(k=><button key={k} type="button" className={value===k?"on":""} onClick={()=>set(k)}>{k}</button>)}</div>;
}

export default function Plan() {
  const [intention,setIntention]=useState(""); const [moment,setMoment]=useState("");
  const [scores,setScores]=useState<Record<string,string>>({});
  const [triedSel,setTriedSel]=useState(""); const [didnt,setDidnt]=useState("");
  const [space,setSpace]=useState(""); const [when,setWhen]=useState("");
  const [done,setDone]=useState<number[]>([]);
  const ready = intention && moment && areas.every(a=>scores[a]) && triedSel && didnt && space && when;
  const lowest = areas.find(a=>scores[a]==="Baja");
  return <main className="casa-page">
    <a className="casa-back" href="/">← leyladelap.com</a>{" "}
    <span className="lang-toggle"><strong>ES</strong> | <a href="/en/plan">EN</a></span>
    <p className="section-kicker">GRATIS · PARA PRINCIPIANTES</p>
    <h1>Tu plan meditativo de 7 días</h1>
    <p className="casa-intro">Este es un primer espacio para ti. Para pausar… y que mires con honestidad dónde estás hoy. Lo que es verdad para ti en este momento, es la respuesta correcta.</p>
    <p>Prácticas de 10 a 15 minutos al día, con herramientas de Casa Interior. Responde sin pensar en bien o mal.</p>

    <h2>¿Cuál es tu intención?</h2>
    <Opts items={intentions} value={intention} set={setIntention}/>
    <h2>¿Qué momento estás viviendo?</h2>
    <Opts items={moments} value={moment} set={setMoment}/>
    <h2>Obsérvate sin juicio</h2>
    <p>Hoy, ¿cómo sientes cada una?</p>
    {areas.map(a=><div key={a}><p><strong>{a}</strong></p><Opts items={levels} value={scores[a]||""} set={v=>setScores({...scores,[a]:v})}/></div>)}
    <h2>¿Qué has intentado antes?</h2>
    <Opts items={tried} value={triedSel} set={setTriedSel}/>
    <h2>¿Y qué no te ha funcionado?</h2>
    <Opts items={didntWork} value={didnt} set={setDidnt}/>
    <h2>¿Cuánto espacio consciente quieres dedicarte cada día?</h2>
    <Opts items={spaces} value={space} set={setSpace}/>
    <p>Tu plan gratis empieza con 10–15 minutos. Si quieres más espacio, en Casa Interior lo diseñamos a tu medida.</p>
    <h2>¿Cuándo puedes?</h2>
    <Opts items={whens} value={when} set={setWhen}/>

    {ready && <section>
      <h2>Tu plan · {intention.toLowerCase()} · {when.toLowerCase()}</h2>
      <p>Para tu momento —{moment.toLowerCase()}—{lowest?`, poniendo atención suave en tu ${lowest.toLowerCase()}`:""}. {didnt==="Me faltó acompañamiento"?"Esta vez no lo caminas sola: marca tu tracker y observa qué cambia.":"Sin exigencia: si un día no sale, sigues al siguiente."}</p>
      {plans[intention].map((d,i)=><label key={d} className="plan-day"><input type="checkbox" checked={done.includes(i)} onChange={()=>setDone(done.includes(i)?done.filter(x=>x!==i):[...done,i])}/> <strong>Día {i+1}.</strong> {d}</label>)}
      <p>Marca cada día en tu tracker: qué practicaste y cómo te sentiste. Nada está bien y nada está mal, solo lo que sientes en este momento.</p>
      <p>¿Quieres tu plan personalizado, con acompañamiento semanal y seguimiento por WhatsApp?</p>
      <a className="casa-cta" href="/casa-interior">conoce Casa Interior →</a>
    </section>}
  </main>;
}
