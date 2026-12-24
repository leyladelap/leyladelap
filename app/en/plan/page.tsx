"use client";
import { useState } from "react";

const intentions = ["Lower the noise","Slow down","Reconnect with myself","Sleep and rest","Start meditating"];
const moments = ["My mind will not stop","I feel a lot","I distract myself from me","I do not let myself feel","I am in a change"];
const areas = ["Mental clarity","Emotional stability","Connection with your body","Relationship with yourself"];
const levels = ["Low","Medium","High"];
const tried = ["Meditation apps","Loose videos","Journaling","Yoga or exercise","Nothing yet"];
const didntWork = ["I did not sustain it","It bored me or felt foreign","I lacked accompaniment","I stopped when I felt better","Nothing, I start today"];
const spaces = ["5–15 min","15–30 min","30–60 min"];
const whens = ["In the morning","In the afternoon","Before sleep"];

const plans: Record<string,string[]> = {
  "Lower the noise": [
    "Gentle Nadi Shodhana for 2 min + sit in silence and notice the sounds, 10 min total.",
    "Free drawing on a blank page, no music, observing your thoughts without judging, 12 min.",
    "Honest journaling: in what moments do I distract myself from me?, 10 min.",
    "Slow body scan, looking for the tension you normally ignore, 15 min.",
    "Watch the moon, a tree, or a candle with natural breathing, 10 min.",
    "Write what you cannot say, no order, no filter, and breathe, 12 min.",
    "Silence without technique + a guided meditation by Leyla, 15 min."],
  "Slow down": [
    "Four-count breathing, one hand on your belly and one on your chest, feel, 10 min.",
    "Sit in silence, no technique and no intention to meditate, and notice, 10 min.",
    "Journaling: how do I talk to myself when no one is listening?, 12 min.",
    "Very slow body scan, from your toes to your head, 15 min.",
    "Free drawing with pencil or pen, slowly, 10 min.",
    "Watch nature or a candle, natural breathing, 12 min.",
    "Dance to one song without steps, however your body feels, + silence, 12 min."],
  "Reconnect with myself": [
    "Gentle Nadi Shodhana for 2 min + hand on your heart, breathe and feel, 10 min.",
    "Journaling: who am I without all the labels I choose to put on myself?, 12 min.",
    "Free drawing on a blank page, free, no right or wrong, 12 min.",
    "Body scan: what am I holding here? Let your body answer, 15 min.",
    "Write a short letter to your inner child, thanking her for bringing you here, 15 min.",
    "Sit in silence and notice how your inner voice sounds today, 10 min.",
    "Dance without steps + a guided meditation by Leyla, 15 min."],
  "Sleep and rest": [
    "Gentle breathing before sleep, exhaling a little longer, 10 min.",
    "Body scan lying down, releasing each part, 15 min.",
    "Journaling: write what is still pending and let it go for today, 10 min.",
    "Watch a candle in dim light with natural breathing, 10 min.",
    "Gentle Nadi Shodhana + silence, 10 min.",
    "Free drawing without music, lowering the noise of the day, 12 min.",
    "A guided meditation by Leyla before sleep, 15 min."],
  "Start meditating": [
    "Gentle Nadi Shodhana for 2 min + sit and breathe, 10 min total.",
    "Sit in silence, no technique, just notice, 10 min.",
    "Free drawing on a blank page, observing your thoughts, 10 min.",
    "Journaling: what do I need today?, without thinking right or wrong, 12 min.",
    "Slow body scan, 12 min.",
    "Watch the moon, a tree, or a candle, natural breathing, 10 min.",
    "A guided meditation by Leyla + write how you feel, 15 min."],
};

function Opts({items,value,set}:{items:string[];value:string;set:(v:string)=>void}) {
  return <div className="plan-opts">{items.map(k=><button key={k} type="button" className={value===k?"on":""} onClick={()=>set(k)}>{k}</button>)}</div>;
}

export default function PlanEn() {
  const [intention,setIntention]=useState(""); const [moment,setMoment]=useState("");
  const [scores,setScores]=useState<Record<string,string>>({});
  const [triedSel,setTriedSel]=useState(""); const [didnt,setDidnt]=useState("");
  const [space,setSpace]=useState(""); const [when,setWhen]=useState("");
  const [done,setDone]=useState<number[]>([]);
  const ready = intention && moment && areas.every(a=>scores[a]) && triedSel && didnt && space && when;
  const lowest = areas.find(a=>scores[a]==="Low");
  return <main className="casa-page">
    <a className="casa-back" href="/en">← leyladelap.com</a>{" "}
    <span className="lang-toggle"><a href="/plan">ES</a> | <strong>EN</strong></span>
    <p className="section-kicker">FREE · FOR BEGINNERS</p>
    <h1>Your 7-day meditation plan</h1>
    <p className="casa-intro">This is a first space for you. To pause… and look honestly at where you are today. What is true for you in this moment is the right answer.</p>
    <p>Practices of 10 to 15 minutes a day, with Casa Interior tools. Answer without thinking right or wrong.</p>

    <h2>What is your intention?</h2>
    <Opts items={intentions} value={intention} set={setIntention}/>
    <h2>What moment are you living?</h2>
    <Opts items={moments} value={moment} set={setMoment}/>
    <h2>Observe yourself without judgment</h2>
    <p>Today, how does each one feel?</p>
    {areas.map(a=><div key={a}><p><strong>{a}</strong></p><Opts items={levels} value={scores[a]||""} set={v=>setScores({...scores,[a]:v})}/></div>)}
    <h2>What have you tried before?</h2>
    <Opts items={tried} value={triedSel} set={setTriedSel}/>
    <h2>And what has not worked for you?</h2>
    <Opts items={didntWork} value={didnt} set={setDidnt}/>
    <h2>How much conscious space do you want to give yourself each day?</h2>
    <Opts items={spaces} value={space} set={setSpace}/>
    <p>Your free plan begins with 10–15 minutes. If you want more space, in Casa Interior we design it around you.</p>
    <h2>When can you?</h2>
    <Opts items={whens} value={when} set={setWhen}/>

    {ready && <section>
      <h2>Your plan · {intention.toLowerCase()} · {when.toLowerCase()}</h2>
      <p>For your moment —{moment.toLowerCase()}—{lowest?`, with gentle attention on your ${lowest.toLowerCase()}`:""}. {didnt==="I lacked accompaniment"?"This time you do not walk it alone: mark your tracker and notice what changes.":"No demand: if one day does not happen, you continue with the next."}</p>
      {plans[intention].map((d,i)=><label key={d} className="plan-day"><input type="checkbox" checked={done.includes(i)} onChange={()=>setDone(done.includes(i)?done.filter(x=>x!==i):[...done,i])}/> <strong>Day {i+1}.</strong> {d}</label>)}
      <p>Mark each day in your tracker: what you practiced and how you felt. Nothing is right and nothing is wrong, only what you feel in this moment.</p>
      <p>Want your personalized plan, with weekly accompaniment and WhatsApp follow-up?</p>
      <a className="casa-cta" href="/en/casa-interior">discover Casa Interior →</a>
    </section>}
  </main>;
}
