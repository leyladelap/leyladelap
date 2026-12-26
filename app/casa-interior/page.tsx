export const metadata = { title: "Casa Interior | Leyla de la Peña", description: "Acompañamiento online para ansiedad, estrés laboral, frustración, duelo y no dormir bien. Meditación para relajarte y bajar el ritmo, 3 y 6 meses.", openGraph: { title: "Casa Interior | Leyla de la Peña", description: "Empezar a meditar, con acompañamiento. Para ansiedad, estrés laboral, frustración y duelo.", url: "https://leyladelap.com/casa-interior", siteName: "Leyla de la Peña", images: [{ url: "https://lh3.googleusercontent.com/d/1Xbfe9bOHQgc2G7fQACwbH9-VG7wogXRQ=w1200", width: 1200, height: 1200, alt: "Leyla de la Peña con su tambor" }], locale: "es_MX", type: "website" }, twitter: { card: "summary_large_image", title: "Casa Interior | Leyla de la Peña", description: "Empezar a meditar, con acompañamiento.", images: ["https://lh3.googleusercontent.com/d/1Xbfe9bOHQgc2G7fQACwbH9-VG7wogXRQ=w1200"] } };
const reviews = [
  "Al terminar me sentí muy tranquilo, estaba sorprendido de hecho hasta mi confianza subió por momentos y me reí y estuve muy bien.",
  "Me encanta el acompañamiento porque das las herramientas para yo poderlas utilizar por mi propia cuenta.",
  "Es un espacio para soltar toda preocupación externa, no sabes cuánto lo disfruto.",
  "Me siento muy ligero y he sido más consciente de mis respiraciones estos últimos días.",
  "Es algo que quiero seguir implementando en mi vida diaria, pero acompañada también porque las veces que he ido contigo, me enseñas muchísimo.",
  "Está muy dinámico el que me pongas actividades, el dibujar, escribir, dejarme expresarme. Siento que es un espacio donde puedo abrirme por completo, me siento en la confianza.",
  "Los mejores minutos de mi día. Y la voz mega hermosa y dulce.",
];
export default function CasaInterior() {
  return <main className="casa-page">
    <a className="casa-back" href="/">← leyladelap.com</a>{" "}
    <span className="lang-toggle"><strong>ES</strong> | <a href="/en/casa-interior">EN</a></span>
    <p className="section-kicker">CASA INTERIOR · ACOMPAÑAMIENTO ONLINE</p>
    <h1>Empezar a meditar, con acompañamiento.</h1>
    <span className="casa-doodle">habitarte, elegirte, construir. 𖦹</span><div className="casa-hero-organic"><span className="casa-star" aria-hidden="true">☆</span><img className="casa-photo-main" src="https://lh3.googleusercontent.com/d/1tGYEJ9Cr7NPqCXu_OBr7ykbmsE8OiB6O=w1000" alt="Leyla de la Peña sonriendo" /><span className="casa-doodle casa-hola">hola, soy Leyla ~</span><p className="casa-historia-corta">después de perder a mi mamá, viajé de mochilera por el sudeste asiático casi 2 años, aprendiendo a habitarme, elegirme y construirme en el camino.</p><a className="casa-historia-link" href="/bitacora-sobre-mi">más sobre mi historia →</a><div className="casa-hero-btns"><a className="btn-primary" href="#precios">QUIERO EMPEZAR →</a><a className="btn-ghost" href="/plan">PLAN GRATIS</a></div></div><p className="casa-intro">Para ansiedad, estrés laboral, frustración, duelo o no dormir bien. Plan personalizado + acompañamiento semanal conmigo + WhatsApp.</p>
    <section><h2>¿Qué puede ayudarte a atravesar?</h2><p>Ansiedad, estrés laboral, frustración, duelo, mente que no para, no dormir bien.</p><p>Un espacio para respirar, relajarte y volver a ti, poco a poco.</p></section>
    <section><h2>Tu plan mensual, escogido para ti</h2><p>De un banco amplio de herramientas escojo para ti, según tus respuestas y tu momento.</p><p>Cada actividad explicada paso a paso, con tracker y seguimiento por WhatsApp. Acompaña, no sustituye terapia.</p></section>
    <section><h2>Cómo funciona</h2><ol><li><strong>Tu plan mensual personalizado.</strong></li><li><strong>1 acompañamiento online semanal</strong> de 45 minutos, ES/EN.</li><li><strong>WhatsApp y tracker</strong> entre sesiones.</li></ol></section>
    <section className="casa-reviews-price"><div className="casa-reviews-head"><img className="casa-photo-bn" src="https://lh3.googleusercontent.com/d/1BOR2BYEs7S6nARHJw0HKoSsHLbj9TSp4=w1000" alt="Leyla de la Peña en calma" /><div><h2>Lo que dicen quienes ya estuvieron ♡</h2>
      {[reviews[1], reviews[3], reviews[6]].map((r) => <blockquote key={r}>“{r}”</blockquote>)}
      <p><a href="https://www.instagram.com/p/Dc9NnGEiVHc/">Ver todas las reviews en mi Instagram →</a></p></div></div>
    <section className="casa-prices" id="precios"><h2>Elige tu proceso</h2>
      <div><h3>3 meses</h3><p className="casa-price">$450 USD</p><p>Plan + 12 acompañamientos + WhatsApp y tracker. <strong>Completo o a meses.</strong></p><a className="casa-cta reserve-btn" href="https://cal.com/leyladelap/casa-interior-3-meses" target="_blank" rel="noreferrer">reservar →</a></div>
      <div><h3>6 meses</h3><p className="casa-price">$800 USD</p><p>Plan + 24 acompañamientos + WhatsApp y tracker.</p><a className="casa-cta reserve-btn" href="https://cal.com/leyladelap/casa-interior-6-meses" target="_blank" rel="noreferrer">reservar →</a></div>
      <p><strong>Pago por PayPal, transferencia o efectivo, completo o a meses.</strong></p><p className="write-me"><img className="write-me-photo" src="https://lh3.googleusercontent.com/d/1tGYEJ9Cr7NPqCXu_OBr7ykbmsE8OiB6O=w1000" alt="Leyla" /><a className="casa-cta" href="mailto:universe@leyladelap.com?subject=Quiero%20Casa%20Interior&body=Hola%20Leyla%2C%20quiero%20Casa%20Interior.">escríbeme: quiero Casa Interior →</a></p>
    </section></section>
    <section className="casa-plan"><h2>¿Prefieres ir a tu ritmo?</h2>
      <p>7 días, 10 a 15 minutos al día, según tus respuestas.</p>
      <a className="casa-cta" href="/plan">hacer mi plan gratis →</a>
    </section>
    <p className="casa-doodle">also in English, if that feels like home ♡</p><footer><a href="mailto:universe@leyladelap.com">universe@leyladelap.com</a></footer>
  <a className="sticky-plan" href="/plan">plan gratis de 7 días →</a></main>;
}
