import Slider from "./Slider";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "bitácora sobre mí | Leyla de la Peña",
  description: "Mi historia en fotos, y pedazos de mi journal en esos momentos.",
};

import { logoLeyla } from "../logo-leyla";

const momentos = [
  { lugar: "Madrid", fecha: "mar 2023", nota: "habitarme", estudio: "cuando comenzó mi sadhana", img: "14C2gpaQEcmjxgRaudwRPzhiZkzrVZxor", strip: "1t0zXq2nfke0V1X28t3xu6PJW3m4bXTET", slides: 5, post: "https://www.instagram.com/p/CpQQt0pIkZy/", journal: true, texto: "Annabella me hablaba mucho de la espiritualidad, pero era un tema del que yo sabía muy poco. Solo me llamaba la atención la paz y alegría con la que vivía. Me daban muchas ganas de sentirme así. Fuimos juntas a una clase de yoga. Bondeamos mucho. Ella y yo siempre seremos uno. Mi práctica de yoga diaria me hace sentir muy bien, quiero practicar todos los días. No sé por qué, pero me encanta… Llevo dos meses de práctica diaria y estoy acostada en Savasana. Me siento tan bien, tan en paz, tan tranquila… Eso que te llega cuando la mente está en calma, los que se sienten con el alma. ¡Quiero dar clases! Quiero que otra gente se sienta así de bien, como yo." },
  { lugar: "Rishikesh, India", fecha: "abr 2024", nota: "200 hrs", estudio: "200 hrs · Mind Flow Harmony · Hatha y Ashtanga Vinyasa", img: "15EAZQw3BTv2-VKZ-r3V0qHZc48xgS_-5", strip: "", slides: 1, post: "https://www.instagram.com/p/C5Q9kHZLJDW/", journal: true, texto: "Se acabo mi teacher training de 200hrs. Estoy aplicando lo de Heraclito, nunca te bañas en el mismo río dos veces, para mi escuchar una información que creo que ya sé es super importante para guardar la información en mi cabeza con más precisión. He aprendido muchísimo en este curso, Llevo exactamente una semana en Rishikesh. En mi teacher training tengo clases de filosofía, anatomía, hatha yoga, yang y Si meditación. Quiero hacer una special appreciation para mi Guru Ji Som, mi maestro de Filosofía, uf se ve que le apasiona, que ya se leyó las escrituras védicas, es un maestro muy paciente, estricto pero con un toque demasiado relajante. Amo la hora de la clase de filosofía, igual que la de Anatomía. Literalmente Yogesh hace que la anatomía sea interesante y lo explica con naranjas (literally) si es necesario. No puedo escoger realmente todos mis maestros son muy buenos maestros." },
  { lugar: "Dharamshala, India", fecha: "abr 2024", nota: "dejarse guiar", estudio: "100 hrs Yin Yoga · Mind Flow · enseñanzas presenciales del Dalai Lama · 2 meses con monjes tibetanos", img: "1Q9WnrG4hoTPXR5rccXO-pAUg6gtcH9P1", strip: "", slides: 1, post: "https://www.instagram.com/p/C6HOjSVyEvz/", journal: true, texto: "Salimos de viaje ayer con dirección a Manali, mi ultimo día de este viaje/experiencia en Dharamshala fue inolvidable Toda la semana que estuve fue extraordinaria y enriquecedora. Todos enseñandome el camino, todos guiandonos a la luz. Agradezco a cada alma que se toma el tiempo de guiarme y que también aceptan la guía que yo podría darles." },
  { lugar: "Pulga, Himalaya", fecha: "may 2024", nota: "primera clase", estudio: "primera clase que guié en India", img: "1_vHbALNrGeDxnD7mIBR-2xyd9jwwXjS_", strip: "", slides: 1, post: "https://www.instagram.com/p/C7PJtpIozNJ/", journal: true, texto: "que este lugar, este maravilloso, e increíble y mágico lugar del que he aprendido y creado tanto, estará en mi corazón para siempre. Gracias Dharamshala te AMO ♡" },
  { lugar: "Tailandia", fecha: "jun–jul 2024", nota: "sadhana", estudio: "3 meses · práctica, sadhana y clases de Yin", img: "1zZZEwVS3_Rt3B3liNkPV_M8a-AXkZdFw", strip: "", slides: 1, post: "https://www.instagram.com/p/C9w_Dnxy8XB/", journal: true, texto: "Que rico se siente empezar la mañana con breathwork La meditación es esencial para una vida balanceada Ya estoy a 2 semanas de irme de Pai. He conocido mucha gente, diferente, pero muy buena onda Cada persona, maestros, amigos, lugares, olores, sabores. Cada abrazo con el alma. Las canciones, la música, el baile. Los animales, los chais, kirtans, no sé. Puedo nombrar y nombrar y nunca acabar. Este viaje me ha cambiado ya no soy nada de lo que fui y todos los días cambio. Ser impredecible, más bien soy libre." },
  { lugar: "Rishikesh, India", fecha: "2025", nota: "300 hrs", estudio: "300 hrs · Rishikesh Yogkulam", img: "1KKxMOlA2Scx9Ni2C80cdiHRMALUxFy5F", strip: "", slides: 1, post: "https://www.instagram.com/p/DKcbvCEhbQZ/", journal: true, texto: "Llegué a la conclusión de que India me cambió, me inspiró, me motivó pero también, me desilusionó, me reto y me toco en lo mas oscuro. Y te reconoces en ese punto medio, entre blanco y negro. Entre razón o emoción. Entre una flor o una espina. Pero que sería de una flor sin espinas? Quizas no sobrevivía. Así entendí que el camino espiritual es luz y a veces es sombra. Que la verdadera transformación no es comoda, es real." },
  { lugar: "Nepal", fecha: "may 2025", nota: "Nepal", estudio: "1 mes en Nepal · Katmandú, Pokhara y Chitwan", img: "1ZwJ9IGGVvxob-HWSAgRG59W9Mm-729es", strip: "", slides: 1, post: "https://www.instagram.com/p/DJW6GMvM8N4/", journal: false, texto: "Un mes en Nepal." },
  { lugar: "Koyasan, Japón", fecha: "sep 2025", nota: "Koyasan", estudio: "clase de meditación con los monjes de Koyasan", img: "1Z2-FmydBK24hyox7CYNE6TBD55g1a72_", strip: "", slides: 1, post: "https://www.instagram.com/p/DPBp5WrEXST/", journal: false, texto: "Meditación con los monjes de Koyasan." },
];

