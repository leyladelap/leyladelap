"use client";
import { useEffect, useRef } from "react";
export default function UniverseIcons({compact=false}:{compact?:boolean}={}){const ref=useRef<SVGSVGElement>(null);useEffect(()=>{let raf=0;const on=()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>{const el=ref.current;if(!el)return;const r=el.parentElement?.getBoundingClientRect();if(!r)return;const p=(window.innerHeight-r.top)/(window.innerHeight+r.height);el.style.transform=`translateY(${(p-.5)*-70}px)`;});};on();window.addEventListener("scroll",on,{passive:true});window.addEventListener("mousemove",on);return()=>{window.removeEventListener("scroll",on);window.removeEventListener("mousemove",on);};},[]);if(compact){return (<svg ref={ref} className="universe-icons casa-universe-icons" viewBox="0 0 1400 780" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
<g className="uni-float uni-a" fill="none" stroke="#7d9bbd" strokeWidth="1.2" strokeLinecap="round">
<circle cx="110" cy="120" r="13" stroke="#d9b96a" fill="#f6e3ae" fillOpacity=".45"/>
<path d="M110 99v-8M110 149v-8M89 120h-8M139 120h-8M95 105l-6-6M131 141l-6-6M125 105l6-6M89 141l6-6" stroke="#d9b96a"/>
<path d="M1285 125 a20 20 0 1 0 14 -34 a16 16 0 1 1 -14 34 Z"/>
<path d="M285 70 q2 7 4 11 q7 -3 12 -2 q-6 4 -9 8 q4 6 5 11 q-6 -5 -11 -7 q-5 4 -11 7 q2 -7 3 -12 q-6 -3 -10 -8 q7 0 12 -2 q2 -5 5 -6 Z" stroke="#d9b96a"/>
<path d="M1120 640 q1 6 3 9 q6 -2 10 -1 q-5 3 -7 6 q3 5 4 9 q-5 -4 -9 -5 q-4 3 -9 5 q2 -6 2 -10 q-5 -2 -8 -6 q6 0 10 -2 q2 -4 4 -5 Z" stroke="#7d9bbd"/>
<path d="M690 58 q1 5 3 8 q5 -2 9 -1 q-4 3 -6 6 q3 4 3 8 q-4 -4 -8 -5 q-4 3 -8 4 q1 -5 2 -8 q-4 -2 -7 -5 q5 0 9 -1 q1 -4 3 -6 Z" stroke="#d9b96a"/>
<circle cx="455" cy="150" r="2.2" fill="#e8cf8f" stroke="none"/><circle cx="930" cy="95" r="1.8" fill="#7d9bbd" stroke="none"/><circle cx="1345" cy="410" r="2.2" fill="#e8cf8f" stroke="none"/><circle cx="60" cy="500" r="1.8" fill="#7d9bbd" stroke="none"/><circle cx="500" cy="705" r="1.8" fill="#7d9bbd" stroke="none"/><circle cx="1260" cy="705" r="1.6" fill="#7d9bbd" stroke="none"/>
</g>
<g className="uni-float uni-b" fill="none" stroke="#7d9bbd" strokeWidth="1.2" strokeLinecap="round">
<circle cx="210" cy="405" r="6"/><path d="M205 402q5 3 10 0M206 408q4 2 8 0" opacity=".7"/>
<circle cx="365" cy="625" r="7"/><ellipse cx="365" cy="627" rx="17" ry="4.5" transform="rotate(-14 365 627)"/>
<circle cx="1055" cy="205" r="5"/><path d="M1051 202q4 3 8 0" opacity=".7"/>
<circle cx="1215" cy="430" r="8"/><ellipse cx="1215" cy="432" rx="19" ry="5" transform="rotate(-14 1215 432)"/>
<circle cx="855" cy="685" r="5"/><ellipse cx="855" cy="686" rx="13" ry="3.5" transform="rotate(-14 855 686)"/>
<circle cx="145" cy="680" r="5"/><path d="M141 677q4 3 8 0" opacity=".7"/>
<path d="M790 130 m-2 0 a2 2 0 1 1 4 0 a6 6 0 1 1 -12 0 a11 11 0 1 1 22 0"/>
<path d="M75 315 q13 -9 26 0 q13 9 26 0"/><path d="M1270 585 q11 -8 22 0 q11 8 22 0"/>
</g>
</svg>);}
return (<svg ref={ref} className="universe-icons" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <g fill="none" stroke="#7d9bbd" strokeWidth="1" strokeLinecap="round">
            <path d="M140 119 q2 6 3 10 q6 -2 11 -1 q-5 4 -8 7 q3 5 4 10 q-5 -4 -10 -6 q-4 4 -10 6 q2 -6 3 -11 q-5 -3 -9 -7 q6 0 11 -2 q2 -4 5 -6 Z" stroke="#d9b96a"/>
            <path d="M1040 100 q1 5 3 9 q6 -2 10 -1 q-5 3 -7 6 q3 5 4 9 q-5 -4 -9 -5 q-4 3 -9 5 q2 -6 2 -10 q-5 -2 -8 -6 q6 0 10 -2 q2 -3 4 -5 Z" stroke="#7d9bbd"/>
            <path d="M920 531 q1 5 2 8 q5 -2 9 -1 q-4 3 -6 5 q3 4 3 8 q-4 -3 -8 -4 q-3 3 -8 4 q1 -5 2 -8 q-4 -2 -7 -5 q5 0 9 -1 q1 -3 4 -6 Z" stroke="#d9b96a"/>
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
