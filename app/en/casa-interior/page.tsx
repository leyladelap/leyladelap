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
    <span className="casa-doodle">embodiment, choose yourself, build. 𖦹</span><div className="casa-hero-organic"><span className="casa-star" aria-hidden="true">☆</span><img className="casa-photo-main" src="https://lh3.googleusercontent.com/d/1tGYEJ9Cr7NPqCXu_OBr7ykbmsE8OiB6O=w1000" alt="Leyla de la Peña smiling" /><span className="casa-doodle casa-hola">hi, I am Leyla ~</span><div className="casa-hero-btns"><a className="btn-primary" href="#prices">I WANT TO START →</a><a className="btn-ghost" href="/en/plan">FREE PLAN</a></div></div><p className="casa-intro">Accompaniment for anxiety, work stress, frustration, grief, a mind that won't stop, and nights when you do not sleep well. Every plan is different, made for where you are, to help you relax and slow down. It includes your personalized plan, one weekly live accompaniment with me, and WhatsApp follow-up.</p>
    <section><h2>What can it help you move through?</h2>
      <p>Anxiety, work stress, and a mind that won't stop. Grief, when you need to breathe, feel without having to explain it all, and come back to yourself little by little. Frustration when things don't turn out as you expected. Not sleeping well, feeling a lot, and not knowing what comes next. Looking for your worth outside yourself, not knowing how to set boundaries, not listening to yourself.</p>
      <p>Meditation gives you a space to breathe, observe yourself without judgment, and come back to yourself, little by little.</p>
    </section>
    <section><h2>Your monthly plan, chosen for you</h2>
<p>You do not get the same list as everyone else. From a <strong>wide bank of tools</strong>, Leyla chooses the ones that fit you best based on <strong>your answers, where you are right now, the real time you have, and what you have already tried</strong>.</p>
<p>In your monthly plan, each activity is <strong>explained step by step</strong>: what to do, how many minutes, and what to do if it feels uncomfortable. You follow it with your <strong>tracker</strong>, note how you felt, and in your <strong>weekly online accompaniment</strong> Leyla reviews it with you and adjusts the plan. Between sessions, WhatsApp follow-up.</p>
<p>This accompanies your process. It does not promise to cure anxiety, grief, or insomnia, and does not replace psychological or medical therapy.</p></section>
    <section><h2>How it works</h2><ol>
      <li><strong>Your personalized meditation plan</strong>, designed for where you are, with questions and exercises.</li><li><strong>One 45-minute 1:1 online accompaniment per week</strong>, meditation and breathwork, in English or Spanish.</li><li><strong>WhatsApp follow-up</strong> between sessions, so you do not walk it alone.</li>
      <li><strong>Real follow-up:</strong> questions and exercises between sessions, so you live it, not only listen to it.</li>
      <li><strong>Tracker for your practices:</strong> you keep a record of what you practice, how you feel, and what is changing in you.</li>
      <li><strong>Tools that are yours:</strong> practices chosen for you that you can keep using on your own.</li>
    </ol></section>
    <section><h2>For you if…</h2><ul>
      <li>You feel anxiety, work stress, or frustration, and your mind will not stop.</li><li>You do not sleep well and want to relax and slow down.</li><li>You want to start meditating and cannot sustain it on your own.</li>
      <li>You are going through grief and need company while you go through it.</li><li>You are in a moment of change and want accompaniment, not only information.</li></ul></section>
    <div className="casa-bn-review"><img className="casa-photo-bn" src="https://lh3.googleusercontent.com/d/1BOR2BYEs7S6nARHJw0HKoSsHLbj9TSp4=w1000" alt="Leyla de la Peña in calm" /><blockquote>“I love the accompaniment because you give the tools so I can use them on my own.”</blockquote></div><section><h2>What people who were already here say ♡</h2>
      {reviews.map((r) => <blockquote key={r}>“{r}”</blockquote>)}
      <p><a href="https://www.instagram.com/p/Dc9NnGEiVHc/">See the reviews on my Instagram →</a></p>
    </section>
    <section className="casa-prices" id="prices"><h2>Choose your process</h2>
      <div><h3>3 months</h3><p className="casa-price">$450 USD</p><p>Your personalized plan + 12 online accompaniments of 45 minutes + WhatsApp follow-up and tracker. <strong>$450 USD in full or monthly.</strong></p><a className="casa-cta reserve-btn" href="https://cal.com/leyladelap/casa-interior-3-meses" target="_blank" rel="noreferrer">book →</a></div>
      <div><h3>6 months</h3><p className="casa-price">$800 USD</p><p>Your personalized plan + 24 online accompaniments of 45 minutes + WhatsApp follow-up and tracker. The complete process, with time to sustain it.</p><a className="casa-cta reserve-btn" href="https://cal.com/leyladelap/casa-interior-6-meses" target="_blank" rel="noreferrer">book →</a></div>
      <p><strong>Payment by PayPal, bank transfer or cash, in full or monthly.</strong></p><p className="write-me"><img className="write-me-photo" src="https://lh3.googleusercontent.com/d/1tGYEJ9Cr7NPqCXu_OBr7ykbmsE8OiB6O=w1000" alt="Leyla" /><a className="casa-cta" href="mailto:universe@leyladelap.com?subject=I%20want%20Casa%20Interior&body=Hi%20Leyla%2C%20I%20want%20Casa%20Interior.">message me: I want Casa Interior →</a></p>
    </section>
    <section className="casa-plan"><h2>Prefer to go at your own pace?</h2>
      <p><strong>Your free meditation plan — free.</strong> Answer a few questions and build your 7-day plan, with 10 to 15 minute daily practices for beginners and a tracker to record how you feel.</p>
      <a className="casa-cta" href="/en/plan">make my free plan →</a>
    </section>
    <p className="casa-doodle">also in English, if that feels like home ♡</p><footer><a href="mailto:universe@leyladelap.com">universe@leyladelap.com</a></footer>
  <a className="sticky-plan" href="/en/plan">free 7-day plan →</a></main>;
}
