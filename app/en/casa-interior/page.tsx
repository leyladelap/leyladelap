export const metadata = { title: "Casa Interior | Leyla de la Peña", description: "Online accompaniment for anxiety, work stress, frustration, and not sleeping well. Meditation to relax and slow down, 3 and 6 months." };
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
    <span className="casa-doodle">embodiment, choose yourself, build. 𖦹</span><div className="casa-photos"><img src="https://lh3.googleusercontent.com/d/17KYotlIlBsGbZ68tpzo0twbgf0uda7Uf=w800" alt="" /><img src="https://lh3.googleusercontent.com/d/1Xbfe9bOHQgc2G7fQACwbH9-VG7wogXRQ=w800" alt="" /><img src="https://lh3.googleusercontent.com/d/1qFM4aV09VTWax-MhpuLNDfuJoxp7U2VP=w800" alt="" /></div><p className="casa-intro">Accompaniment for anxiety, work stress, frustration, a mind that won't stop, and nights when you do not sleep well. Simple tools to relax and slow down: breathing, free drawing, journaling with honest questions, silence, body scan, watching the moon or a candle, dancing with no steps. Every plan is different, made for where you are, to lower the noise and slow the pace. It includes your personalized plan, one weekly live accompaniment with me, and WhatsApp follow-up.</p>
    <section><h2>What can it help you move through?</h2>
      <p>Anxiety, work stress, and a mind that won't stop. Frustration when things don't turn out as you expected. Not sleeping well, feeling a lot, and not knowing what comes next. Looking for your worth outside yourself, not knowing how to set boundaries, not listening to yourself.</p>
      <p>Meditation gives you a space to breathe, observe yourself without judgment, and come back to yourself, little by little.</p>
    </section>
    <section><h2>The tools</h2>
      <p>Casa Interior uses breathing, meditation, and simple exercises to relax, sleep better, and slow down. Every plan is different for every person and their moment. Some of the activities that may be part of yours:</p>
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
    <section><h2>Your personalized monthly plan, explained clearly</h2>
<p>Each month, Leyla builds your plan from your answers and your moment: work stress, anxiety, frustration, grief, poor sleep, boundaries, or voice. It comes from a bank of 62 techniques: breathing, gentle yoga, body scan, journaling, drawing, nature, sound, and self-compassion.</p>
<p><strong>Each activity is explained step by step:</strong> what it is, how to do it, how many minutes, what you may feel, and what to do if it feels uncomfortable. You will not be left not understanding.</p>
<p>You follow it with your <strong>tracker</strong>: mark what you practiced and how you felt. Each week you have <strong>1 online accompaniment of 45 minutes with Leyla</strong> to review, adjust your plan, and not walk it alone. Between sessions, WhatsApp follow-up.</p>
<p>This accompanies your process. It does not promise to cure anxiety, grief, or insomnia, and does not replace psychological or medical therapy.</p></section>
    <section><h2>How it works</h2><ol>
      <li><strong>Your personalized meditation plan</strong>, designed for where you are, with questions and exercises.</li><li><strong>One 45-minute 1:1 online accompaniment per week</strong>, meditation and breathwork, in English or Spanish.</li><li><strong>WhatsApp follow-up</strong> between sessions, so you do not walk it alone.</li>
      <li><strong>Real follow-up:</strong> questions and exercises between sessions, so you live it, not only listen to it.</li>
      <li><strong>Tracker for your practices:</strong> you keep a record of what you practice, how you feel, and what is changing in you.</li>
      <li><strong>Tools that are yours:</strong> breathing, writing, and practices you can use on your own, forever.</li>
    </ol></section>
    <section><h2>For you if…</h2><ul>
      <li>You feel anxiety, work stress, or frustration, and your mind will not stop.</li><li>You do not sleep well and want to relax and slow down.</li><li>You want to start meditating and cannot sustain it on your own.</li>
      <li>You are in a moment of change and want accompaniment, not only information.</li></ul></section>
    <section className="casa-prices"><h2>Choose your process</h2>
      <div><h3>3 months</h3><p className="casa-price">$450 USD</p><p>Your personalized plan + 12 online accompaniments of 45 minutes + WhatsApp follow-up and tracker.</p><a className="casa-cta reserve-btn" href="https://cal.com/leyladelap/casa-interior-3-meses" target="_blank" rel="noreferrer">book →</a></div>
      <div><h3>6 months</h3><p className="casa-price">$800 USD</p><p>Your personalized plan + 24 online accompaniments of 45 minutes + WhatsApp follow-up and tracker. The complete process, with time to sustain it.</p><a className="casa-cta reserve-btn" href="https://cal.com/leyladelap/casa-interior-6-meses" target="_blank" rel="noreferrer">book →</a></div>
      <p>Payment by PayPal, bank transfer, or cash, in full or monthly.</p>
    </section>
    <section><h2>What people who were already here say ♡</h2>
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
