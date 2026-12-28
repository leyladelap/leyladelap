import UniverseIcons from "./UniverseIcons";
import Image from "next/image";
import HomeEditorialHero from "@/components/HomeEditorialHero";
import SubscribeForm from "@/components/SubscribeForm";
import MeditationRecommender from "@/components/MeditationRecommender";
import { logoLeyla } from "./logo-leyla";

export const metadata = { title: "Leyla de la Peña | Te recuerdo lo que tu alma ya sabe", description: "Acompañamiento para regresar a tu paz. Te recuerdo lo que tu alma ya sabe. Plan gratis de 7 días y acompañamiento para ansiedad, estrés laboral, frustración y duelo.", openGraph: { title: "Leyla de la Peña", description: "Acompañamiento para regresar a tu paz. Te recuerdo lo que tu alma ya sabe, ES/EN.", url: "https://leyladelap.com", siteName: "Leyla de la Peña", images: [{ url: "https://lh3.googleusercontent.com/d/1Xbfe9bOHQgc2G7fQACwbH9-VG7wogXRQ=w1200", width: 1200, height: 1200, alt: "Leyla de la Peña con su tambor" }], locale: "es_MX", type: "website" }, twitter: { card: "summary_large_image", title: "Leyla de la Peña", description: "Acompañamiento para regresar a tu paz.", images: ["https://lh3.googleusercontent.com/d/1Xbfe9bOHQgc2G7fQACwbH9-VG7wogXRQ=w1200"] } };

const audienceSignals = [
  "Dormir tranquila.",
  "Calmarte cuando todo pesa.",
  "Atravesar tu duelo acompañada.",
  "Vivir con menos frustración.",
  "Elegirte sin culpa.",
  "Decir no y sostenerlo.",
  "Vivir la vida que tú elijas.",
];

function SpiralIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 60 60" aria-hidden="true">
      <path d="M30 30 m0 -3 a3 3 0 0 1 3 3 a6 6 0 0 1 -6 6 a10 10 0 0 1 -10 -10 a15 15 0 0 1 15 -15 a21 21 0 0 1 21 21" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="55" cy="52" r="2" fill="#E8A0B4" />
    </svg>
  );
}

const offers = [
  {
    title: "Terapia sensorial",
    summary: "Baño de sonido · tecito",
    label: "MÉRIDA",
    body: "Sesión presencial 1:1 en Mérida para estrés laboral, ansiedad y mente que no para. Baño de sonido, estiramientos suaves y tecito para relajarte y descansar de verdad. 90 minutos. Paquete de 4: $200 USD. Pago por transferencia o efectivo.",
    price: "$55 USD",
    links: [{ label: "reservar", href: "https://cal.com/leyladelap/terapia-sensorial" }],
  },
  {
    title: "Meditaciones guiadas",
    summary: "Para escuchar cuando las necesites",
    label: "SPOTIFY · YOUTUBE",
    body: "Meditaciones y reflexiones para acompañarte en audio, cuando las necesites.",
    price: "",
    links: [
      { label: "Escuchar en Spotify", href: "https://open.spotify.com/show/1IOIyOneCAObBoqus3eaj1" },
      { label: "Ver en YouTube", href: "https://www.youtube.com/channel/UC4pfigR03OvVJLAVjJPQZSw" },
    ],
  },
  {
    title: "Meditación online",
    summary: "45 minutos · online",
    label: "ONLINE",
    body: "Sesión online de meditación y breathwork, 45 minutos, para calmarte y volver a tu ritmo. $25 USD. Pago por transferencia o efectivo.",
    price: "$25 USD",
    links: [{ label: "agendar", href: "https://cal.com/leyladelap/meditacion-y-breathwork" }],
  },
  {
    title: "Entre versiones",
    summary: "En preparación",
    label: "",
    body: "",
    price: "",
    links: [],
  },
];

