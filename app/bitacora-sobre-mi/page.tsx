import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "bitácora sobre mí | Leyla de la Peña",
  description: "Mi historia en fotos, y pedazos de mi journal en esos momentos.",
};

const momentos = [
  { lugar: "Madrid", fecha: "mar 2023", nota: "habitarme", img: "14C2gpaQEcmjxgRaudwRPzhiZkzrVZxor", post: "https://www.instagram.com/p/CpQQt0pIkZy/", texto: "Sin buscarlo. Sucedió. Siento mucha ligereza en mi ser. Fisicamente pero no es solo eso. Hay algo mucho más profundo. Todavía no sé pero de pronto todo empezo a cambiar en mi, en mi interior." },
  { lugar: "Rishikesh, India", fecha: "mar 2024", nota: "sentir sin capas", img: "19kGiH1v00reHKUdNejfqyrtfwYKPWgGU", post: "https://www.instagram.com/p/C4dYollyhCB/", texto: "Cabe mencionar también que aquí también he aprendido que así como los momentos no son eternos, los sentimientos y emociones tampoco lo son. Por eso mismo me permito sentir sin capas, Sin condiciones, sin distracciones Cuando se siente algo lindo en el corazón, lo mejor que podemos hacer es disfrutarlo por que no será para siempre y tampoco sabemos si es por un día, un año o 10 años, lo que podemos hacer y esta en nuestras manos es disfrutarlo mientras este presente. Así que hoy en este día tan especial me permito abrirme a la vida. Vivir plenamente" },
  { lugar: "Dharamshala, India", fecha: "abr 2024", nota: "dejarse guiar", img: "1Q9WnrG4hoTPXR5rccXO-pAUg6gtcH9P1", post: "https://www.instagram.com/p/C6HOjSVyEvz/", texto: "Salimos de viaje ayer con dirección a Manali, mi ultimo día de este viaje/experiencia en Dharamshala fue inolvidable Toda la semana que estuve fue extraordinaria y enriquecedora. Todos enseñandome el camino, todos guiandonos a la luz. Agradezco a cada alma que se toma el tiempo de guiarme y que también aceptan la guía que yo podría darles." },
  { lugar: "Chiang Mai, Tailandia", fecha: "may 2024", nota: "elegirme", img: "12VJjoApTUdlr4OOElz24Lh0QIRKhwNv5", post: "https://www.instagram.com/p/C7mF_kiyOAx/", texto: "Llegué a Bangkok y enseguida volé a Chiang Mai. Empecé a tener un verdadero solo trip, ahora conmigo misma… disfrutar, explorar, fluir, escoger por mi misma, confiar, y conocerme. Me he dado cuenta que me gusta que no me gusta. Cuales son mis hábitos, mi forma de pensar. En un dilema interno. Siento que tengo que trabajar más en mi soledad. En separar mi mente. En desear menos y solo vivir y confiar." },
  { lugar: "Pai, Tailandia", fecha: "jun 2024", nota: "27 años", img: "1sm7HxnhBP0U8dsAo1DS0datkHGZZR4Pw", post: "https://www.instagram.com/p/C8voTcfye4Y/", texto: "Mis amigos, compañeros, maestros... Gracias por acompañarme en este hermoso camino Hoy nací hace 27 años. Pero la vida se celebra todos los días. Gracias Dios por mi vida, gracias a mis angeles, gracias a mi mami por enseñarme el camino del amor. ♡" },
  { lugar: "Tailandia", fecha: "jul 2024", nota: "estar en paz", img: "1zZZEwVS3_Rt3B3liNkPV_M8a-AXkZdFw", post: "https://www.instagram.com/p/C9w_Dnxy8XB/", texto: "Quiza algún día logre explicar con palabras lo que se siente estar en paz. Me siento tan agradecida por mi vida. Es divertida, adictiva, muchos cambios, muchos viajes, muchos amigos, mucho amor. No podría terminar de escribir todas las bendiciones que he experimentado. Ups and downs pero es bonito ver que con ayuda del amor y cariño propio y de los que nos acompañan podemos avanzar" },
  { lugar: "Goa, India", fecha: "feb 2025", nota: "volver", img: "1DBfcrpt-zbGK1P9UK8cGR6AmoeRr40Fs", post: "https://www.instagram.com/p/DFvXxe8MYkR/", texto: "India no deja de llamarme para que vuelva así que estoy siendo good listener y estoy volviendo a mi madre India… Me siento nerviosa, pero feliz… Mis sueños se van cumpliendo con confianza y fé en Dios. Gracias, gracias, gracias." },
  { lugar: "Rishikesh, India", fecha: "jun 2025", nota: "construirme", img: "1KKxMOlA2Scx9Ni2C80cdiHRMALUxFy5F", post: "https://www.instagram.com/p/DKcbvCEhbQZ/", texto: "Cada día me acerco más a mi ser más autentico, cada día trabajo para descubrir cual es ese propósito y llevarlo a cabo de una manera muy serena, en calma, desde la base hasta la cima. Todos queremos llegar a la cima que nos nubla de darnos cuenta y agradecer lo que tenemos en la base. Desde la base, existen infinitas posibilidades." },
  { lugar: "Valle de Nubra", fecha: "jun 2025", nota: "28 años", img: "1yu0Rdkfz7ovVT0OhR1ks0ypLnD_Aix5c", post: "https://www.instagram.com/p/DLWAno4MDz9/", texto: "Me amo. Amo en lo que me he convertido y amo también en lo que me voy a convertir. Dios te pido, que la salud no me falte y que las ganas de ser independiente y salir adelante se multipliquen… Amo mi fisico, amo mi personalidad, amo mi salud, mi fuerza, mi resiliencia, mis caídas y mis batallas ganadas. Amo todo lo que soy y todo lo que tengo" },
  { lugar: "Mérida", fecha: "ago 2025", nota: "hábitos", img: "1yopMwFLX1ct8RRzXaohk7Clov88kB_zs", post: "https://www.instagram.com/p/DNQ1hLlxDOb/", texto: "Hoy es un buen día, por el simple hecho de haber despertado saludable y aunque no tuviera muchas ganas de salir a correr, salí a correr 15 min. Gracias a mi libro de habitos atomicos estoy empezando a crear mis nuevos habitos. Gracias a mi cuerpo que me permite ejercitarme para mantenerlo saludable… Me estoy creando el nuevo hábito, muchos nuevos habitos positivos." },
];


