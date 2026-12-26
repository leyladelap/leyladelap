export const metadata = { title: "Casa Interior | Leyla de la Peña", description: "Online accompaniment for anxiety, work stress, frustration, grief, and not sleeping well. Meditation to relax and slow down, 3 and 6 months.", openGraph: { title: "Casa Interior | Leyla de la Peña", description: "Starting to meditate, with accompaniment. For anxiety, work stress, frustration, and grief.", url: "https://leyladelap.com/en/casa-interior", siteName: "Leyla de la Peña", images: [{ url: "https://lh3.googleusercontent.com/d/1Xbfe9bOHQgc2G7fQACwbH9-VG7wogXRQ=w1200", width: 1200, height: 1200, alt: "Leyla de la Peña with her drum" }], locale: "en_US", type: "website" }, twitter: { card: "summary_large_image", title: "Casa Interior | Leyla de la Peña", description: "Starting to meditate, with accompaniment.", images: ["https://lh3.googleusercontent.com/d/1Xbfe9bOHQgc2G7fQACwbH9-VG7wogXRQ=w1200"] } };
const reviews = [
  "When it ended I felt very calm, I was surprised, actually even my confidence went up at times and I laughed and I felt really good.",
  "I love the accompaniment because you give the tools so I can use them on my own.",
  "It is a space to let go of every outside worry, you don't know how much I enjoy it.",
  "I feel very light and I have been more aware of my breathing these past few days.",
  "It is something I want to keep implementing in my daily life, but accompanied too because the times I have gone with you, you teach me so much.",
  "It's very dynamic that you give me activities, drawing, writing, letting me express myself. I feel it is a space where I can open up completely, I feel in trust.",
  "The best minutes of my day. And the voice mega beautiful and sweet.",
];
export default function CasaInteriorEn() {
  return <main className="casa-page">
    <a className="casa-back" href="/en">← leyladelap.com</a>{" "}
    <span className="lang-toggle"><a href="/casa-interior">ES</a> | <strong>EN</strong></span>
    <p className="section-kicker">CASA INTERIOR · ONLINE ACCOMPANIMENT</p>
    <h1>Starting to meditate, with accompaniment.</h1>
    <span className="casa-doodle">embodiment, choose yourself, build. 𖦹</span><div className="casa-hero-organic"><span className="casa-star" aria-hidden="true">☆</span><img className="casa-photo-main" src="https://lh3.googleusercontent.com/d/1tGYEJ9Cr7NPqCXu_OBr7ykbmsE8OiB6O=w1000" alt="Leyla de la Peña smiling" /><span className="casa-doodle casa-hola">hi, I am Leyla ~</span><p className="casa-historia-corta">after losing my mom, I backpacked through Southeast Asia for almost 2 years, learning embodiment, choosing myself, and building myself along the way.</p><a className="casa-historia-link" href="/bitacora-sobre-mi">more about my story →</a><div className="casa-hero-btns"><a className="btn-primary" href="#prices">I WANT TO START →</a><a className="btn-ghost" href="/en/plan">FREE PLAN</a></div></div><p className="casa-intro">For anxiety, work stress, frustration, grief, or not sleeping well. Personalized plan + weekly accompaniment with me + WhatsApp.</p>
    <section><h2>What can it help you move through?</h2><p>Anxiety, work stress, frustration, grief, a mind that will not stop, not sleeping well.</p><p>A space to breathe, relax, and come back to yourself, little by little.</p></section>
    <section><h2>Your monthly plan, chosen for you</h2><p>From a wide bank of tools, I choose for you based on your answers and where you are.</p><p>Each activity explained step by step, with tracker and WhatsApp follow-up. It accompanies; it does not replace therapy.</p></section>
    <section><h2>How it works</h2><ol><li><strong>Your personalized monthly plan.</strong></li><li><strong>1 weekly online accompaniment</strong>, 45 minutes, EN/ES.</li><li><strong>WhatsApp and tracker</strong> between sessions.</li></ol></section>
    <section className="casa-reviews-price"><div className="casa-reviews-head"><img className="casa-photo-bn" src="https://lh3.googleusercontent.com/d/1BOR2BYEs7S6nARHJw0HKoSsHLbj9TSp4=w1000" alt="Leyla de la Peña in calm" /><div><h2>What people who were already here say ♡</h2>
      {[reviews[1], reviews[3], reviews[6]].map((r) => <blockquote key={r}>“{r}”</blockquote>)}
      <p><a href="https://www.instagram.com/p/Dc9NnGEiVHc/">See all the reviews on my Instagram →</a></p></div></div>
    <section className="casa-prices" id="prices"><h2>Choose your process</h2>
      <div><h3>3 months</h3><p className="casa-price">$450 USD</p><p>Plan + 12 accompaniments + WhatsApp and tracker. <strong>In full or monthly.</strong></p><a className="casa-cta reserve-btn" href="https://cal.com/leyladelap/casa-interior-3-meses" target="_blank" rel="noreferrer">book →</a></div>
      <div><h3>6 months</h3><p className="casa-price">$800 USD</p><p>Plan + 24 accompaniments + WhatsApp and tracker.</p><a className="casa-cta reserve-btn" href="https://cal.com/leyladelap/casa-interior-6-meses" target="_blank" rel="noreferrer">book →</a></div>
      <p><strong>Payment by PayPal, bank transfer or cash, in full or monthly.</strong></p><p className="write-me"><img className="write-me-photo" src="https://lh3.googleusercontent.com/d/1tGYEJ9Cr7NPqCXu_OBr7ykbmsE8OiB6O=w1000" alt="Leyla" /><a className="casa-cta" href="mailto:universe@leyladelap.com?subject=I%20want%20Casa%20Interior&body=Hi%20Leyla%2C%20I%20want%20Casa%20Interior.">message me: I want Casa Interior →</a></p>
    </section></section>
    <section className="casa-plan"><h2>Prefer to go at your own pace?</h2>
      <p>7 days, 10 to 15 minutes a day, based on your answers.</p>
      <a className="casa-cta" href="/en/plan">make my free plan →</a>
    </section>
    <p className="casa-doodle">also in English, if that feels like home ♡</p><footer><a href="mailto:universe@leyladelap.com">universe@leyladelap.com</a></footer>
  <a className="sticky-plan" href="/en/plan">free 7-day plan →</a></main>;
}
