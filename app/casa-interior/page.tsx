export const metadata = { title: "Casa Interior | Leyla de la Peña", description: "Acompañamiento online de meditación y breathwork. 3 y 6 meses." };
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
    <h1>Empezar a meditar, acompañada.</h1>
    <span className="casa-doodle">habitarte, elegirte, construir. 𖦹</span><div className="casa-photos"><img src="https://lh3.googleusercontent.com/d/17KYotlIlBsGbZ68tpzo0twbgf0uda7Uf=w800" alt="" /><img src="https://lh3.googleusercontent.com/d/1Xbfe9bOHQgc2G7fQACwbH9-VG7wogXRQ=w800" alt="" /><img src="https://lh3.googleusercontent.com/d/1qFM4aV09VTWax-MhpuLNDfuJoxp7U2VP=w800" alt="" /></div><p className="casa-intro">Menos ruido mental. Más calma, más claridad y más capacidad de elegirte en tu día a día. En Casa Interior tienes tu plan meditativo personalizado, 1 acompañamiento semanal conmigo en vivo y seguimiento por WhatsApp, pensado para que la práctica se quede en tu vida, no solo en el acompañamiento.</p>
    <section><h2>Cómo funciona</h2><ol>
      <li><strong>Tu plan meditativo gratis</strong>, diseñado para tu momento, con preguntas y ejercicios.</li><li><strong>1 acompañamiento online 1:1 de 45 minutos por semana</strong>, meditación y breathwork, en español o English.</li><li><strong>Seguimiento por WhatsApp</strong> entre sesiones, para que no lo camines sola.</li>
      <li><strong>Seguimiento real:</strong> preguntas y ejercicios entre sesiones para que lo vivas, no solo lo escuches.</li>
      <li><strong>Tracker de tus prácticas:</strong> llevas registro de lo que practicas, cómo te sientes y lo que va cambiando en ti.</li>
      <li><strong>Herramientas tuyas:</strong> respiración, escritura y prácticas que puedes usar por tu cuenta, para siempre.</li>
    </ol></section>
    <section><h2>Para ti si…</h2><ul>
      <li>Sientes mucho y tu mente no para.</li><li>Quieres empezar a meditar y sola no lo sostienes.</li>
      <li>Estás en un momento de cambio y quieres acompañamiento, no solo información.</li></ul></section>
    <section className="casa-prices"><h2>Elige tu proceso</h2>
      <div><h3>3 meses</h3><p className="casa-price">$450 USD</p><p>Tu plan personalizado + 12 acompañamientos online de 45 minutos + seguimiento por WhatsApp y tracker.</p></div>
      <div><h3>6 meses</h3><p className="casa-price">$800 USD</p><p>Tu plan personalizado + 24 acompañamientos online de 45 minutos + seguimiento por WhatsApp y tracker. La transformación completa.</p></div>
      <p>$25 USD por acompañamiento. Pago por PayPal, de una vez o mensual.</p>
      <a className="casa-cta" href="https://www.instagram.com/leyladelap/">quiero empezar →</a>
    </section>
    <section><h2>Lo que dicen quienes ya estuvieron ♡</h2>
      {reviews.map((r) => <blockquote key={r}>“{r}”</blockquote>)}
      <p><a href="https://www.instagram.com/p/Dc9NnGEiVHc/">Ver las reviews en mi Instagram →</a></p>
    </section>
    <section className="casa-plan"><h2>¿Prefieres ir a tu ritmo?</h2>
      <p><strong>Tu plan meditativo gratis — gratis.</strong> Respondes unas preguntas y te armas tu plan de 7 días, con prácticas de 10 a 15 minutos al día para principiantes y tracker para registrar cómo te vas sintiendo.</p>
      <a className="casa-cta" href="/plan">hacer mi plan gratis →</a>
    </section>
    <p className="casa-doodle">also in English, if that feels like home ♡</p><footer><a href="mailto:universe@leyladelap.com">universe@leyladelap.com</a></footer>
  </main>;
}