const doodles = [
  <svg key="d0" className="momento-doodle doodle-a" viewBox="0 0 60 30" aria-hidden="true"><ellipse cx="16" cy="15" rx="11" ry="7" fill="none" stroke="#5b7fa6" strokeWidth="2"/><circle cx="16" cy="15" r="2.6" fill="#5b7fa6"/><ellipse cx="44" cy="15" rx="11" ry="7" fill="none" stroke="#5b7fa6" strokeWidth="2"/><circle cx="44" cy="15" r="2.6" fill="#5b7fa6"/></svg>,
  <svg key="d1" className="momento-doodle doodle-b" viewBox="0 0 50 50" aria-hidden="true"><path d="M25 25 m-3 0 a3 3 0 1 1 6 0 a7 7 0 1 1 -14 0 a12 12 0 1 1 24 0 a17 17 0 1 1 -34 0" fill="none" stroke="#5b7fa6" strokeWidth="2" strokeLinecap="round"/></svg>,
  <svg key="d2" className="momento-doodle doodle-a" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20 C6 15 3.5 11.5 5 7.8 C6.2 4.9 10 4.6 12 7.6 C14 4.6 17.8 4.9 19 7.8 C20.5 11.5 18 15 12 20 Z" fill="none" stroke="#5b7fa6" strokeWidth="1.8" strokeLinecap="round"/></svg>,
  <svg key="d3" className="momento-doodle doodle-b" viewBox="0 0 120 16" aria-hidden="true"><path d="M3 9 Q 18 3, 33 9 T 63 9 T 93 9 T 117 9" fill="none" stroke="#5b7fa6" strokeWidth="2.2" strokeLinecap="round"/></svg>,
  <svg key="d4" className="momento-doodle doodle-a" viewBox="0 0 70 40" aria-hidden="true"><path d="M6 6 C 30 34, 48 34, 62 12 M62 12 l-11 1 M62 12 l-2 11" fill="none" stroke="#5b7fa6" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg>,
];

export default function BitacoraSobreMi() {
  return (
    <main className="galeria">
      <header className="galeria-head">
        <a className="galeria-back" href="/">← volver</a>
        <p className="section-kicker">BITÁCORA SOBRE MÍ</p>
        <h1 className="galeria-title">bitácora sobre mí</h1>
        <p className="galeria-intro">Mi historia en fotos, y pedazos de mi journal en esos momentos. Habitándome, eligiéndome, construyéndome.</p>
        <svg className="galeria-doodle" viewBox="0 0 120 14" aria-hidden="true"><path d="M3 8 Q 18 2, 33 8 T 63 8 T 93 8 T 117 8" fill="none" stroke="#5b7fa6" strokeWidth="2" strokeLinecap="round"/></svg>
      </header>

      {momentos.map((m, i) => (
        <article key={m.img} className={`momento${i % 2 ? " momento-alt" : ""}`}>
          <figure className="momento-foto">
            <a href={m.post} target="_blank" rel="noreferrer" aria-label={`Ver en Instagram: ${m.lugar}`}><img src={`https://lh3.googleusercontent.com/d/${m.img}=w1000`} alt={`Leyla en ${m.lugar}`} loading="lazy" /></a>
            <figcaption className="momento-nota">{m.nota}</figcaption>
          </figure>
          <div className="momento-texto">{doodles[i % doodles.length]}
            <p className="momento-lugar">{m.lugar} <span>· {m.fecha}</span></p>
            <blockquote>{m.texto}</blockquote>
            <p className="momento-firma">— de mi journal</p>
          </div>
        </article>
      ))}

      <footer className="galeria-foot">
        <svg className="galeria-heart" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20 C6 15 3.5 11.5 5 7.8 C6.2 4.9 10 4.6 12 7.6 C14 4.6 17.8 4.9 19 7.8 C20.5 11.5 18 15 12 20 Z" fill="none" stroke="#5b7fa6" strokeWidth="1.6" strokeLinecap="round"/></svg>
        <p><a href="https://www.instagram.com/leyladelap/" target="_blank" rel="noreferrer">que te cuento más por aquí</a></p>
        <a href="mailto:universe@leyladelap.com">universe@leyladelap.com</a>
      </footer>
    </main>
  );
}
