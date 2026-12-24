import UniverseIcons from "./UniverseIcons";
import Image from "next/image";
import HomeEditorialHero from "@/components/HomeEditorialHero";

const audienceSignals = [
  "Quieres meditar, pero sola no lo sostienes y tu mente no para.",
  "Estás en un momento de cambio y quieres acompañamiento, no solo información.",
  "Buscas calma y claridad en tu día a día, con un plan hecho para ti y seguimiento real.",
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
    body: "Sesión presencial 1:1 en Mérida para bajar el ruido y descansar de verdad. Baño de sonido con tambor, cuenco, palo de lluvia y maracas, estiramientos suaves de yoga y tecito. Sales más ligera, con la mente quieta y el cuerpo suelto. Martes y jueves, 5:00 a 7:00 pm. 90 minutos, $55 USD. Paquete de 4 sesiones: $200 USD. También puedes regalar una sesión.",
    price: "$55 USD",
    links: [{ label: "Instagram", href: "https://www.instagram.com/leyladelap/" }],
  },
  {
    title: "Meditación y breathwork",
    summary: "Online, en vivo",
    label: "ONLINE",
    body: "Acompañamiento en vivo para respirar, sentir y habitarte, sin tener que entender todo lo que estás viviendo. Todos los días, 5:00 a 8:00 pm, 45 minutos.",
    price: "$25 USD",
    links: [{ label: "Instagram", href: "https://www.instagram.com/leyladelap/" }],
  },
  {
    title: "Tu plan meditativo gratis",
    summary: "Diseñado para ti · a tu ritmo",
    label: "ONLINE",
    body: "Respondes unas preguntas sobre tu momento y yo diseño tu plan meditativo: qué meditar, qué ejercicios hacer y en qué orden. Tú lo sigues a tu ritmo, desde donde estés, con tracker de tus prácticas. gratis.",
    price: "gratis",
    links: [{ label: "Instagram", href: "/plan" }],
  },
  {
    title: "Meditaciones",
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
            src="/logo-primary.png"
            width={180}
            height={110}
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

      <HomeEditorialHero />

      <section className="casa-lead" aria-label="Casa Interior, acompañamiento">
        <div className="casa-lead-photos" aria-hidden="true">
          <img src="https://lh3.googleusercontent.com/d/17KYotlIlBsGbZ68tpzo0twbgf0uda7Uf=w800" alt="" />
          <img src="https://lh3.googleusercontent.com/d/1Xbfe9bOHQgc2G7fQACwbH9-VG7wogXRQ=w800" alt="" />
          <img src="https://lh3.googleusercontent.com/d/1qFM4aV09VTWax-MhpuLNDfuJoxp7U2VP=w800" alt="" />
        </div>
        <div className="casa-lead-copy">
          <span className="casa-doodle">bajar el ruido, bajar el ritmo 𖦹</span>
          <p className="section-kicker">CASA INTERIOR · ACOMPAÑAMIENTO ONLINE</p>
          <h2>Empezar a meditar, <em>acompañada.</em></h2>
          <svg className="doodle-wave" viewBox="0 0 220 18" aria-hidden="true"><path d="M3 10 Q 22 2 42 10 T 82 10 T 122 10 T 162 10 T 217 9" fill="none" stroke="#2f5aa8" strokeWidth="2" strokeLinecap="round"/></svg>
          <p>Herramientas y técnicas para encontrar el momento presente y reconectar contigo. Cada plan es distinto, hecho para ti.</p>
          <p className="casa-lead-detail">Plan personalizado + acompañamiento semanal 45 min + WhatsApp · ES/EN<br/>3 meses $450 USD · 6 meses $800 USD</p>
          <a className="casa-lead-cta" href="/casa-interior">quiero empezar →</a>
        </div>
      </section>

      <section className="free-plan-capture" aria-label="Tu plan meditativo gratis">
        <span className="casa-doodle">empieza gratis ♡</span>
        <h2>Tu plan meditativo gratis</h2>
        <p>7 días, prácticas de 10 a 15 minutos para principiantes, armado según tus respuestas. Déjame tu correo y empieza.</p>
        <form action="/plan" method="get">
          <input type="email" name="email" required placeholder="tu correo" aria-label="Tu correo" />
          <button type="submit">quiero mi plan gratis →</button>
        </form>
      </section>

      <section className="recognition" aria-labelledby="recognition-title">
        <div className="quiet-heading">
          <p className="section-kicker">PARA QUIÉN ES</p>
          <h2 id="recognition-title">Para ti, si algo está <span className="doodle-circle">cambiando<svg viewBox="0 0 160 60" aria-hidden="true"><ellipse cx="80" cy="30" rx="74" ry="24" fill="none" stroke="#2f5aa8" strokeWidth="2" transform="rotate(-3 80 30)"/></svg></span>.</h2>
          <p className="quiet-sub">Un espacio para sentir sin tener que entenderlo todo.</p><svg className="doodle-wave" viewBox="0 0 220 18" aria-hidden="true"><path d="M3 10 Q 22 2 42 10 T 82 10 T 122 10 T 162 10 T 217 9" fill="none" stroke="#2f5aa8" strokeWidth="2" strokeLinecap="round"/></svg>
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

      <section className="experiences" id="experiences" aria-labelledby="experiences-title">
        <div className="quiet-heading">
          <p className="section-kicker">EXPERIENCIAS</p>
          <p className="studies-line">Con técnicas aprendidas en India, Tailandia y Japón, de yoga, meditación y sonido.</p>
          <h2 id="experiences-title">Cómo puedes empezar <svg className="doodle-heart" viewBox="0 0 50 46" aria-hidden="true"><path d="M25 42 C8 28 4 16 12 8 C19 2 25 8 25 14 C25 8 32 2 39 8 C47 16 42 28 25 42Z" fill="none" stroke="#2f5aa8" strokeWidth="2" strokeLinecap="round"/></svg></h2>
        </div>
        <article className="casa-hero">
          <span className="casa-hero-doodle">el protagonista ♡</span>
          <p className="section-kicker">CASA INTERIOR · <span className="offer-label">ONLINE</span></p>
          <h3>Empezar a meditar, acompañada.</h3>
          <p>Herramientas y técnicas para encontrar el momento presente y reconectar contigo. Bajar el ruido, bajar el ritmo. Cada plan es distinto, hecho para ti.</p>
          <ul>
            <li>Tu <strong>plan personalizado</strong></li>
            <li><strong>1 acompañamiento semanal</strong> online, 45 min · ES/EN</li>
            <li><strong>Seguimiento por WhatsApp</strong></li>
            <li><strong>Tracker de tus prácticas</strong></li>
          </ul>
          <div className="casa-hero-prices"><span>3 meses <strong>$450 USD</strong></span><span>6 meses <strong>$800 USD</strong></span></div>
          <a className="casa-lead-cta" href="/casa-interior">quiero empezar →</a>
        </article>
        <h3 className="other-services">Otros servicios</h3>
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
                  {offer.price ? (
                    <div className="offer-price">
                      <span>SESIÓN</span>
                      <strong>{offer.price}</strong>
                    </div>
                  ) : null}
                  <div className="card-links">
                    {offer.links.map((link) => (
                      <a className="card-link" href={link.href} key={link.label} target="_blank" rel="noreferrer">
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


      <section className="photo-collage" aria-label="Collage de fotos">
        <div className="collage-grid">
          <div className="flip collage-a" tabIndex={0}><div className="flip-inner"><div className="flip-front"><img src="https://lh3.googleusercontent.com/d/17KYotlIlBsGbZ68tpzo0twbgf0uda7Uf=w800" alt="Ganesha" loading="lazy" /></div><div className="flip-back back-mint"><p>Todo esta bien, aquí y ahora.</p></div></div></div>
          <div className="flip collage-d" tabIndex={0}><div className="flip-inner"><div className="flip-front"><img src="https://lh3.googleusercontent.com/d/17GsXn-9c-0SYKGJq504DZDKk7hdvOuye=w800" alt="Leyla" loading="lazy" /></div><div className="flip-back back-blue"><p>Hoy me siento super en paz.</p></div></div></div>
          <div className="flip collage-b" tabIndex={0}><div className="flip-inner"><div className="flip-front"><img src="https://lh3.googleusercontent.com/d/1k_PMAUi6HjKZQZDLG95KnSycyIXs9r9l=w800" alt="Figura sobre un nenúfar rosa" loading="lazy" /></div><div className="flip-back back-cream"><p>en la calma y el silencio se encuentran las respuestas</p></div></div></div>
          <div className="flip collage-e" tabIndex={0}><div className="flip-inner"><div className="flip-front"><img src="https://lh3.googleusercontent.com/d/1IxDR2o8WsEniy-DL9yGgAqXMF3-5jp0D=w800" alt="Leyla con los brazos abiertos" loading="lazy" /></div><div className="flip-back back-pink"><p>vivir despacio y respirar</p></div></div></div>
          <div className="flip collage-c" tabIndex={0}><div className="flip-inner"><div className="flip-front"><img src="https://lh3.googleusercontent.com/d/1z2r0miHhQASycTdSnInxOyMWG8dt-46k=w800" alt="Arte de yoga" loading="lazy" /></div><div className="flip-back back-mint"><p>Buscas calma y claridad en tu día a día, con un plan hecho para ti y seguimiento real.</p></div></div></div>
          <div className="flip collage-f" tabIndex={0}><div className="flip-inner"><div className="flip-front"><img src="https://lh3.googleusercontent.com/d/1zSrU4Tr_Wvu2TUtwCw1CyhD6cMuM8evp=w800" alt="Mano de Leyla en mudra" loading="lazy" /></div><div className="flip-back back-blue"><p>No tienes que entender lo que estás viviendo para merecer compañía mientras lo atraviesas</p></div></div></div>
          <div className="flip collage-g" tabIndex={0}><div className="flip-inner"><div className="flip-front"><img src="https://lh3.googleusercontent.com/d/1qFM4aV09VTWax-MhpuLNDfuJoxp7U2VP=w800" alt="Nenúfar en el agua" loading="lazy" /></div><div className="flip-back back-cream"><p>habitarte, elegirte, construir.</p></div></div></div>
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

      

      <section className="subscribe" aria-label="Suscripción a correos">
        <p className="section-kicker">CORREOS</p>
        <h2>Te escribo de vez en cuando, sin ruido.</h2>
        <form action="mailto:universe@leyladelap.com" method="post" encType="text/plain">
          <input type="email" name="correo" required placeholder="tu correo" aria-label="Tu correo" />
          <button type="submit">suscribirme</button>
        </form>
      </section>

      <footer>
        <div className="footer-brand">
          <Image src="/logo-primary.png" width={190} height={115} alt="Leyla de la Peña" className="footer-logo" />
          <p>A personal universe for self-discovery.</p>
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
    </main>
  );
}
