import Image from "next/image";
export const metadata = { title: "Leyla de la Peña | inhabit yourself, choose yourself, build", description: "Online meditation and breathwork accompaniment, in English or Spanish. Casa Interior, sensory therapy in Mérida, and a free 7-day meditation plan." };
const offers = [
  { title: "Casa Interior", summary: "Plan + weekly accompaniment + WhatsApp · 3 and 6 months", label: "ONLINE", body: "For a real transformation, not one-off sessions. Includes your personalized meditation plan, one weekly 45-minute online accompaniment with me, WhatsApp follow-up, questions and exercises between sessions, and a tracker for your practices. In English or Spanish. 3 months: $450 USD. 6 months: $800 USD.", price: "$25 USD", links: [{ label: "Start here", href: "/en/casa-interior" }] },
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

      <section className="casa-lead" style={{ paddingTop: 170 }} aria-label="Introduction">
        <p className="section-kicker">A PERSONAL UNIVERSE</p>
        <h2 style={{ fontStyle: "italic", fontWeight: 400 }}>inhabit yourself, choose yourself, build.</h2>
        <p>A space to feel, without having to understand it all.</p>
        <p className="casa-lead-detail"><a href="#experiences">Explore experiences</a> · <a href="https://open.spotify.com/show/1IOIyOneCAObBoqus3eaj1" target="_blank" rel="noreferrer">Listen to meditations</a></p>
      </section>

      <section className="casa-lead" aria-label="Casa Interior, accompaniment">
        <p className="section-kicker">CASA INTERIOR · ONLINE ACCOMPANIMENT</p>
        <h2>Starting to meditate, accompanied.</h2>
        <p>Less mental noise. More calm, more clarity, and more capacity to choose yourself in your everyday life. In Casa Interior you get your personalized meditation plan, one weekly live accompaniment with me, and WhatsApp follow-up, designed so the practice stays in your life, not only in the accompaniment.</p>
        <p className="casa-lead-detail">1:1 online accompaniment, 45 minutes, in English or Spanish · $25 USD per accompaniment · 3 months $450 USD · 6 months $800 USD</p>
        <a className="casa-lead-cta" href="/en/casa-interior">I want to start →</a>
      </section>

      <section className="recognition" aria-labelledby="recognition-title-en">
        <div className="quiet-heading">
          <p className="section-kicker">WHO IT IS FOR</p>
          <h2 id="recognition-title-en">For you, if something is changing.</h2>
          <p className="quiet-sub">A space to feel, without having to understand it all.</p>
        </div>
        <div className="signal-list">
          {["When you feel a lot and your mind will not stop.", "When you do not know what comes next and you need a rest from yourself.", "When you want to take a small step and choose yourself."].map((signal, index) => (
            <article className="signal-row" key={signal}><span>0{index + 1}</span><p>{signal}</p></article>
          ))}
        </div>
      </section>

      <section className="experiences" id="experiences" aria-labelledby="experiences-title-en">
        <div className="quiet-heading">
          <p className="section-kicker">EXPERIENCES</p>
          <p className="studies-line">With techniques learned in India, Thailand, and Japan, in yoga, meditation, and sound.</p>
          <h2 id="experiences-title-en">How you can start</h2>
        </div>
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
        </div>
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
