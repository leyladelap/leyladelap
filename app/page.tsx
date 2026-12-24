import Image from "next/image";
import HomeEditorialHero from "@/components/HomeEditorialHero";

const audienceSignals = [
  "Cuando sientes mucho y tu mente no para.",
  "Cuando no sabes qué sigue y necesitas descansar de ti.",
  "Cuando quieres dar un pequeño paso y elegirte.",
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
    label: "",
    body: "Un espacio para contemplar. Baño de sonido con tambor, cuenco, palo de lluvia y maracas, estiramientos suaves de yoga y un tecito.",
    price: "$1,000",
    links: [{ label: "Instagram", href: "https://www.instagram.com/leyladelap/" }],
  },
  {
    title: "Yoga 1:1 y grupal",
    summary: "Presencial en Mérida",
    label: "MÉRIDA",
    body: "Hatha y Yin, una herramienta que a mí me ha guiado hacia la paz interior que habita en todos nosotros. Para ti que estás en tu proceso, para observarte con amor y disfrutar de la presencia.",
    price: "",
    links: [{ label: "Instagram", href: "https://www.instagram.com/leyladelap/" }],
  },
  {
    title: "Meditación y breathwork",
    summary: "Online, en vivo",
    label: "ONLINE",
    body: "Clases en vivo para respirar, sentir y habitarte, sin tener que entender todo lo que estás viviendo. Un espacio para sentir sin tener que entender.",
    price: "",
    links: [{ label: "Instagram", href: "https://www.instagram.com/leyladelap/" }],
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
          <a href="#bitacora">BITÁCORA</a>
        </nav>
        <a className="nav-cta" href="#experiences">EMPEZAR</a>
      </header>

      <HomeEditorialHero />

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
          <h2 id="experiences-title">Cómo puedes empezar <svg className="doodle-heart" viewBox="0 0 50 46" aria-hidden="true"><path d="M25 42 C8 28 4 16 12 8 C19 2 25 8 25 14 C25 8 32 2 39 8 C47 16 42 28 25 42Z" fill="none" stroke="#2f5aa8" strokeWidth="2" strokeLinecap="round"/></svg></h2>
        </div>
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
          <div className="flip collage-c" tabIndex={0}><div className="flip-inner"><div className="flip-front"><img src="https://lh3.googleusercontent.com/d/1z2r0miHhQASycTdSnInxOyMWG8dt-46k=w800" alt="Arte de yoga" loading="lazy" /></div><div className="flip-back back-mint"><p>Cuando quieres dar un pequeño paso y elegirte.</p></div></div></div>
          <div className="flip collage-f" tabIndex={0}><div className="flip-inner"><div className="flip-front"><img src="https://lh3.googleusercontent.com/d/1zSrU4Tr_Wvu2TUtwCw1CyhD6cMuM8evp=w800" alt="Mano de Leyla en mudra" loading="lazy" /></div><div className="flip-back back-blue"><p>No tienes que entender lo que estás viviendo para merecer compañía mientras lo atraviesas</p></div></div></div>
          <div className="flip collage-g" tabIndex={0}><div className="flip-inner"><div className="flip-front"><img src="https://lh3.googleusercontent.com/d/1qFM4aV09VTWax-MhpuLNDfuJoxp7U2VP=w800" alt="Nenúfar en el agua" loading="lazy" /></div><div className="flip-back back-cream"><p>habitarte, elegirte, construir.</p></div></div></div>
          <div className="flip collage-h" tabIndex={0}><div className="flip-inner"><div className="flip-front"><img src="https://lh3.googleusercontent.com/d/1Xbfe9bOHQgc2G7fQACwbH9-VG7wogXRQ=w800" alt="Leyla con su tambor" loading="lazy" /></div><div className="flip-back back-pink"><p>Yo soy la luz de Dios que nunca falla</p></div></div></div>
          <div className="flip collage-i" tabIndex={0}><div className="flip-inner"><div className="flip-front"><img src="https://lh3.googleusercontent.com/d/15Ea273Rk2GFtHTs1ZYSOcKtWkc_EnRHL=w800" alt="Caparazón de tortuga" loading="lazy" /></div><div className="flip-back back-mint"><p>Quiza algún día logre explicar con palabras lo que se siente estar en paz.</p></div></div></div>
        </div>
        <svg className="doodle-arrow collage-arrow" viewBox="0 0 220 60" aria-hidden="true"><path d="M4 48 Q 80 8 150 34 T 212 14 M196 10 L213 13 L205 29" fill="none" stroke="#2f5aa8" strokeWidth="2" strokeLinecap="round"/></svg>
      </section>

      <section className="about-door" aria-labelledby="about-title">
        <svg className="universe-icons" viewBox="0 0 1000 320" preserveAspectRatio="none" aria-hidden="true">
          <g fill="none" stroke="#5b7fa6" strokeWidth="2" strokeLinecap="round">
            <path d="M90 60 l4 14 14 4 -14 4 -4 14 -4 -14 -14 -4 14 -4 Z" fill="#f2d38a" stroke="#d9a94a"/>
            <path d="M880 50 l3 11 11 3 -11 3 -3 11 -3 -11 -11 -3 11 -3 Z" fill="#f2d38a" stroke="#d9a94a"/>
            <path d="M760 240 l3 10 10 3 -10 3 -3 10 -3 -10 -10 -3 10 -3 Z" fill="#f2d38a" stroke="#d9a94a"/>
            <path d="M180 250 a26 26 0 1 0 18 -44 a20 20 0 1 1 -18 44 Z"/>
            <circle cx="300" cy="70" r="4" fill="#f2d38a" stroke="none"/><circle cx="680" cy="60" r="3" fill="#5b7fa6" stroke="none"/>
            <circle cx="120" cy="170" r="3" fill="#5b7fa6" stroke="none"/><circle cx="920" cy="180" r="4" fill="#f2d38a" stroke="none"/>
            <circle cx="420" cy="46" r="2.5" fill="#5b7fa6" stroke="none"/><circle cx="560" cy="270" r="3" fill="#f2d38a" stroke="none"/>
            <path d="M820 130 m-2 0 a2 2 0 1 1 4 0 a6 6 0 1 1 -12 0 a11 11 0 1 1 22 0"/>
            <path d="M240 120 q14 -10 28 0 q14 10 28 0"/>
            <path d="M640 150 q12 -9 24 0 q12 9 24 0"/>
            <path d="M70 290 C 160 250, 220 300, 300 262 M300 262 l-14 -1 M300 262 l-4 13"/>
            <circle cx="500" cy="40" r="10"/><ellipse cx="500" cy="42" rx="24" ry="6" transform="rotate(-14 500 42)"/>
          </g>
        </svg>
        
        <p className="section-kicker">BITÁCORA SOBRE MÍ</p>
        <span className="about-enter-wrap"><a className="about-enter" href="/bitacora-sobre-mi">entrar a mi universo →</a><svg className="planet-icon" viewBox="0 0 64 44" aria-hidden="true"><circle cx="32" cy="22" r="13" fill="#d9e6f2" stroke="#5b7fa6" strokeWidth="1.8"/><path d="M20 18 Q32 23 44 18 M20 26 Q32 31 44 26" fill="none" stroke="#5b7fa6" strokeWidth="1.6" strokeLinecap="round"/><ellipse cx="32" cy="24" rx="29" ry="8" fill="none" stroke="#5b7fa6" strokeWidth="1.8" transform="rotate(-14 32 24)"/></svg></span>
      </section>

      <section className="bitacora" id="bitacora" aria-labelledby="bitacora-title">
        <div className="quiet-heading">
          <p className="section-kicker">BITÁCORA</p>
          <h2 id="bitacora-title">Escribo para observar lo que voy viviendo.</h2>
          <p className="quiet-sub">Pensamientos, preguntas y escenas cotidianas, sin tener que entenderlo todo.</p>
        </div>
        <div className="bitacora-list">
          <article className="bitacora-entry">
            <span className="bitacora-date">PRIMERA ENTRADA</span>
            <p className="bitacora-hand">pronto, en mis palabras</p>
          </article>
        </div>
        <SpiralIcon className="quiet-spiral" />
      </section>

      <footer>
        <div className="footer-brand">
          <Image src="/logo-primary.png" width={190} height={115} alt="Leyla de la Peña" className="footer-logo" />
          <p>A personal universe for self-discovery.</p>
        </div>
        <div className="footer-links">
          <a href="#experiences">EXPERIENCIAS</a>
          <a href="#bitacora">BITÁCORA</a>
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
