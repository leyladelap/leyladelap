import Image from "next/image";
import HomeEditorialHero from "@/components/HomeEditorialHero";
import SubscribeForm from "@/components/SubscribeForm";
import MeditationRecommender from "@/components/MeditationRecommender";
import UniverseIcons from "../UniverseIcons";
import { logoLeyla } from "../logo-leyla";
export const metadata = { title: "Leyla de la Peña | I remind you what your soul already knows", description: "Accompaniment to return to your peace. I remind you what your soul already knows. Free 7-day plan and accompaniment for anxiety, work stress, frustration and grief.", openGraph: { title: "Leyla de la Peña", description: "Accompaniment to return to your peace. I remind you what your soul already knows, ES/EN.", url: "https://leyladelap.com/en", siteName: "Leyla de la Peña", images: [{ url: "https://lh3.googleusercontent.com/d/1Xbfe9bOHQgc2G7fQACwbH9-VG7wogXRQ=w1200", width: 1200, height: 1200, alt: "Leyla de la Peña with her drum" }], locale: "en_US", type: "website" }, twitter: { card: "summary_large_image", title: "Leyla de la Peña", description: "Accompaniment to return to your peace.", images: ["https://lh3.googleusercontent.com/d/1Xbfe9bOHQgc2G7fQACwbH9-VG7wogXRQ=w1200"] } };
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
  ["1qFM4aV09VTWax-MhpuLNDfuJoxp7U2VP","collage-g","back-cream","Accompaniment to return to your peace."],
  ["1Xbfe9bOHQgc2G7fQACwbH9-VG7wogXRQ","collage-h","back-pink","I am the light of God that never fails"],
  ["15Ea273Rk2GFtHTs1ZYSOcKtWkc_EnRHL","collage-i","back-mint","Maybe one day I will explain in words what it feels like to be at peace."],
];
const offers = [
  { title: "Sensory therapy", summary: "Sound bath · tea", label: "MÉRIDA", body: "In-person 1:1 session in Mérida for work stress, anxiety, and a mind that won't stop. Sound bath, gentle stretches, and tea to relax and truly rest. 90 minutes. Package of 4: $200 USD. Payment by bank transfer or cash.", price: "$55 USD", links: [{ label: "book", href: "https://cal.com/leyladelap/terapia-sensorial" }] },
  { title: "Online meditation", summary: "45 minutes · online", label: "ONLINE", body: "Online meditation and breathwork session, 45 minutes, to calm down and return to your rhythm. $25 USD. Payment by bank transfer or cash.", price: "$25 USD", links: [{ label: "book", href: "https://cal.com/leyladelap/meditacion-y-breathwork" }] },
  { title: "Guided meditations", summary: "To listen whenever you need them", label: "SPOTIFY · YOUTUBE", body: "Meditations and reflections to accompany you in audio, whenever you need them.", price: "", links: [{ label: "Listen on Spotify", href: "https://open.spotify.com/show/1IOIyOneCAObBoqus3eaj1" }, { label: "Watch on YouTube", href: "https://www.youtube.com/channel/UC4pfigR03OvVJLAVjJPQZSw" }] },
];
export default function HomeEn() {
  return (
    <main id="top">
      <header className="topbar">
        <a className="brand" href="/en" aria-label="Leyla de la Peña, home">
          <Image src={logoLeyla} width={352} height={103} alt="Leyla de la Peña" priority className="header-logo" />
        </a>
        <nav className="nav" aria-label="Main navigation">
          <a href="#experiences">EXPERIENCES</a>
          <a href="/bitacora-sobre-mi">JOURNAL</a>
        </nav>
        <span className="lang-toggle"><a href="/">ES</a> | <strong>EN</strong></span>
        <a className="nav-cta" href="#experiences">START</a>
      </header>

      <HomeEditorialHero kicker="A PERSONAL UNIVERSE" headline="I remind you what your soul already knows" exploreLabel="Free plan" exploreHref="/en/plan" listenLabel="Listen to meditations" journalLabel="Journal" />

      <section className="recognition" aria-label="Identity">
        <div className="quiet-heading">
          <p className="section-kicker">I REMIND YOU WHAT YOUR SOUL ALREADY KNOWS</p>
          <h2>Accompaniment to return to <em>your peace.</em></h2>
          <p className="quiet-sub">the turtle carries its home with it · the water lily breathes quietly on the water · the spiral returns to you, little by little 𖦹</p>
        </div>
        <div className="casa-lead-copy">
          <img className="casa-photo-main casa-lead-photo" src="https://lh3.googleusercontent.com/d/1tGYEJ9Cr7NPqCXu_OBr7ykbmsE8OiB6O=w1000" alt="Leyla de la Peña smiling" />
          <span className="casa-doodle casa-hola">hi, I am Leyla ~</span>
          <p>after losing my mom, I backpacked through Southeast Asia for almost 2 years, learning to inhabit, choose and build myself along the way.</p>
          <a className="casa-historia-link" href="/bitacora-sobre-mi">more about my story →</a>
        </div>
      </section>

      <section className="free-plan-capture" aria-label="Your free meditation plan">
        <span className="casa-doodle">start free ♡</span>
        <h2>Your free meditation plan</h2>
        <p>A practical door to begin: if you have work stress, anxiety, frustration, grief, or difficulty falling asleep, answer a few questions and receive 7 days, 10 to 15 minutes, step by step for how you feel.</p>
        <form action="/en/plan" method="get">
          <input type="email" name="email" required placeholder="your email" aria-label="Your email" />
          <button type="submit">I want my free plan →</button>
        </form>
      </section>


      <section className="recognition" aria-labelledby="recognition-title-en">
        <div className="quiet-heading">
          <p className="section-kicker">WHO IT IS FOR</p>
          <h2 id="recognition-title-en">For you, if you want to feel at <span className="doodle-circle">peace<svg viewBox="0 0 160 60" aria-hidden="true"><ellipse cx="80" cy="30" rx="74" ry="24" fill="none" stroke="#2f5aa8" strokeWidth="2" transform="rotate(-3 80 30)"/></svg></span> with yourself and your life.</h2>
          <p className="quiet-sub">At your pace, with accompaniment.</p><svg className="doodle-wave" viewBox="0 0 220 18" aria-hidden="true"><path d="M3 10 Q 22 2 42 10 T 82 10 T 122 10 T 162 10 T 217 9" fill="none" stroke="#2f5aa8" strokeWidth="2" strokeLinecap="round"/></svg>
        </div>
        <div className="signal-list">
          {["Sleep peacefully.", "Calm down when everything feels heavy.", "Move through your grief with accompaniment.", "Live with less frustration.", "Choose yourself without guilt.", "Say no and stick to it.", "Live the life you choose."].map((signal, index) => (
            <article className="signal-row" key={signal}><span>0{index + 1}</span><p>{signal}</p></article>
          ))}
        </div>
        <SpiralIcon className="quiet-spiral" />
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

      <section className="casa-lead" aria-label="Casa Interior, accompaniment">
        <div className="casa-lead-universe" aria-hidden="true"><UniverseIcons compact /></div>
        <div className="casa-lead-copy">
          <span className="casa-doodle">lower the noise, slow the pace 𖦹</span>
          <p className="section-kicker">CASA INTERIOR · ONLINE ACCOMPANIMENT</p>
          <h2>Casa Interior, <em>with accompaniment.</em></h2>
          <svg className="doodle-wave" viewBox="0 0 220 18" aria-hidden="true"><path d="M3 10 Q 22 2 42 10 T 82 10 T 122 10 T 162 10 T 217 9" fill="none" stroke="#2f5aa8" strokeWidth="2" strokeLinecap="round"/></svg>
          <p>For people with work stress, anxiety or frustration, who want to relax, slow down, and learn to meditate with accompaniment, at their own pace.</p>
          <p>Breathing, meditation, and simple exercises to lower anxiety, fall asleep when you want, and relax. Every plan is different, made for you.</p>
          <p className="casa-lead-detail">Personalized plan + weekly accompaniment 45 min + WhatsApp · EN/ES<br/>3 months $450 USD · 6 months $800 USD</p>
          <img className="casa-photo-main casa-lead-photo" src="https://lh3.googleusercontent.com/d/1tGYEJ9Cr7NPqCXu_OBr7ykbmsE8OiB6O=w1000" alt="Leyla de la Peña smiling" /><span className="casa-doodle casa-hola">hi, I am Leyla ~</span><a className="casa-historia-link" href="/bitacora-sobre-mi">more about my story →</a><div className="casa-hero-btns"><a className="btn-primary" href="/en/casa-interior">I WANT TO START →</a><a className="btn-ghost" href="/en/plan">FREE PLAN</a></div>
        </div>
      </section>

      <section className="experiences" id="experiences" aria-labelledby="experiences-title-en">
        <div className="quiet-heading">
          <p className="section-kicker">EXPERIENCES</p>
          <h2 id="experiences-title-en">Services, to book <svg className="doodle-heart" viewBox="0 0 50 46" aria-hidden="true"><path d="M25 42 C8 28 4 16 12 8 C19 2 25 8 25 14 C25 8 32 2 39 8 C47 16 42 28 25 42Z" fill="none" stroke="#2f5aa8" strokeWidth="2" strokeLinecap="round"/></svg></h2>
        </div>
        <h3 className="other-services">Sensory therapy · online meditation</h3>
        <div className="offer-list">
          {offers.map((offer) => (
            <details className="offer-row" key={offer.title}>
              <summary>
                <span><span className="offer-title">{offer.title}</span><span className="offer-summary">{offer.summary}</span></span>
                <span className="offer-label">{offer.label}</span>
              </summary>
              <div className="offer-detail-panel">
                <p>{offer.body}</p>
                {offer.title === "Guided meditations" ? <MeditationRecommender lang="en" /> : null}
                {offer.price ? <div className="offer-price"><span>SESSION</span><strong>{offer.price}</strong></div> : null}
                <div className="card-links">
                  {offer.links.map((link) => (
                    <a className={link.href.includes("cal.com") ? "card-link reserve-btn" : "card-link"} href={link.href} key={link.label}>{link.label} <span>→</span></a>
                  ))}
                </div>
              </div>
            </details>
          ))}
          <article className="offer-row offer-row-static"><div><h3>Between versions</h3><p className="offer-summary">In preparation</p></div><SpiralIcon className="offer-spiral" /></article>
        </div>
      </section>

      <section className="subscribe" aria-label="Email subscription">
        <p className="section-kicker">LETTERS</p>
        <h2>I write to you now and then.</h2>
        <SubscribeForm lang="en" />
      </section>

      <footer>
        <div className="footer-brand">
          <Image src={logoLeyla} width={352} height={103} alt="Leyla de la Peña" className="footer-logo" />
          <p>A personal universe for self-discovery.</p>
          <p className="nenufar-nota nenufar-footer">today I walk slowly, observing myself, carrying my home with me like the turtle, and when the noise rises I breathe quietly like the water lily on the water, returning to myself without having to understand everything.</p>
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
    <a className="sticky-plan" href="/en/plan">free 7-day plan →</a></main>
  );
}