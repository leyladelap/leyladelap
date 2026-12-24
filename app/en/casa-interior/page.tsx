export const metadata = { title: "Casa Interior | Leyla de la Peña", description: "Tools and techniques to find the present moment and reconnect with yourself. Online accompaniment, 3 and 6 months, in English or Spanish." };
const reviews = [
  "Al terminar me sentí muy tranquilo, estaba sorprendido de hecho hasta mi confianza subió por momentos y me reí y estuve muy bien.",
  "Me encanta el acompañamiento porque das las herramientas para yo poderlas utilizar por mi propia cuenta.",
  "Es un espacio para soltar toda preocupación externa, no sabes cuánto lo disfruto.",
  "Me siento muy ligero y he sido más consciente de mis respiraciones estos últimos días.",
  "Es algo que quiero seguir implementando en mi vida diaria, pero acompañada también porque las veces que he ido contigo, me enseñas muchísimo.",
  "Está muy dinámico el que me pongas actividades, el dibujar, escribir, dejarme expresarme. Siento que es un espacio donde puedo abrirme por completo, me siento en la confianza.",
  "Los mejores minutos de mi día. Y la voz mega hermosa y dulce.",
];
export default function CasaInteriorEn() {
  return <main className="casa-page">
    <a className="casa-back" href="/en">← leyladelap.com</a>{" "}
    <span className="lang-toggle"><a href="/casa-interior">ES</a> | <strong>EN</strong></span>
    <p className="section-kicker">CASA INTERIOR · ONLINE ACCOMPANIMENT</p>
    <h1>Starting to meditate, accompanied.</h1>
    <span className="casa-doodle">inhabit yourself, choose yourself, build. 𖦹</span><div className="casa-photos"><img src="https://lh3.googleusercontent.com/d/17KYotlIlBsGbZ68tpzo0twbgf0uda7Uf=w800" alt="" /><img src="https://lh3.googleusercontent.com/d/1Xbfe9bOHQgc2G7fQACwbH9-VG7wogXRQ=w800" alt="" /><img src="https://lh3.googleusercontent.com/d/1qFM4aV09VTWax-MhpuLNDfuJoxp7U2VP=w800" alt="" /></div><p className="casa-intro">A series of tools and techniques to find the present moment and reconnect with yourself: breathing, free drawing, journaling with honest questions, silence, body scan, watching the moon or a candle, dancing with no steps. Every plan is different, made for where you are, to lower the noise and slow the pace. It includes your personalized plan, one weekly live accompaniment with me, and WhatsApp follow-up.</p>
    <section><h2>The tools</h2>
      <p>Casa Interior is a series of tools and techniques to find the present moment and reconnect with yourself. Every plan is different for every person and their moment, to lower the noise and slow the pace. Some of the activities that may be part of yours:</p>
      <ul>
      <li><strong>Breathing:</strong> gentle Nadi Shodhana and other pranayamas, such as Bhastrika, Bhramari (bee breathing), and Shanmukhi mudra.</li>
      <li><strong>Free drawing</strong> on a blank page, with no need for it to look pretty.</li>
      <li><strong>Journaling with honest questions</strong>, with no right or wrong: when do I get distracted from myself? how do I speak to myself when no one is listening?</li>
      <li><strong>Silence:</strong> sitting with no technique and noticing what appears.</li>
      <li><strong>Slow body scan</strong>, looking for the tension you normally ignore.</li>
      <li><strong>Watching</strong> the moon, nature, or a candle, with background music chosen for you.</li>
      <li><strong>Writing what you cannot say</strong>, or a letter to your inner child.</li>
      <li><strong>Dancing with no steps</strong>, letting your body speak.</li>
      </ul></section>
    <section><h2>How it works</h2><ol>
      <li><strong>Your personalized meditation plan</strong>, designed for where you are, with questions and exercises.</li><li><strong>One 45-minute 1:1 online accompaniment per week</strong>, meditation and breathwork, in English or Spanish.</li><li><strong>WhatsApp follow-up</strong> between sessions, so you do not walk it alone.</li>
      <li><strong>Real follow-up:</strong> questions and exercises between sessions, so you live it, not only listen to it.</li>
      <li><strong>Tracker for your practices:</strong> you keep a record of what you practice, how you feel, and what is changing in you.</li>
      <li><strong>Tools that are yours:</strong> breathing, writing, and practices you can use on your own, forever.</li>
    </ol></section>
    <section><h2>For you if…</h2><ul>
      <li>You feel a lot and your mind will not stop.</li><li>You want to start meditating and cannot sustain it on your own.</li>
      <li>You are in a moment of change and want accompaniment, not only information.</li></ul></section>
    <section className="casa-prices"><h2>Choose your process</h2>
      <div><h3>3 months</h3><p className="casa-price">$450 USD</p><p>Your personalized plan + 12 online accompaniments of 45 minutes + WhatsApp follow-up and tracker.</p></div>
      <div><h3>6 months</h3><p className="casa-price">$800 USD</p><p>Your personalized plan + 24 online accompaniments of 45 minutes + WhatsApp follow-up and tracker. The complete transformation.</p></div>
      <p>$25 USD per accompaniment. Payment by PayPal, in full or monthly.</p>
      <a className="casa-cta" href="https://www.instagram.com/leyladelap/">I want to start →</a>
    </section>
    <section><h2>What people who were already here say ♡</h2>
      <p><em>Reviews shared in Spanish, in their own words.</em></p>
      {reviews.map((r) => <blockquote key={r}>“{r}”</blockquote>)}
      <p><a href="https://www.instagram.com/p/Dc9NnGEiVHc/">See the reviews on my Instagram →</a></p>
    </section>
    <section className="casa-plan"><h2>Prefer to go at your own pace?</h2>
      <p><strong>Your free meditation plan — free.</strong> Answer a few questions and build your 7-day plan, with 10 to 15 minute daily practices for beginners and a tracker to record how you feel.</p>
      <a className="casa-cta" href="/en/plan">make my free plan →</a>
    </section>
    <p className="casa-doodle">also in English, if that feels like home ♡</p><footer><a href="mailto:universe@leyladelap.com">universe@leyladelap.com</a></footer>
  </main>;
}
