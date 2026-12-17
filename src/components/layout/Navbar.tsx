'use client';

import React from 'react';
import { ShieldCheck, Menu, ChevronDown, Play, Sparkles } from 'lucide-react';

const links = [
  ['landing','Home'], ['phaseA','Dashboard'], ['graph','Financial map'],
  ['phaseB','Family'], ['rag','AI assistant'], ['docs','Documents'],
  ['timeline','Case timeline'], ['institution','Institution portal'],
  ['agents','Agent studio'], ['eval','Evaluation lab']
];

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenSimulator: () => void;
  caseId: string;
  safetyHours: number;
  currentRole: string;
  setCurrentRole: (role: string) => void;
}

export function Navbar({activeTab,setActiveTab,onOpenSimulator,caseId,safetyHours,currentRole,setCurrentRole}: NavbarProps) {
  const [open,setOpen] = React.useState(false);
  const header = React.useRef<HTMLElement>(null);
  React.useEffect(() => {
    function outside(e: PointerEvent) {
      if (!header.current?.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener('pointerdown', outside);
    return () => document.removeEventListener('pointerdown', outside);
  }, []);
  function go(id: string) {
    setOpen(false);
    setActiveTab(id);
  }
  return <header ref={header} className="sticky top-0 z-40 border-b bg-white/95 backdrop-blur" onKeyDown={e=>{if(e.key==='Escape') setOpen(false)}}>
    <div className="max-w-7xl mx-auto px-4 lg:px-8 flex items-center gap-2 justify-between h-16 lg:h-20">
      <button onClick={()=>go('landing')} className="flex items-center tracking-tight font-bold text-lg sm:text-xl text-teal-950">
        <ShieldCheck className="mr-1 text-teal-700" size={29}/>AfterCare<span className="text-teal-700 font-normal">Finance</span>
      </button>
      <nav aria-label="Workspace" className="flex items-center gap-1 order-last lg:order-none relative">
        {links.map(([id,label],i)=><button key={id} aria-current={activeTab===id?'page':undefined}
          className={i<5?'navlink hidden lg:flex':'hidden'} onClick={()=>go(id)}>
          {id==='rag' && <Sparkles size={15}/>}{label}
        </button>)}
        <button aria-expanded={open} aria-label="More navigation and profiles" className="navlink flex" onClick={()=>setOpen(!open)}>
          <Menu className="lg:hidden" size={21}/><span className="hidden lg:flex items-center gap-1">More <ChevronDown size={14}/></span>
        </button>
        {open && <div className="absolute top-full mt-3 right-0 rounded-2xl bg-white shadow-xl border w-64 p-3 max-h-[78dvh] overflow-auto">
          {links.map(([id,label],i)=><button key={id} aria-current={activeTab===id?'page':undefined} className={'navlink w-full flex '+(i<5?'lg:hidden':'')} onClick={()=>go(id)}>{label}</button>)}
          <label className="block border-t mt-2 pt-3 text-xs text-slate-600">Demo profile
            <select className="block w-full my-2 p-2 rounded-lg bg-slate-100 text-sm" value={currentRole} onChange={e=>{
              const role=e.target.value;
              setCurrentRole(role);
              go(role==='rajesh'?'phaseA':role==='sunita'?'phaseB':'institution');
            }}>
              <option value="rajesh">Rajesh Sharma · Owner</option>
              <option value="sunita">Sunita Sharma · Spouse</option>
              <option value="officer">SBI / LIC officer</option>
            </select>
          </label>
          <p className="text-xs text-slate-500">{caseId} · {safetyHours}h safety window</p>
          <button className="navlink flex sm:hidden" onClick={()=>{setOpen(false);onOpenSimulator()}}>Simulate emergency</button>
        </div>}
      </nav>
      <button onClick={()=>{setOpen(false);onOpenSimulator()}} className="hidden sm:flex items-center gap-2 text-sm font-semibold border border-teal-800/20 text-teal-900 rounded-full px-4 py-2 hover:bg-teal-50"><Play size={14}/>Run simulation</button>
    </div>
  </header>
}