const doodles = [
  <svg key="d0" className="momento-doodle doodle-a doodle-ojitos" viewBox="0 0 46 58" aria-hidden="true"><path d="M15.5 3.2 C9.8 4.1 6.2 12.6 6.7 25.4 C7.2 39.8 10.4 52.8 16.8 53.6 C22.8 54.4 25.6 43.9 24.9 29.6 C24.2 15.8 21.4 2.3 15.5 3.2 Z" fill="none" stroke="#315fae" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round"/><path d="M30.8 3.8 C25.4 4.9 22.4 13.7 22.9 26.2 C23.4 40.1 26.5 52.4 32.4 52.9 C38.2 53.4 40.7 43.3 40 29.1 C39.3 15.9 36.4 2.9 30.8 3.8 Z" fill="none" stroke="#315fae" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round"/><path d="M18.7 43.2 c2.5-.4 4.3 1.5 4 3.8 c-.3 2.5-2.4 4.2-4.7 3.8 c-2.2-.4-3.5-2.4-3.1-4.7 c.4-2 1.8-3.2 3.8-2.9 Z" fill="#315fae"/><path d="M29.2 43.4 c2.4-.5 4.4 1.3 4.2 3.7 c-.2 2.5-2.2 4.3-4.5 4 c-2.3-.3-3.7-2.3-3.4-4.6 c.3-2.1 1.7-3.3 3.7-3.1 Z" fill="#315fae"/></svg>,
  <svg key="d1" className="momento-doodle doodle-b" viewBox="0 0 50 50" aria-hidden="true"><path d="M25 25 m-3 0 a3 3 0 1 1 6 0 a7 7 0 1 1 -14 0 a12 12 0 1 1 24 0 a17 17 0 1 1 -34 0" fill="none" stroke="#5b7fa6" strokeWidth="2" strokeLinecap="round"/></svg>,
  <svg key="d2" className="momento-doodle doodle-a" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20 C6 15 3.5 11.5 5 7.8 C6.2 4.9 10 4.6 12 7.6 C14 4.6 17.8 4.9 19 7.8 C20.5 11.5 18 15 12 20 Z" fill="none" stroke="#5b7fa6" strokeWidth="1.8" strokeLinecap="round"/></svg>,
  <svg key="d3" className="momento-doodle doodle-b" viewBox="0 0 120 16" aria-hidden="true"><path d="M3 9 Q 18 3, 33 9 T 63 9 T 93 9 T 117 9" fill="none" stroke="#5b7fa6" strokeWidth="2.2" strokeLinecap="round"/></svg>,
  <svg key="d4" className="momento-doodle doodle-a" viewBox="0 0 70 40" aria-hidden="true"><path d="M6 6 C 30 34, 48 34, 62 12 M62 12 l-11 1 M62 12 l-2 11" fill="none" stroke="#5b7fa6" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg>,
];

