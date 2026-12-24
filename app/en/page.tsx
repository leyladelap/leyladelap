import Image from "next/image";
import HomeEditorialHero from "@/components/HomeEditorialHero";
import UniverseIcons from "../UniverseIcons";
export const metadata = { title: "Leyla de la Peña | inhabit yourself, choose yourself, build", description: "Online meditation and breathwork accompaniment, in English or Spanish. Casa Interior, sensory therapy in Mérida, and a free 7-day meditation plan." };
function SpiralIcon({ className = "" }: { className?: string }) {
  return (<svg className={className} viewBox="0 0 60 60" aria-hidden="true"><path d="M30 30 m0 -3 a3 3 0 0 1 3 3 a6 6 0 0 1 -6 6 a10 10 0 0 1 -10 -10 a15 15 0 0 1 15 -15 a21 21 0 0 1 21 21" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /><circle cx="55" cy="52" r="2" fill="#E8A0B4" /></svg>);
}
const collage = [
  ["17KYotlIlBsGbZ68tpzo0twbgf0uda7Uf","collage-a","back-mint","Everything is fine, here and now."],
  ["17GsXn-9c-0SYKGJq504DZDKk7hdvOuye","collage-d","back-blue","Today I feel super at peace."],
  ["1k_PMAUi6HjKZQZDLG95KnSycyIXs9r9l","collage-b","back-cream","in calm and silence, the answers are found"],
  ["1IxDR2o8WsEniy-DL9yGgAqXMF3-5jp0D","collage-e","back-pink","live slowly and breathe"],
  ["1z2r0miHhQASycTdSnInxOyMWG8dt-46k","collage-c","back-mint","When you want to take a small step and choose yourself."],
  ["1zSrU4Tr_Wvu2TUtwCw1CyhD6cMuM8evp","collage-f","back-blue","You do not have to understand what you are living to deserve company while you go through it"],
  ["1qFM4aV09VTWax-MhpuLNDfuJoxp7U2VP","collage-g","back-cream","inhabit yourself, choose yourself, build."],
  ["1Xbfe9bOHQgc2G7fQACwbH9-VG7wogXRQ","collage-h","back-pink","I am the light of God that never fails"],
  ["15Ea273Rk2GFtHTs1ZYSOcKtWkc_EnRHL","collage-i","back-mint","Maybe one day I will explain in words what it feels like to be at peace."],
];
const offers = [
  { title: "Sensory therapy", summary: "Sound bath · tea", label: "MÉRIDA", body: "In-person 1:1 session in Mérida to turn down the noise and truly rest. Sound bath with drum, singing bowl, rain stick and maracas, gentle yoga stretches, and tea. You leave lighter, with a quieter mind and a looser body. Tuesdays and Thursdays, 5:00 to 7:00 pm. 90 minutes, $55 USD. Package of 4 sessions: $200 USD. You can also gift a session.", price: "$55 USD", links: [{ label: "Instagram", href: "https://www.instagram.com/leyladelap/" }] },
  { title: "Meditation and breathwork", summary: "Online, live", label: "ONLINE", body: "Live accompaniment to breathe, feel, and inhabit yourself, without having to understand everything you are living. Every day, 5:00 to 8:00 pm (Mérida time), 45 minutes, in English or Spanish.", price: "$25 USD", links: [{ label: "Instagram", href: "https://www.instagram.com/leyladelap/" }] },
  { title: "Your free meditation plan", summary: "7 days · at your own pace", label: "ONLINE", body: "Answer a few questions about where you are and build your 7-day plan, with 10 to 15 minute daily practices for beginners and a tracker for your practices. Free.", price: "free", links: [{ label: "Make my free plan", href: "/en/plan" }] },
  { title: "Meditations", summary: "To listen whenever you need them", label: "SPOTIFY · YOUTUBE", body: "Meditations and reflections to accompany you in audio, whenever you need them.", price: "", links: [{ label: "Listen on Spotify", href: "https://open.spotify.com/show/1IOIyOneCAObBoqus3eaj1" }, { label: "Watch on YouTube", href: "https://www.youtube.com/channel/UC4pfigR03OvVJLAVjJPQZSw" }] },
];
export default function HomeEn() {
  return (
    <main id="top">
      <header className="topbar">
        <a className="brand" href="/en" aria-label="Leyla de la Peña, home">
          <Image src="/logo-primary.png" width={180} height={110} alt="Leyla de la Peña" priority className="header-logo" />
        </a>
        <nav className="nav" aria-label="Main navigation">
          <a href="#experiences">EXPERIENCES</a>
          <a href="/bitacora-sobre-mi">JOURNAL</a>
        </nav>
        <span className="lang-toggle"><a href="/">ES</a> | <strong>EN</strong></span>
        <a className="nav-cta" href="#experiences">START</a>
      </header>

      <HomeEditorialHero kicker="A PERSONAL UNIVERSE" headline="inhabit yourself, choose yourself, build." exploreLabel="Explore experiences" listenLabel="Listen to meditations" />

      <section className="casa-lead" aria-label="Casa Interior, accompaniment">
        <div className="casa-lead-photos" aria-hidden="true">
          <img src="https://lh3.googleusercontent.com/d/17KYotlIlBsGbZ68tpzo0twbgf0uda7Uf=w800" alt="" />
          <img src="https://lh3.googleusercontent.com/d/1Xbfe9bOHQgc2G7fQACwbH9-VG7wogXRQ=w800" alt="" />
          <img src="https://lh3.googleusercontent.com/d/1qFM4aV09VTWax-MhpuLNDfuJoxp7U2VP=w800" alt="" />
        </div>
        <div className="casa-lead-copy">
          <span className="casa-doodle">lower the noise, slow the pace 𖦹</span>
          <p className="section-kicker">CASA INTERIOR · ONLINE ACCOMPANIMENT</p>
          <h2>Starting to meditate, <em>accompanied.</em></h2>
          <svg className="doodle-wave" viewBox="0 0 220 18" aria-hidden="true"><path d="M3 10 Q 22 2 42 10 T 82 10 T 122 10 T 162 10 T 217 9" fill="none" stroke="#2f5aa8" strokeWidth="2" strokeLinecap="round"/></svg>
          <p>Tools and techniques to find the present moment and reconnect with yourself. Every plan is different, made for you.</p>
          <p className="casa-lead-detail">Personalized plan + weekly accompaniment 45 min + WhatsApp · EN/ES<br/>3 months $450 USD · 6 months $800 USD</p>
          <a className="casa-lead-cta" href="/en/casa-interior">I want to start →</a>
        </div>
      </section>

      <section className="free-plan-capture" aria-label="Your free meditation plan">
        <span className="casa-doodle">start free ♡</span>
        <h2>Your free meditation plan</h2>
        <p>7 days, 10 to 15 minute practices for beginners, built from your answers. Leave your email and begin.</p>
        <form action="/en/plan" method="get">
          <input type="email" name="email" required placeholder="your email" aria-label="Your email" />
          <button type="submit">I want my free plan →</button>
        </form>
      </section>

      <section className="recognition" aria-labelledby="recognition-title-en">
        <div className="quiet-heading">
          <p className="section-kicker">WHO IT IS FOR</p>
          <h2 id="recognition-title-en">For you, if something is <span className="doodle-circle">changing<svg viewBox="0 0 160 60" aria-hidden="true"><ellipse cx="80" cy="30" rx="74" ry="24" fill="none" stroke="#2f5aa8" strokeWidth="2" transform="rotate(-3 80 30)"/></svg></span>.</h2>
          <p className="quiet-sub">A space to feel, without having to understand it all.</p><svg className="doodle-wave" viewBox="0 0 220 18" aria-hidden="true"><path d="M3 10 Q 22 2 42 10 T 82 10 T 122 10 T 162 10 T 217 9" fill="none" stroke="#2f5aa8" strokeWidth="2" strokeLinecap="round"/></svg>
        </div>
        <div className="signal-list">
          {["When you feel a lot and your mind will not stop.", "When you do not know what comes next and you need a rest from yourself.", "When you want to take a small step and choose yourself."].map((signal, index) => (
            <article className="signal-row" key={signal}><span>0{index + 1}</span><p>{signal}</p></article>
          ))}
        </div>
        <SpiralIcon className="quiet-spiral" />
      </section>

      <section className="experiences" id="experiences" aria-labelledby="experiences-title-en">
        <div className="quiet-heading">
          <p className="section-kicker">EXPERIENCES</p>
          <p className="studies-line">With techniques learned in India, Thailand, and Japan, in yoga, meditation, and sound.</p>
          <h2 id="experiences-title-en">How you can start <svg className="doodle-heart" viewBox="0 0 50 46" aria-hidden="true"><path d="M25 42 C8 28 4 16 12 8 C19 2 25 8 25 14 C25 8 32 2 39 8 C47 16 42 28 25 42Z" fill="none" stroke="#2f5aa8" strokeWidth="2" strokeLinecap="round"/></svg></h2>
        </div>
        <article className="casa-hero">
          <span className="casa-hero-doodle">the main one ♡</span>
          <p className="section-kicker">CASA INTERIOR · <span className="offer-label">ONLINE</span></p>
          <h3>Starting to meditate, accompanied.</h3>
          <p>Tools and techniques to find the present moment and reconnect with yourself. Lower the noise, slow the pace. Every plan is different, made for you.</p>
          <ul>
            <li>Your <strong>personalized plan</strong></li>
            <li><strong>One weekly accompaniment</strong> online, 45 min · EN/ES</li>
            <li><strong>WhatsApp follow-up</strong></li>
            <li><strong>Tracker for your practices</strong></li>
          </ul>
          <div className="casa-hero-prices"><span>3 months <strong>$450 USD</strong></span><span>6 months <strong>$800 USD</strong></span></div>
          <a className="casa-lead-cta" href="/en/casa-interior">I want to start →</a>
        </article>
        <h3 className="other-services">Other services</h3>
        <div className="offer-list">
          {offers.map((offer) => (
            <details className="offer-row" key={offer.title}>
              <summary>
                <span><span className="offer-title">{offer.title}</span><span className="offer-summary">{offer.summary}</span></span>
                <span className="offer-label">{offer.label}</span>
              </summary>
              <div className="offer-detail-panel">
                <p>{offer.body}</p>
                {offer.price ? <div className="offer-price"><span>SESSION</span><strong>{offer.price}</strong></div> : null}
                <div className="card-links">
                  {offer.links.map((link) => (
                    <a className="card-link" href={link.href} key={link.label}>{link.label} <span>→</span></a>
                  ))}
                </div>
              </div>
            </details>
          ))}
          <article className="offer-row offer-row-static"><div><h3>Between versions</h3><p className="offer-summary">In preparation</p></div><SpiralIcon className="offer-spiral" /></article>
        </div>
      </section>

      <section className="photo-collage" aria-label="Photo collage">
        <div className="collage-grid">
          {collage.map(([id, cls, back, phrase]) => (
            <div className={`flip ${cls}`} tabIndex={0} key={id}><div className="flip-inner"><div className="flip-front"><img src={`https://lh3.googleusercontent.com/d/${id}=w800`} alt="" loading="lazy" /></div><div className={`flip-back ${back}`}><p>{phrase}</p></div></div></div>
          ))}
        </div>
        <svg className="doodle-arrow collage-arrow" viewBox="0 0 220 60" aria-hidden="true"><path d="M4 48 Q 80 8 150 34 T 212 14 M196 10 L213 13 L205 29" fill="none" stroke="#2f5aa8" strokeWidth="2" strokeLinecap="round"/></svg>
      </section>


      <section className="about-door" aria-labelledby="about-title-en">
        <UniverseIcons />
        <p className="section-kicker" id="about-title-en">JOURNAL ABOUT ME</p>
        <span className="about-enter-wrap"><a className="about-enter" href="/bitacora-sobre-mi">enter my universe →</a><svg className="planet-icon" viewBox="0 0 64 44" aria-hidden="true"><circle cx="32" cy="22" r="13" fill="#d9e6f2" stroke="#5b7fa6" strokeWidth="1.8"/><path d="M20 18 Q32 23 44 18 M20 26 Q32 31 44 26" fill="none" stroke="#5b7fa6" strokeWidth="1.6" strokeLinecap="round"/><ellipse cx="32" cy="24" rx="29" ry="8" fill="none" stroke="#5b7fa6" strokeWidth="1.8" transform="rotate(-14 32 24)"/></svg></span>
      </section>

      <section className="subscribe" aria-label="Email subscription">
        <p className="section-kicker">LETTERS</p>
        <h2>I write to you now and then, without noise.</h2>
        <form action="mailto:universe@leyladelap.com" method="post" encType="text/plain">
          <input type="email" name="email" required placeholder="your email" aria-label="Your email" />
          <button type="submit">subscribe</button>
        </form>
      </section>

      <footer>
        <div className="footer-brand">
          <Image src="/logo-primary.png" width={190} height={115} alt="Leyla de la Peña" className="footer-logo" />
          <p>A personal universe for self-discovery.</p>
        </div>
        <div className="footer-links">
          <a href="#experiences">EXPERIENCES</a>
          <a href="/bitacora-sobre-mi">JOURNAL</a>
          <span className="lang-toggle"><a href="/">ES</a> | <strong>EN</strong></span>
        </div>
        <div className="footer-links">
          <a href="https://www.instagram.com/leyladelap/" target="_blank" rel="noreferrer">INSTAGRAM</a>
          <a href="https://www.threads.com/@leyladelap" target="_blank" rel="noreferrer">THREADS</a>
          <a href="https://open.spotify.com/show/1IOIyOneCAObBoqus3eaj1" target="_blank" rel="noreferrer">SPOTIFY</a>
          <a href="https://www.youtube.com/channel/UC4pfigR03OvVJLAVjJPQZSw" target="_blank" rel="noreferrer">YOUTUBE</a>
          <a href="mailto:universe@leyladelap.com">universe@leyladelap.com</a>
        </div>
        <p className="legal">This space accompanies personal exploration processes and does not replace medical or psychological care.</p>
      </footer>
    </main>
  );
}
