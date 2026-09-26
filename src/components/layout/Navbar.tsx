'use client';

import React from 'react';
import {
  ShieldCheck,
  Activity,
  GitFork,
  BookOpen,
  BarChart3,
  Flame,
  Lock,
  UserCheck,
  Scan,
  Cpu,
  Building2,
  Calendar,
  Users,
} from 'lucide-react';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenSimulator: () => void;
  caseId: string;
  safetyHours: number;
  currentRole: string;
  setCurrentRole: (role: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  onOpenSimulator,
  caseId,
  safetyHours,
  currentRole,
  setCurrentRole,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-slate-900/95 backdrop-blur-md border-b border-slate-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Tagline */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 via-teal-400 to-cyan-500 flex items-center justify-center shadow-lg shadow-emerald-500/20">
              <ShieldCheck className="w-6 h-6 text-slate-950 stroke-[2.5]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-lg tracking-tight text-white">
                  AfterCare<span className="text-emerald-400 font-semibold">.Finance</span>
                </span>
                <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  Agentic RAG
                </span>
              </div>
              <p className="text-[11px] text-slate-400 hidden xl:block">
                Discover what exists. Understand what matters. Know what to do next.
              </p>
            </div>
          </div>

          {/* Persona / Role Switcher */}
          <div className="hidden lg:flex items-center gap-1.5 bg-slate-800/80 p-1 rounded-xl border border-slate-700/80 text-xs">
            <Users className="w-3.5 h-3.5 text-slate-400 ml-1.5" />
            <select
              value={currentRole}
              onChange={(e) => {
                const role = e.target.value;
                setCurrentRole(role);
                if (role === 'rajesh') setActiveTab('phaseA');
                else if (role === 'sunita') setActiveTab('phaseB');
                else if (role === 'officer') setActiveTab('institution');
              }}
              className="bg-transparent text-white font-medium text-xs focus:outline-none cursor-pointer pr-2"
            >
              <option value="rajesh" className="bg-slate-900 text-white">
                👤 Rajesh Sharma (Alive / Phase A)
              </option>
              <option value="sunita" className="bg-slate-900 text-white">
                👩 Sunita Sharma (Spouse / Claimant)
              </option>
              <option value="officer" className="bg-slate-900 text-white">
                🏦 SBI / LIC Institutional Officer
              </option>
            </select>
          </div>

          {/* Quick Badges & Simulator Trigger */}
          <div className="flex items-center gap-3">
            {/* Safety Window Status */}
            <div className="hidden md:flex items-center gap-1.5 bg-slate-800/80 px-2.5 py-1 rounded-lg border border-slate-700/80 text-xs">
              <Lock className="w-3.5 h-3.5 text-amber-400" />
              <span className="text-slate-400">Safety Window:</span>
              <span className="font-mono text-amber-300 font-semibold">{safetyHours}h Active</span>
            </div>

            {/* Case ID Badge */}
            <div className="hidden sm:flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800 border border-slate-700 text-xs font-mono text-slate-300">
              <span className="text-slate-500">Case:</span>
              <span className="text-emerald-400 font-semibold">{caseId}</span>
            </div>

            {/* Centerpiece Simulator Trigger */}
            <button
              onClick={onOpenSimulator}
              className="relative group overflow-hidden bg-gradient-to-r from-rose-600 via-red-500 to-amber-500 hover:from-rose-500 hover:to-amber-400 text-white font-bold text-xs px-3.5 py-2 rounded-xl shadow-lg shadow-rose-900/40 flex items-center gap-2 transition-all transform hover:scale-[1.02] active:scale-[0.98]"
            >
              <Flame className="w-4 h-4 text-amber-200 animate-bounce" />
              <span>Simulate Emergency</span>
            </button>
          </div>
        </div>

        {/* Horizontal Navigation Tabs */}
        <nav className="flex items-center gap-1.5 overflow-x-auto py-2 border-t border-slate-800 text-xs font-medium scrollbar-none">
          <button
            onClick={() => setActiveTab('landing')}
            className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition-all flex items-center gap-1.5 ${
              activeTab === 'landing'
                ? 'bg-white text-slate-950 font-bold shadow-sm'
                : 'text-slate-300 hover:text-white hover:bg-slate-800'
            }`}
          >
            <span>🏠 Home & Overview</span>
          </button>

          <button
            onClick={() => setActiveTab('phaseA')}
            className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition-all flex items-center gap-1.5 ${
              activeTab === 'phaseA'
                ? 'bg-emerald-500 text-slate-950 font-bold shadow-sm'
                : 'text-slate-300 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Activity className="w-3.5 h-3.5" />
            Phase A: Financial Continuity
          </button>

          <button
            onClick={() => setActiveTab('graph')}
            className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition-all flex items-center gap-1.5 ${
              activeTab === 'graph'
                ? 'bg-indigo-500 text-white font-bold shadow-sm'
                : 'text-slate-300 hover:text-white hover:bg-slate-800'
            }`}
          >
            <GitFork className="w-3.5 h-3.5" />
            Financial Graph
          </button>

          <button
            onClick={() => setActiveTab('docs')}
            className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition-all flex items-center gap-1.5 ${
              activeTab === 'docs'
                ? 'bg-cyan-500 text-slate-950 font-bold shadow-sm'
                : 'text-slate-300 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Scan className="w-3.5 h-3.5" />
            Document AI & OCR
          </button>

          <button
            onClick={() => setActiveTab('phaseB')}
            className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition-all flex items-center gap-1.5 ${
              activeTab === 'phaseB'
                ? 'bg-rose-500 text-white font-bold shadow-sm'
                : 'text-slate-300 hover:text-white hover:bg-slate-800'
            }`}
          >
            <UserCheck className="w-3.5 h-3.5" />
            Phase B: Family Triage
          </button>

          <button
            onClick={() => setActiveTab('agents')}
            className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition-all flex items-center gap-1.5 ${
              activeTab === 'agents'
                ? 'bg-indigo-600 text-white font-bold shadow-sm'
                : 'text-slate-300 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Cpu className="w-3.5 h-3.5" />
            7-Agent Studio & Guardrails
          </button>

          <button
            onClick={() => setActiveTab('institution')}
            className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition-all flex items-center gap-1.5 ${
              activeTab === 'institution'
                ? 'bg-blue-600 text-white font-bold shadow-sm'
                : 'text-slate-300 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Building2 className="w-3.5 h-3.5" />
            Institutional Portal
          </button>

          <button
            onClick={() => setActiveTab('timeline')}
            className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition-all flex items-center gap-1.5 ${
              activeTab === 'timeline'
                ? 'bg-amber-500 text-slate-950 font-bold shadow-sm'
                : 'text-slate-300 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Calendar className="w-3.5 h-3.5" />
            Case Timeline
          </button>

          <button
            onClick={() => setActiveTab('rag')}
            className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition-all flex items-center gap-1.5 ${
              activeTab === 'rag'
                ? 'bg-teal-500 text-slate-950 font-bold shadow-sm'
                : 'text-slate-300 hover:text-white hover:bg-slate-800'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            RAG Knowledge Base
          </button>

          <button
            onClick={() => setActiveTab('eval')}
            className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition-all flex items-center gap-1.5 ${
              activeTab === 'eval'
                ? 'bg-purple-600 text-white font-bold shadow-sm'
                : 'text-slate-300 hover:text-white hover:bg-slate-800'
            }`}
          >
            <BarChart3 className="w-3.5 h-3.5" />
            CSE Lab
          </button>
        </nav>
      </div>
    </header>
  );
};