export default function Home() {
  return (
    <main id="top">
      <header className="topbar">
        <a className="brand" href="#top" aria-label="Leyla de la Peña, inicio">
          <Image
            src={logoLeyla}
            width={352}
            height={103}
            alt="Leyla de la Peña"
            priority
            className="header-logo"
          />
        </a>
        <nav className="nav" aria-label="Navegación principal">
          <a href="#experiences">EXPERIENCIAS</a>
          <a href="/bitacora-sobre-mi">BITÁCORA</a>
        </nav>
        <span className="lang-toggle"><strong>ES</strong> | <a href="/en">EN</a></span>
        <a className="nav-cta" href="#experiences">EMPEZAR</a>
      </header>

      <HomeEditorialHero kicker="UN UNIVERSO PERSONAL" headline="Te recuerdo lo que tu alma ya sabe" exploreLabel="Plan gratis" exploreHref="/plan" listenLabel="Escuchar meditaciones" journalLabel="Bitácora" />

      <section className="recognition" aria-label="Identidad">
        <div className="quiet-heading">
          <p className="section-kicker">TE RECUERDO LO QUE TU ALMA YA SABE</p>
          <h2>Acompañamiento para regresar a <em>tu paz.</em></h2>
          <p className="quiet-sub">la tortuga lleva su casa consigo · el nenúfar respira quieto sobre el agua · la espiral vuelve a ti, poco a poco 𖦹</p>
        </div>
        <div className="casa-lead-copy">
          <img className="casa-photo-main casa-lead-photo" src="https://lh3.googleusercontent.com/d/1tGYEJ9Cr7NPqCXu_OBr7ykbmsE8OiB6O=w1000" alt="Leyla de la Peña sonriendo" />
          <span className="casa-doodle casa-hola">hola, soy Leyla ~</span>
          <p>después de perder a mi mamá, viajé de mochilera por el sudeste asiático casi 2 años, aprendiendo a habitarme, elegirme y construirme en el camino.</p>
          <a className="casa-historia-link" href="/bitacora-sobre-mi">más sobre mi historia →</a>
        </div>
      </section>

      <section className="free-plan-capture" aria-label="Tu plan meditativo gratis">
        <span className="casa-doodle">empieza gratis ♡</span>
        <h2>Tu plan meditativo gratis</h2>
        <p>Puerta práctica para empezar: si tienes estrés laboral, ansiedad, frustración, duelo o dificultad para quedarte dormida, responde unas preguntas y recibe 7 días, 10 a 15 minutos, paso a paso según cómo te sientes.</p>
        <form action="/plan" method="get">
          <input type="email" name="email" required placeholder="tu correo" aria-label="Tu correo" />
          <button type="submit">quiero mi plan gratis →</button>
        </form>
      </section>


      <section className="recognition" aria-labelledby="recognition-title">
        <div className="quiet-heading">
          <p className="section-kicker">PARA QUIÉN ES</p>
          <h2 id="recognition-title">Para ti, si quieres sentirte en <span className="doodle-circle">paz<svg viewBox="0 0 160 60" aria-hidden="true"><ellipse cx="80" cy="30" rx="74" ry="24" fill="none" stroke="#2f5aa8" strokeWidth="2" transform="rotate(-3 80 30)"/></svg></span> contigo y con tu vida.</h2>
          <p className="quiet-sub">A tu ritmo, acompañada.</p><svg className="doodle-wave" viewBox="0 0 220 18" aria-hidden="true"><path d="M3 10 Q 22 2 42 10 T 82 10 T 122 10 T 162 10 T 217 9" fill="none" stroke="#2f5aa8" strokeWidth="2" strokeLinecap="round"/></svg>
        </div>
        <div className="signal-list">
          {audienceSignals.map((signal, index) => (
            <article className="signal-row" key={signal}>
              <span>0{index + 1}</span>
              <p>{signal}</p>
            </article>
          ))}
        </div>
        <SpiralIcon className="quiet-spiral" />
      </section>

      <section className="photo-collage" aria-label="Collage de fotos">
        <div className="collage-grid">
          <div className="flip collage-a" tabIndex={0}><div className="flip-inner"><div className="flip-front"><img src="https://lh3.googleusercontent.com/d/17KYotlIlBsGbZ68tpzo0twbgf0uda7Uf=w800" alt="Ganesha" loading="lazy" /></div><div className="flip-back back-mint"><p>Todo esta bien, aquí y ahora.</p></div></div></div>
          <div className="flip collage-d" tabIndex={0}><div className="flip-inner"><div className="flip-front"><img src="https://lh3.googleusercontent.com/d/17GsXn-9c-0SYKGJq504DZDKk7hdvOuye=w800" alt="Leyla" loading="lazy" /></div><div className="flip-back back-blue"><p>Hoy me siento super en paz.</p></div></div></div>
          <div className="flip collage-b" tabIndex={0}><div className="flip-inner"><div className="flip-front"><img src="https://lh3.googleusercontent.com/d/1k_PMAUi6HjKZQZDLG95KnSycyIXs9r9l=w800" alt="Figura sobre un nenúfar rosa" loading="lazy" /></div><div className="flip-back back-cream"><p>en la calma y el silencio se encuentran las respuestas</p></div></div></div>
          <div className="flip collage-e" tabIndex={0}><div className="flip-inner"><div className="flip-front"><img src="https://lh3.googleusercontent.com/d/1IxDR2o8WsEniy-DL9yGgAqXMF3-5jp0D=w800" alt="Leyla con los brazos abiertos" loading="lazy" /></div><div className="flip-back back-pink"><p>vivir despacio y respirar</p></div></div></div>
          <div className="flip collage-c" tabIndex={0}><div className="flip-inner"><div className="flip-front"><img src="https://lh3.googleusercontent.com/d/1z2r0miHhQASycTdSnInxOyMWG8dt-46k=w800" alt="Arte de yoga" loading="lazy" /></div><div className="flip-back back-mint"><p>Buscas calma y claridad en tu día a día, con un plan hecho para ti y seguimiento real.</p></div></div></div>
          <div className="flip collage-f" tabIndex={0}><div className="flip-inner"><div className="flip-front"><img src="https://lh3.googleusercontent.com/d/1zSrU4Tr_Wvu2TUtwCw1CyhD6cMuM8evp=w800" alt="Mano de Leyla en mudra" loading="lazy" /></div><div className="flip-back back-blue"><p>No tienes que entender lo que estás viviendo para merecer compañía mientras lo atraviesas</p></div></div></div>
          <div className="flip collage-g" tabIndex={0}><div className="flip-inner"><div className="flip-front"><img src="https://lh3.googleusercontent.com/d/1qFM4aV09VTWax-MhpuLNDfuJoxp7U2VP=w800" alt="Nenúfar en el agua" loading="lazy" /></div><div className="flip-back back-cream"><p>Acompañamiento para regresar a tu paz.</p></div></div></div>
          <div className="flip collage-h" tabIndex={0}><div className="flip-inner"><div className="flip-front"><img src="https://lh3.googleusercontent.com/d/1Xbfe9bOHQgc2G7fQACwbH9-VG7wogXRQ=w800" alt="Leyla con su tambor" loading="lazy" /></div><div className="flip-back back-pink"><p>Yo soy la luz de Dios que nunca falla</p></div></div></div>
          <div className="flip collage-i" tabIndex={0}><div className="flip-inner"><div className="flip-front"><img src="https://lh3.googleusercontent.com/d/15Ea273Rk2GFtHTs1ZYSOcKtWkc_EnRHL=w800" alt="Caparazón de tortuga" loading="lazy" /></div><div className="flip-back back-mint"><p>Quiza algún día logre explicar con palabras lo que se siente estar en paz.</p></div></div></div>
        </div>
        <svg className="doodle-arrow collage-arrow" viewBox="0 0 220 60" aria-hidden="true"><path d="M4 48 Q 80 8 150 34 T 212 14 M196 10 L213 13 L205 29" fill="none" stroke="#2f5aa8" strokeWidth="2" strokeLinecap="round"/></svg>
      </section>

      <section className="about-door" aria-labelledby="about-title">
        <UniverseIcons />
        
        <p className="section-kicker">BITÁCORA SOBRE MÍ</p>
        <span className="about-enter-wrap"><a className="about-enter" href="/bitacora-sobre-mi">entrar a mi universo →</a><svg className="planet-icon" viewBox="0 0 64 44" aria-hidden="true"><circle cx="32" cy="22" r="13" fill="#d9e6f2" stroke="#5b7fa6" strokeWidth="1.8"/><path d="M20 18 Q32 23 44 18 M20 26 Q32 31 44 26" fill="none" stroke="#5b7fa6" strokeWidth="1.6" strokeLinecap="round"/><ellipse cx="32" cy="24" rx="29" ry="8" fill="none" stroke="#5b7fa6" strokeWidth="1.8" transform="rotate(-14 32 24)"/></svg></span>
      </section>

      

      <section className="casa-lead" aria-label="Casa Interior, acompañamiento">
        <div className="casa-lead-universe" aria-hidden="true"><UniverseIcons compact /></div>
        <div className="casa-lead-copy">
          <span className="casa-doodle">bajar el ruido, bajar el ritmo 𖦹</span>
          <p className="section-kicker">CASA INTERIOR · ACOMPAÑAMIENTO ONLINE</p>
          <h2>Casa Interior, <em>con acompañamiento.</em></h2>
          <svg className="doodle-wave" viewBox="0 0 220 18" aria-hidden="true"><path d="M3 10 Q 22 2 42 10 T 82 10 T 122 10 T 162 10 T 217 9" fill="none" stroke="#2f5aa8" strokeWidth="2" strokeLinecap="round"/></svg>
          <p>Para personas con estrés laboral, ansiedad o frustración, que quieren relajarse, bajar el ritmo y aprender a meditar con acompañamiento, a su ritmo.</p>
          <p>Respiración, meditación y ejercicios simples para bajar la ansiedad, quedarte dormida cuando quieres y relajarte. Cada plan es distinto, hecho para ti.</p>
          <p className="casa-lead-detail">Plan personalizado + acompañamiento semanal 45 min + WhatsApp · ES/EN<br/>3 meses $450 USD · 6 meses $800 USD</p>
          <img className="casa-photo-main casa-lead-photo" src="https://lh3.googleusercontent.com/d/1tGYEJ9Cr7NPqCXu_OBr7ykbmsE8OiB6O=w1000" alt="Leyla de la Peña sonriendo" /><span className="casa-doodle casa-hola">hola, soy Leyla ~</span><a className="casa-historia-link" href="/bitacora-sobre-mi">más sobre mi historia →</a><div className="casa-hero-btns"><a className="btn-primary" href="/casa-interior">QUIERO EMPEZAR →</a><a className="btn-ghost" href="/plan">PLAN GRATIS</a></div>
        </div>
      </section>

      <section className="experiences" id="experiences" aria-labelledby="experiences-title">
        <div className="quiet-heading">
          <p className="section-kicker">EXPERIENCIAS</p>
          <h2 id="experiences-title">Servicios, para agendar <svg className="doodle-heart" viewBox="0 0 50 46" aria-hidden="true"><path d="M25 42 C8 28 4 16 12 8 C19 2 25 8 25 14 C25 8 32 2 39 8 C47 16 42 28 25 42Z" fill="none" stroke="#2f5aa8" strokeWidth="2" strokeLinecap="round"/></svg></h2>
        </div>
        <h3 className="other-services">Terapia sensorial · meditación online</h3>
        <div className="offer-list">
          {offers.map((offer) =>
            offer.links.length === 0 ? (
              <article className="offer-row offer-row-static" key={offer.title}>
                <div>
                  <h3>{offer.title}</h3>
                  <p className="offer-summary">{offer.summary}</p>
                </div>
                <SpiralIcon className="offer-spiral" />
              </article>
            ) : (
              <details className="offer-row" key={offer.title}>
                <summary>
                  <span>
                    <span className="offer-title">{offer.title}</span>
                    <span className="offer-summary">{offer.summary}</span>
                  </span>
                  {offer.label ? <span className="offer-label">{offer.label}</span> : <span className="offer-arrow" aria-hidden="true">→</span>}
                </summary>
                <div className="offer-detail-panel">
                  <p>{offer.body}</p>
                  {offer.title === "Meditaciones guiadas" ? <MeditationRecommender lang="es" /> : null}
                  {offer.price ? (
                    <div className="offer-price">
                      <span>SESIÓN</span>
                      <strong>{offer.price}</strong>
                    </div>
                  ) : null}
                  <div className="card-links">
                    {offer.links.map((link) => (
                      <a className={link.href.includes("cal.com") ? "card-link reserve-btn" : "card-link"} href={link.href} key={link.label} target="_blank" rel="noreferrer">
                        {link.label} <span>→</span>
                      </a>
                    ))}
                  </div>
                </div>
              </details>
            )
          )}
        </div>
      </section>


      <section className="subscribe" aria-label="Suscripción a correos">
        <p className="section-kicker">CORREOS</p>
        <h2>Te escribo de vez en cuando.</h2>
        <SubscribeForm lang="es" />
      </section>

      <footer>
        <div className="footer-brand">
          <Image src={logoLeyla} width={352} height={103} alt="Leyla de la Peña" className="footer-logo" />
          <p>A personal universe for self-discovery.</p>
          <p className="nenufar-nota nenufar-footer">hoy camino despacio, observándome, llevando mi casa conmigo como la tortuga, y cuando sube el ruido respiro quieta como el nenúfar sobre el agua, volviendo a mí sin tener que entenderlo todo.</p>
        </div>
        <div className="footer-links">
          <a href="#experiences">EXPERIENCIAS</a>
          <a href="/bitacora-sobre-mi">BITÁCORA</a>
        </div>
        <div className="footer-links">
          <a href="https://www.instagram.com/leyladelap/" target="_blank" rel="noreferrer">INSTAGRAM</a>
          <a href="https://www.threads.com/@leyladelap" target="_blank" rel="noreferrer">THREADS</a>
          <a href="https://open.spotify.com/show/1IOIyOneCAObBoqus3eaj1" target="_blank" rel="noreferrer">SPOTIFY</a>
          <a href="https://www.youtube.com/channel/UC4pfigR03OvVJLAVjJPQZSw" target="_blank" rel="noreferrer">YOUTUBE</a>
          <a href="mailto:universe@leyladelap.com">universe@leyladelap.com</a>
        </div>
        <p className="legal">Este espacio acompaña procesos de exploración personal y no sustituye atención médica ni psicológica.</p>
      </footer>
    <a className="sticky-plan" href="/plan">plan gratis de 7 días →</a></main>
  );
}