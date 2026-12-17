import { ArrowRight, Network, Files, Users, Sparkles, Play, ShieldCheck } from 'lucide-react';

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
      <img className="valley" src={(process.env.NEXT_PUBLIC_BASE_PATH || "") + "/porch.jpg"} alt="Six family members gathered on sunny porch steps"/>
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
    <a className="block text-right text-xs mt-2 text-teal-800 underline" href="https://www.pexels.com/photo/family-gathering-on-porch-steps-38798743/">Photo via Pexels</a>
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
