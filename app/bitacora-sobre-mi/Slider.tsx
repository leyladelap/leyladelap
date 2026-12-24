"use client";
import { useState } from "react";
export default function Slider({ strip, slides, lugar }: { strip: string; slides: number; lugar: string }) {
  const [i, setI] = useState(0);
  return (
    <div>
      <div className="momento-slider click-slider" role="button" tabIndex={0} aria-label={`Fotos de ${lugar}, desliza para ver la siguiente`}
        onMouseEnter={() => { if (i === 0) setI(1 % slides); }}
        onClick={() => setI((v) => (v + 1) % slides)}
        onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") setI((v) => (v + 1) % slides); }}>
        <div className="slider-track" style={{ width: `${slides * 100}%`, transform: `translateX(-${(i * 100) / slides}%)` }}>
          <img src={`https://lh3.googleusercontent.com/d/${strip}=w2400`} alt={`Leyla en ${lugar}`} loading="lazy" />
        </div>
      </div>
      <div className="slider-dots" aria-hidden="true">
        <em>desliza →</em>
      </div>
    </div>
  );
}