export default function BitacoraSobreMi() {
  return (
    <main className="galeria">
      <header className="galeria-head">
        <svg className="galeria-star galeria-star-a" viewBox="0 0 40 40" aria-hidden="true"><path d="M20 3 L23 15 L36 13 L26 21 L31 34 L20 26 L9 35 L13 22 L3 15 L16 15 Z" fill="none" stroke="#d9b84a" strokeWidth="1.7" strokeLinejoin="round"/></svg>
        <svg className="galeria-star galeria-star-b" viewBox="0 0 40 40" aria-hidden="true"><path d="M20 4 L22 16 L35 14 L25 22 L30 34 L20 27 L10 34 L14 22 L5 15 L17 15 Z" fill="none" stroke="#5b7fa6" strokeWidth="1.7" strokeLinejoin="round"/></svg>
        <a className="galeria-back" href="/">← volver</a>
        <img className="galeria-logo" src={logoLeyla} alt="" aria-hidden="true" />
        <p className="section-kicker">BITÁCORA SOBRE MÍ</p>
        <h1 className="galeria-title">bitácora sobre mí</h1>
        <p className="galeria-intro">La historia de mi sadhana y cómo empecé a enamorarme de mí misma a través del tiempo. Habitándome, eligiéndome, construyéndome.</p>
        <svg className="galeria-doodle" viewBox="0 0 120 14" aria-hidden="true"><path d="M3 8 Q 18 2, 33 8 T 63 8 T 93 8 T 117 8" fill="none" stroke="#5b7fa6" strokeWidth="2" strokeLinecap="round"/></svg>
      </header>

      {momentos.map((m, i) => (
        <article key={m.img} className={`momento momento-${i}${i % 2 ? " momento-alt" : ""}`}>
          <figure className="momento-foto">
            {m.strip ? (<Slider strip={m.strip} slides={m.slides} lugar={m.lugar} />) : (
              <a href={m.post} target="_blank" rel="noreferrer" aria-label={`Ver en Instagram: ${m.lugar}`}><img src={`https://lh3.googleusercontent.com/d/${m.img}=w1000`} alt={`Leyla en ${m.lugar}`} loading="lazy" /></a>
            )}
                        <figcaption className="momento-nota"><a href={m.post} target="_blank" rel="noreferrer">{m.nota}</a></figcaption>
          </figure>
          <div className="momento-texto">{doodles[i % doodles.length]}<span className="momento-numero" aria-hidden="true">({i + 1})</span>
            <p className="momento-lugar">{m.lugar} <span>· {m.fecha}</span></p>
            <h2 className="momento-estudio">{m.estudio}</h2>
            {m.texto.length > 180 ? (<blockquote><span>{m.texto.slice(0, 170)}…</span><details className="leer-mas"><summary>leer más</summary><span>{m.texto.slice(170)}</span></details></blockquote>) : (<blockquote>{m.texto}</blockquote>)}
            {m.journal && <p className="momento-firma">— de mi journal</p>}
          </div>
          {i < momentos.length - 1 && <svg className="momento-conector" viewBox="0 0 220 70" aria-hidden="true"><path d="M8 10 C 70 62, 150 62, 208 18 M208 18 l-16 -1 M208 18 l-4 15" fill="none" stroke="#5b7fa6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>}
        </article>
      ))}

      <p className="galeria-formacion">200 hrs Hatha y Ashtanga Vinyasa · 100 hrs Yin Yoga · 300 hrs en Rishikesh Yogkulam · diez meses en India · 3 meses en Tailandia · 1 mes en Nepal · 1 mes en Sri Lanka · Dalai Lama y monjes tibetanos · monjes de Koyasan</p>

      <aside className="simbolos-papelito" aria-label="La tortuga y el nenúfar">
        <div><h3>la tortuga</h3><p>movimiento lento · presencia · ritmo propio · regreso a casa · observación y paciencia · habitar el camino</p><p className="simbolos-cierre">es una criatura que lleva su casa consigo</p></div>
        <div><h3>el nenúfar</h3><p>quietud · agua · naturaleza · contemplación · belleza orgánica</p></div>
      </aside>

      <footer className="galeria-foot">
        <img className="galeria-logo galeria-logo-foot" src={logoLeyla} alt="" aria-hidden="true" />
        <svg className="galeria-heart" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20 C6 15 3.5 11.5 5 7.8 C6.2 4.9 10 4.6 12 7.6 C14 4.6 17.8 4.9 19 7.8 C20.5 11.5 18 15 12 20 Z" fill="none" stroke="#5b7fa6" strokeWidth="1.6" strokeLinecap="round"/></svg>
        <p><a href="https://www.instagram.com/leyladelap/" target="_blank" rel="noreferrer">que te cuento más por aquí</a></p>
        <a href="mailto:universe@leyladelap.com">universe@leyladelap.com</a>
      </footer>
    </main>
  );
}
