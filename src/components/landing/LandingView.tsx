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
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Layers,
  HeartHandshake,
  AlertTriangle,
  Play,
  FileCheck,
} from 'lucide-react';

interface LandingViewProps {
  onEnterPlatform: (tab?: string) => void;
  onOpenSimulator: () => void;
}

export const LandingView: React.FC<LandingViewProps> = ({
  onEnterPlatform,
  onOpenSimulator,
}) => {
  return (
    <div className="space-y-16 animate-fadeIn pb-12">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-8 pb-12 rounded-3xl bg-gradient-to-b from-slate-950 via-slate-900 to-navy-950 text-white border border-slate-800 shadow-2xl p-6 sm:p-12 text-center">
        {/* Ambient Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-4xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
            <span>Agentic AI • RAG Regulatory Grounding • Graph-Based Financial Continuity</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
            Your financial life shouldn&apos;t become a{' '}
            <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">
              mystery
            </span>{' '}
            after you&apos;re gone.
          </h1>

          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            AfterCare Finance is a privacy-first, agentic AI platform that organizes your financial ecosystem while you are alive, and guides your family through fragmented institutional processes after a verified life event.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              onClick={() => onEnterPlatform('phaseA')}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-bold text-xs sm:text-sm shadow-lg shadow-emerald-500/25 transition-all transform hover:scale-105 active:scale-95 flex items-center gap-2"
            >
              <span>Explore Continuity Platform</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={onOpenSimulator}
              className="px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs sm:text-sm border border-slate-700 shadow-md transition-all flex items-center gap-2"
            >
              <Flame className="w-4 h-4 text-amber-400 animate-bounce" />
              <span>Launch Afterlife Simulator</span>
            </button>
          </div>

          {/* Quick Stats Pill */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-8 border-t border-slate-800/80 text-left">
            <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800">
              <span className="text-[10px] text-slate-400 uppercase font-mono block">Multi-Agent AI</span>
              <span className="text-base font-extrabold text-white">7 Specialized Agents</span>
              <p className="text-[11px] text-slate-500 mt-0.5">Bounded role execution</p>
            </div>
            <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800">
              <span className="text-[10px] text-slate-400 uppercase font-mono block">Regulatory RAG</span>
              <span className="text-base font-extrabold text-emerald-400">Zero Hallucinations</span>
              <p className="text-[11px] text-slate-500 mt-0.5">RBI, IRDAI, SEBI grounded</p>
            </div>
            <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800">
              <span className="text-[10px] text-slate-400 uppercase font-mono block">Safety Guardrail</span>
              <span className="text-base font-extrabold text-cyan-400">LLM ≠ Authority</span>
              <p className="text-[11px] text-slate-500 mt-0.5">Deterministic rules engine</p>
            </div>
            <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800">
              <span className="text-[10px] text-slate-400 uppercase font-mono block">Privacy Architecture</span>
              <span className="text-base font-extrabold text-amber-400">Zero Credentials</span>
              <p className="text-[11px] text-slate-500 mt-0.5">No passwords or UPI PINs</p>
            </div>
          </div>
        </div>
      </section>

      {/* The Core Innovation: Institution-Centric vs Person-Centric (Section 8) */}
      <section className="bg-white rounded-3xl border border-slate-200/80 p-8 sm:p-12 shadow-sm space-y-8">
        <div className="max-w-3xl space-y-2 text-center mx-auto">
          <span className="text-xs uppercase font-bold tracking-widest text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
            Section 8: The Core Innovation
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Shifting from Institution-Centric to Person-Centric
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
            Existing financial systems manage accounts in silos. A bank manages its accounts, an insurer manages its policies, and a loan provider manages its debts. The family, however, experiences all of them as one person&apos;s financial life. AfterCare creates the missing layer.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Traditional Ecosystem */}
          <div className="p-6 rounded-2xl bg-rose-50/40 border border-rose-200 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-rose-700 bg-rose-100 px-2.5 py-0.5 rounded-full">
                Traditional Ecosystem
              </span>
              <span className="text-xs text-rose-500 font-semibold">Fragmented & Siloed</span>
            </div>
            <h3 className="text-base font-bold text-slate-900">Institution-Centric Chaos</h3>
            <ul className="space-y-2.5 text-xs text-slate-600">
              <li className="flex items-start gap-2">
                <span className="text-rose-500 font-bold">✕</span>
                <span>Family must discover accounts manually across dozens of institutions.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-rose-500 font-bold">✕</span>
                <span>Each bank, insurer, and AMC requires separate in-person branch visits.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-rose-500 font-bold">✕</span>
                <span>Unlinked liabilities and auto-debit bounce fees trigger penalties on frozen accounts.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-rose-500 font-bold">✕</span>
                <span>Legal jargon and missing documents cause months of delays.</span>
              </li>
            </ul>
          </div>

          {/* AfterCare Solution */}
          <div className="p-6 rounded-2xl bg-emerald-50/50 border border-emerald-200 space-y-4 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-100 px-2.5 py-0.5 rounded-full">
                AfterCare Finance
              </span>
              <span className="text-xs text-emerald-600 font-semibold">Unified & Orchestrated</span>
            </div>
            <h3 className="text-base font-bold text-slate-900">Person-Centric Orchestration</h3>
            <ul className="space-y-2.5 text-xs text-slate-700">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Single unified financial relationship graph mapping all assets, liabilities, and nominees.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>RAG system grounds every workflow in official statutory circulars (RBI, IRDAI, SEBI).</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>72-Hour Safety Window prevents hasty or erroneous dispatches.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Pre-filled statutory forms ready for 1-click download with zero legal confusion.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* The Two Phases (Section 4) */}
      <section className="space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-1">
          <span className="text-xs uppercase font-bold tracking-widest text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-200">
            Two-Phase Architecture
          </span>
          <h2 className="text-2xl font-extrabold text-slate-900">
            Prepared in Life. Orchestrated in Demise.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Phase A Card */}
          <div
            onClick={() => onEnterPlatform('phaseA')}
            className="p-8 rounded-3xl bg-white border border-slate-200/80 hover:border-emerald-500 shadow-sm hover:shadow-md cursor-pointer transition-all space-y-5 group"
          >
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-200 group-hover:scale-110 transition-transform">
              <Activity className="w-6 h-6" />
            </div>

            <div>
              <span className="text-[10px] uppercase font-bold tracking-wider text-emerald-600">
                Phase A — While User is Alive
              </span>
              <h3 className="text-xl font-bold text-slate-900 mt-1">
                Financial Continuity Preparation
              </h3>
              <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                Organize financial relationships, record verified nominees, upload critical proofs, and compute a deterministic AfterCare Readiness Score with live blind-spot detection.
              </p>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-emerald-600">
              <span>Explore Continuity Hub</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Phase B Card */}
          <div
            onClick={() => onEnterPlatform('phaseB')}
            className="p-8 rounded-3xl bg-white border border-slate-200/80 hover:border-rose-500 shadow-sm hover:shadow-md cursor-pointer transition-all space-y-5 group"
          >
            <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center border border-rose-200 group-hover:scale-110 transition-transform">
              <UserCheck className="w-6 h-6" />
            </div>

            <div>
              <span className="text-[10px] uppercase font-bold tracking-wider text-rose-600">
                Phase B — Post-Life Orchestration
              </span>
              <h3 className="text-xl font-bold text-slate-900 mt-1">
                Family Financial Triage Dashboard
              </h3>
              <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                After verified intimation, activates the 72-hour safety window, multi-agent reasoning, low cognitive-load triage (🔴 Do First, 🟠 Claims, 🟡 Review), and pre-filled statutory claim packs.
              </p>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-rose-600">
              <span>View Family Dashboard</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </div>
      </section>

      {/* The 5-Layer Intelligence Model (Section 95) */}
      <section className="bg-slate-900 text-white rounded-3xl border border-slate-800 p-8 sm:p-12 shadow-xl space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-1">
          <span className="text-xs uppercase font-mono tracking-widest text-emerald-400 font-bold bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
            Section 95
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold">
            The Five-Layer Intelligence Architecture
          </h2>
          <p className="text-xs text-slate-400">
            How to explain the technical architecture to professors, judges, or enterprise partners:
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 text-xs">
          <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700/80 space-y-2">
            <span className="text-[10px] font-mono font-bold text-slate-400 block">Layer 1</span>
            <h4 className="font-extrabold text-white text-sm">DATA</h4>
            <p className="text-slate-300 text-[11px] leading-relaxed">
              Tells us <strong className="text-emerald-400">what exists</strong>: Bank accounts, policy schedules, statements, liabilities.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700/80 space-y-2">
            <span className="text-[10px] font-mono font-bold text-slate-400 block">Layer 2</span>
            <h4 className="font-extrabold text-white text-sm">GRAPH</h4>
            <p className="text-slate-300 text-[11px] leading-relaxed">
              Tells us <strong className="text-indigo-400">how it is connected</strong>: Person $\rightarrow$ Account $\rightarrow$ Nominee $\rightarrow$ EMI.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700/80 space-y-2">
            <span className="text-[10px] font-mono font-bold text-slate-400 block">Layer 3</span>
            <h4 className="font-extrabold text-white text-sm">RAG</h4>
            <p className="text-slate-300 text-[11px] leading-relaxed">
              Tells us <strong className="text-teal-400">what the rules mean</strong>: Official RBI 15-day settlement, IRDAI Section 39.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700/80 space-y-2">
            <span className="text-[10px] font-mono font-bold text-slate-400 block">Layer 4</span>
            <h4 className="font-extrabold text-white text-sm">AGENTS</h4>
            <p className="text-slate-300 text-[11px] leading-relaxed">
              Determine <strong className="text-amber-400">what should happen next</strong>: Reason, classify, and plan ordered checklists.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700/80 space-y-2">
            <span className="text-[10px] font-mono font-bold text-slate-400 block">Layer 5</span>
            <h4 className="font-extrabold text-white text-sm">RULES + HUMAN</h4>
            <p className="text-slate-300 text-[11px] leading-relaxed">
              Determine <strong className="text-rose-400">what is allowed</strong>: Deterministic guardrails enforce human approval.
            </p>
          </div>
        </div>
      </section>

      {/* Quick Launch Call-to-Action Banner */}
      <section className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 text-white text-center space-y-6 shadow-xl">
        <h2 className="text-2xl sm:text-4xl font-extrabold">
          Ready to experience AfterCare Finance?
        </h2>
        <p className="text-xs sm:text-sm text-emerald-100 max-w-xl mx-auto">
          Explore the live interactive application pre-loaded with the canonical Rajesh Sharma case (AC-2026-00124) across all 9 specialized workspaces.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={() => onEnterPlatform('phaseA')}
            className="px-6 py-3 rounded-xl bg-slate-950 hover:bg-slate-900 text-white font-bold text-xs sm:text-sm shadow-md transition-all flex items-center gap-2"
          >
            <span>Enter Continuity Portal</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            onClick={onOpenSimulator}
            className="px-6 py-3 rounded-xl bg-white text-slate-950 font-bold text-xs sm:text-sm hover:bg-slate-100 shadow-md transition-all flex items-center gap-2"
          >
            <Flame className="w-4 h-4 text-rose-600" />
            <span>Simulate Emergency Pipeline</span>
          </button>
        </div>
      </section>
    </div>
  );
};
