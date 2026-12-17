import { ArrowRight, Network, Files, Users, Sparkles, Play, ShieldCheck } from 'lucide-react';

function Valley() {
  return <svg aria-hidden="true" className="valley" viewBox="0 0 700 480" preserveAspectRatio="xMaxYMax slice">
    <defs>
      <linearGradient id="sky" x2="0" y2="1"><stop stopColor="#b9deda"/><stop offset=".55" stopColor="#fff1ce"/></linearGradient>
      <linearGradient id="water" x2=".3" y2="1"><stop stopColor="#ffeec7"/><stop offset="1" stopColor="#76bcb6"/></linearGradient>
      <path id="fir" d="M0 0l-9 28 4-2-9 19 7-3-12 23h16v9h6v-9h16L7 42l7 3-9-19 4 2Z"/>
    </defs>
    <path fill="url(#sky)" d="M0 0H700V480H0Z"/>
    <circle cx="402" cy="162" r="82" fill="#fff6da"/>
    <path fill="#b7cec0" d="M0 240L150 142 236 190 300 155 420 227 525 146 620 188 700 151V340H0"/>
    <path fill="#7daea4" d="M0 187L130 155 310 216 405 255 512 206 700 118V320H0"/>
    <path fill="#498f87" d="M700 145Q610 174 578 210T388 282H700"/>
    <path fill="#317975" d="M0 182Q180 190 250 239T462 292H0"/>
    <path fill="url(#water)" d="M0 290H700V480H0Z"/>
    {[0,1,2,3,4,5,6,7].map(i=><path key={i} stroke="#ffefc9" strokeWidth="3" d={`M${365+i*4} ${298+i*i*2}h${96-i*7}`}/>)}
    <path fill="#195e5c" d="M0 226Q210 255 385 345L220 355 0 410M700 224L467 310 700 350"/>
    <path fill="#0a4145" d="M700 304Q590 347 480 371T202 480H700"/>
    {Array.from({length:41},(_,i)=><use key={i} href="#fir" fill="#0a4145" transform={`translate(${472+i*6} ${380-i*1.75}) scale(${.2+i*(.014+.029*Math.abs(Math.sin(i*12)))}) translate(0 -73)`}/>)}
    <path fill="#062f33" d="M302 480Q512 412 700 373V480"/>
    <path d="M478 92q10-3 16 6 4-11 15-13m12 26q7-2 12 4 3-8 10-9m-86-34q6-1 10 4 3-7 9-8" stroke="#285a57" fill="none" strokeWidth="2.5" strokeLinecap="round"/>
  </svg>
}

const tools = [
  ['graph','Financial map','See how accounts, policies and payments connect.',Network],
  ['docs','Documents','Review financial records and extract key details.',Files],
  ['phaseB','Family support','Find the next steps for a claim and track tasks.',Users],
  ['rag','AI assistant','Ask about claims and explore the source library.',Sparkles]
] as const;

export function LandingView({onEnterPlatform,onOpenSimulator,score,count,gaps}: {
  onEnterPlatform:(tab:string)=>void; onOpenSimulator:()=>void;
  score:number; count:number; gaps:number;
}) {
  return <>
    <section className="hero">
      <Valley/>
      <div className="relative z-10">
        <p className="uppercase tracking-[.16em] text-teal-800 font-semibold text-xs flex items-center gap-2"><ShieldCheck size={17}/>Financial continuity</p>
        <h1>Plan ahead for <br/><em>the people you love.</em></h1>
        <p className="max-w-md text-slate-600 leading-relaxed">Organize your accounts, check nominee details and give your family a clear plan for handling claims.</p>
        <div className="flex flex-wrap items-center gap-4 mt-7 text-sm font-semibold">
          <button className="flex items-center gap-3 px-5 py-3.5 bg-teal-800 hover:bg-teal-950 text-white rounded-full" onClick={()=>onEnterPlatform('phaseA')}>Open dashboard <ArrowRight size={17}/></button>
          <button className="flex items-center gap-2 py-2 text-teal-950 hover:underline" onClick={onOpenSimulator}><Play size={15}/>Simulate an emergency</button>
        </div>
      </div>
    </section>
    <div className="flex flex-wrap gap-3 items-center justify-between mt-9 mb-5">
      <h2 className="text-2xl font-semibold tracking-tight text-teal-950">Your workspace</h2>
      <button className="text-sm text-teal-800 hover:underline text-left" onClick={()=>onEnterPlatform('phaseA')}>Demo · {count} records · <strong>{score}/100 readiness</strong> · {gaps} to review →</button>
    </div>
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {tools.map(([id,title,description,Icon])=><button key={id} className="shortcut" onClick={()=>onEnterPlatform(id)}>
        <span className="flex justify-between items-center"><Icon className="bg-teal-50 text-teal-800 rounded-xl p-2.5" size={44}/><ArrowRight size={18}/></span>
        <strong className="block mt-5 mb-1 text-lg tracking-tight text-teal-950">{title}</strong>{description}
      </button>)}
    </div>
  </>
}
