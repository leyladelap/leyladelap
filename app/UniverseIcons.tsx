"use client";
import { useEffect, useRef } from "react";
export default function UniverseIcons({compact=false}:{compact?:boolean}={}){const ref=useRef<SVGSVGElement>(null);useEffect(()=>{let raf=0;const on=()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>{const el=ref.current;if(!el)return;const r=el.parentElement?.getBoundingClientRect();if(!r)return;const p=(window.innerHeight-r.top)/(window.innerHeight+r.height);el.style.transform=`translateY(${(p-.5)*-70}px)`;});};on();window.addEventListener("scroll",on,{passive:true});window.addEventListener("mousemove",on);return()=>{window.removeEventListener("scroll",on);window.removeEventListener("mousemove",on);};},[]);if(compact){return (<svg ref={ref} className="universe-icons casa-universe-icons" viewBox="0 0 1400 520" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
<ellipse cx="700" cy="260" rx="620" ry="185" fill="none" stroke="#7d9bbd" strokeWidth="1" strokeDasharray="2 9" opacity=".55" transform="rotate(-4 700 260)"/>
<ellipse cx="700" cy="260" rx="430" ry="125" fill="none" stroke="#d9b96a" strokeWidth="1" strokeDasharray="2 10" opacity=".5" transform="rotate(-4 700 260)"/>
<g className="uni-float uni-a" fill="none" stroke="#7d9bbd" strokeWidth="1.2" strokeLinecap="round">
<circle cx="120" cy="105" r="34" stroke="#d9b96a" fill="#f6e3ae" fillOpacity=".45"/>
<path d="M120 48v-18M120 180v-18M63 105H45M195 105h-18M80 65L67 52M173 158l-13-13M160 65l13-13M67 158l13-13" stroke="#d9b96a"/>
<path d="M1265 90 a42 42 0 1 0 30 -72 a33 33 0 1 1 -30 72 Z"/>
<path d="M300 70 l2.5 11 11 2.5 -11 2.5 -2.5 11 -2.5 -11 -11 -2.5 11 -2.5 Z" fill="#f6e3ae" stroke="#d9b96a"/>
<path d="M1080 430 l2 9 9 2 -9 2 -2 9 -2 -9 -9 -2 9 -2 Z" fill="#f6e3ae" stroke="#d9b96a"/>
<path d="M650 55 l2 8 8 2 -8 2 -2 8 -2 -8 -8 -2 8 -2 Z" fill="#f6e3ae" stroke="#d9b96a"/>
<circle cx="470" cy="120" r="2.2" fill="#e8cf8f" stroke="none"/><circle cx="900" cy="80" r="1.8" fill="#7d9bbd" stroke="none"/><circle cx="1330" cy="300" r="2.2" fill="#e8cf8f" stroke="none"/><circle cx="70" cy="360" r="1.8" fill="#7d9bbd" stroke="none"/><circle cx="520" cy="470" r="1.8" fill="#7d9bbd" stroke="none"/><circle cx="1240" cy="470" r="1.6" fill="#7d9bbd" stroke="none"/>
</g>
<g className="uni-float uni-b" fill="none" stroke="#7d9bbd" strokeWidth="1.2" strokeLinecap="round">
<circle cx="255" cy="300" r="13"/><path d="M243 295q12 7 24 0M245 307q10 5 20 0" opacity=".7"/>
<circle cx="420" cy="410" r="17"/><ellipse cx="420" cy="414" rx="40" ry="10" transform="rotate(-14 420 414)"/>
<circle cx="1010" cy="150" r="11"/><path d="M1000 145q10 6 20 0" opacity=".7"/>
<circle cx="1160" cy="300" r="20"/><ellipse cx="1160" cy="305" rx="47" ry="12" transform="rotate(-14 1160 305)"/>
<circle cx="820" cy="445" r="8"/><ellipse cx="820" cy="447" rx="20" ry="5" transform="rotate(-14 820 447)"/>
<circle cx="180" cy="455" r="7"/><path d="M174 452q6 4 12 0" opacity=".7"/>
<path d="M760 105 m-2 0 a2 2 0 1 1 4 0 a6 6 0 1 1 -12 0 a11 11 0 1 1 22 0"/>
<path d="M90 245 q13 -9 26 0 q13 9 26 0"/><path d="M1245 405 q11 -8 22 0 q11 8 22 0"/>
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
