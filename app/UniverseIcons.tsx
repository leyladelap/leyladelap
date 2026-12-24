"use client";
import { useEffect, useRef } from "react";
export default function UniverseIcons({compact=false}:{compact?:boolean}={}){const ref=useRef<SVGSVGElement>(null);useEffect(()=>{let raf=0;const on=()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>{const el=ref.current;if(!el)return;const r=el.parentElement?.getBoundingClientRect();if(!r)return;const p=(window.innerHeight-r.top)/(window.innerHeight+r.height);el.style.transform=`translateY(${(p-.5)*-70}px)`;});};on();window.addEventListener("scroll",on,{passive:true});window.addEventListener("mousemove",on);return()=>{window.removeEventListener("scroll",on);window.removeEventListener("mousemove",on);};},[]);if(compact){return (<svg ref={ref} className="universe-icons casa-universe-icons" viewBox="0 0 420 460" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
<g className="uni-float uni-a" fill="none" stroke="#7d9bbd" strokeWidth="1.1" strokeLinecap="round">
<path d="M70 70 l2.5 11 11 2.5 -11 2.5 -2.5 11 -2.5 -11 -11 -2.5 11 -2.5 Z" fill="#f6e3ae" stroke="#d9b96a"/>
<path d="M340 90 l2 9 9 2 -9 2 -2 9 -2 -9 -9 -2 9 -2 Z" fill="#f6e3ae" stroke="#d9b96a"/>
<path d="M300 370 l2 8 8 2 -8 2 -2 8 -2 -8 -8 -2 8 -2 Z" fill="#f6e3ae" stroke="#d9b96a"/>
<circle cx="180" cy="60" r="2.2" fill="#e8cf8f" stroke="none"/><circle cx="250" cy="140" r="1.8" fill="#7d9bbd" stroke="none"/>
<circle cx="60" cy="230" r="1.8" fill="#7d9bbd" stroke="none"/><circle cx="370" cy="250" r="2.2" fill="#e8cf8f" stroke="none"/>
<circle cx="150" cy="410" r="1.8" fill="#7d9bbd" stroke="none"/><circle cx="390" cy="420" r="1.6" fill="#7d9bbd" stroke="none"/>
</g>
<g className="uni-float uni-b" fill="none" stroke="#7d9bbd" strokeWidth="1.1" strokeLinecap="round">
<path d="M120 330 a24 24 0 1 0 17 -41 a19 19 0 1 1 -17 41 Z"/>
<circle cx="215" cy="215" r="16"/><ellipse cx="215" cy="219" rx="38" ry="10" transform="rotate(-14 215 219)"/>
<circle cx="95" cy="160" r="6"/><ellipse cx="95" cy="162" rx="15" ry="4" transform="rotate(-14 95 162)"/>
<path d="M320 180 m-2 0 a2 2 0 1 1 4 0 a6 6 0 1 1 -12 0 a11 11 0 1 1 22 0"/>
<path d="M55 400 q13 -9 26 0 q13 9 26 0"/>
<path d="M285 300 q11 -8 22 0 q11 8 22 0"/>
</g>
</svg>);}
return (<svg ref={ref} className="universe-icons" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <g fill="none" stroke="#7d9bbd" strokeWidth="1" strokeLinecap="round">
            <path d="M140 130 l2 9 9 2 -9 2 -2 9 -2 -9 -9 -2 9 -2 Z" fill="#f6e3ae" stroke="#d9b96a"/>
            <path d="M1040 110 l2 8 8 2 -8 2 -2 8 -2 -8 -8 -2 8 -2 Z" fill="#f6e3ae" stroke="#d9b96a"/>
            <path d="M920 540 l2 7 7 2 -7 2 -2 7 -2 -7 -7 -2 7 -2 Z" fill="#f6e3ae" stroke="#d9b96a"/>
            <path d="M250 520 a20 20 0 1 0 14 -34 a16 16 0 1 1 -14 34 Z"/>
            <circle cx="380" cy="150" r="2" fill="#e8cf8f" stroke="none"/><circle cx="820" cy="180" r="1.6" fill="#7d9bbd" stroke="none"/>
            <circle cx="170" cy="340" r="1.6" fill="#7d9bbd" stroke="none"/><circle cx="1080" cy="380" r="2" fill="#e8cf8f" stroke="none"/>
            <circle cx="520" cy="90" r="1.4" fill="#7d9bbd" stroke="none"/><circle cx="660" cy="600" r="1.8" fill="#e8cf8f" stroke="none"/>
            <circle cx="90" cy="600" r="1.5" fill="#7d9bbd" stroke="none"/><circle cx="1140" cy="620" r="1.5" fill="#7d9bbd" stroke="none"/>
            <path d="M980 300 m-1.5 0 a1.5 1.5 0 1 1 3 0 a5 5 0 1 1 -10 0 a9 9 0 1 1 18 0"/>
            <path d="M300 260 q11 -8 22 0 q11 8 22 0"/>
            <path d="M780 330 q10 -7 20 0 q10 7 20 0"/>
            <path d="M120 640 C 220 600, 300 650, 390 612 M390 612 l-12 -1 M390 612 l-3 11"/>
            <circle cx="600" cy="120" r="7"/><ellipse cx="600" cy="122" rx="17" ry="4.5" transform="rotate(-14 600 122)"/>
            <circle cx="430" cy="580" r="5"/><ellipse cx="430" cy="581" rx="13" ry="3.5" transform="rotate(-14 430 581)"/>
          </g>
        </svg>);}
