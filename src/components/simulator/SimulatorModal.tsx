'use client';

import React, { useState, useEffect } from 'react';
import { runOrchestratorPipeline, AgentExecutionPipelineResult } from '../../lib/agents/agents';
import { INITIAL_FINANCIAL_RELATIONSHIPS } from '../../lib/data/sampleData';
import {
  Flame,
  X,
  Play,
  CheckCircle2,
  Clock,
  ShieldAlert,
  ArrowRight,
  Terminal,
  Activity,
} from 'lucide-react';

interface SimulatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCompleteSimulation: (pipelineResult: AgentExecutionPipelineResult) => void;
}

export const SimulatorModal: React.FC<SimulatorModalProps> = ({
  isOpen,
  onClose,
  onCompleteSimulation,
}) => {
  const [isRunning, setIsRunning] = useState(false);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [result, setResult] = useState<AgentExecutionPipelineResult | null>(null);

  const stages = [
    { title: 'Simulated Event Verification', agent: 'Verification Engine', desc: 'Independently confirming verified life event intimation' },
    { title: '72-Hour Safety Window', agent: 'Safety Lockout Protocol', desc: 'Initiating dispute window; freezing automated capital liquidation' },
    { title: 'Financial Discovery', agent: 'Discovery Agent', desc: 'Scanning authorized repositories: 12 candidate relationships identified' },
    { title: 'Document Intelligence & OCR', agent: 'Doc AI Agent', desc: 'Extracting policy bonds, nominee proofs with 94.2% average confidence' },
    { title: 'Urgency & Priority Classification', agent: 'Classification Agent', desc: 'Triage into 4 tiers: 🔴 Do First, 🟠 Claims, 🟡 Review, 🟢 No Action' },
    { title: 'Statutory RAG Grounding', agent: 'RAG Research Agent', desc: 'Grounding requirements against official RBI, IRDAI, SEBI circulars' },
    { title: 'Family Action Sequencing', agent: 'Workflow & Explainer Agents', desc: 'Generating human-centric tasks and plain-language guides' },
    { title: 'Rules Engine & Human Guardrail', agent: 'Rules Policy Engine', desc: 'Enforcing zero autonomous fund transfers; requiring human sign-off' },
  ];

  const handleStartSimulation = () => {
    setIsRunning(true);
    setCurrentStepIndex(0);
    setResult(null);

    // Run pipeline
    const pipelineRes = runOrchestratorPipeline('AC-2026-00124', INITIAL_FINANCIAL_RELATIONSHIPS);

    // Simulate animated step progression
    let step = 0;
    const interval = setInterval(() => {
      step += 1;
      if (step < stages.length) {
        setCurrentStepIndex(step);
      } else {
        clearInterval(interval);
        setIsRunning(false);
        setResult(pipelineRes);
        onCompleteSimulation(pipelineRes);
      }
    }, 700);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-3xl overflow-hidden shadow-2xl text-white flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="p-6 border-b border-slate-800 flex items-center justify-between bg-slate-950/60">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-rose-600 to-amber-500 flex items-center justify-center shadow-lg shadow-rose-900/30">
              <Flame className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-extrabold text-base text-white">
                  Financial Afterlife Simulator
                </h3>
                <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-rose-500/10 text-rose-400 border border-rose-500/20">
                  Centerpiece CSE Demo
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Simulates the entire multi-agent orchestration pipeline upon an independently verified life event.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          {/* Simulation Trigger Banner */}
          {!isRunning && !result && (
            <div className="p-6 rounded-2xl bg-gradient-to-br from-slate-800/80 to-slate-900 border border-slate-700/80 text-center space-y-4">
              <div className="w-14 h-14 mx-auto rounded-full bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400">
                <Activity className="w-7 h-7" />
              </div>
              <div className="max-w-md mx-auto">
                <h4 className="font-bold text-sm text-white">
                  Test the End-to-End Orchestrator Pipeline
                </h4>
                <p className="text-xs text-slate-400 mt-1">
                  Triggering this will simulate the Rajesh Sharma Case (AC-2026-00124) through the 7-agent AI pipeline, RAG grounding, and deterministic safety rules.
                </p>
              </div>

              <button
                onClick={handleStartSimulation}
                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-rose-600 to-amber-500 hover:from-rose-500 hover:to-amber-400 text-white font-bold text-xs shadow-lg shadow-rose-900/40 inline-flex items-center gap-2 transition-all transform hover:scale-105 active:scale-95"
              >
                <Play className="w-4 h-4 fill-white" />
                <span>Launch Pipeline Simulation</span>
              </button>
            </div>
          )}

          {/* Stepper Progress */}
          {(isRunning || result) && (
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="text-slate-300">
                  {isRunning ? `Executing Stage ${currentStepIndex + 1} of 8...` : 'Pipeline Execution Completed'}
                </span>
                <span className="font-mono text-emerald-400">
                  {isRunning ? `${Math.round(((currentStepIndex + 1) / 8) * 100)}%` : '100% Verified'}
                </span>
              </div>

              <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-rose-500 via-amber-500 to-emerald-500 transition-all duration-500"
                  style={{ width: `${isRunning ? ((currentStepIndex + 1) / 8) * 100 : 100}%` }}
                />
              </div>

              {/* Stages List */}
              <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
                {stages.map((stage, idx) => {
                  const isDone = !isRunning || idx < currentStepIndex;
                  const isCurrent = isRunning && idx === currentStepIndex;

                  return (
                    <div
                      key={idx}
                      className={`p-3 rounded-xl border text-xs flex items-center justify-between transition-all ${
                        isDone
                          ? 'bg-slate-950/40 border-emerald-500/30 text-slate-300'
                          : isCurrent
                          ? 'bg-slate-800 border-amber-500 ring-1 ring-amber-500/30 text-white'
                          : 'bg-slate-950/20 border-slate-800 text-slate-600'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        {isDone ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                        ) : isCurrent ? (
                          <Clock className="w-4 h-4 text-amber-400 animate-spin shrink-0" />
                        ) : (
                          <div className="w-4 h-4 rounded-full border border-slate-700 shrink-0" />
                        )}
                        <div>
                          <div className="font-bold flex items-center gap-2">
                            <span>{stage.title}</span>
                            <span className="text-[10px] font-mono text-slate-400">[{stage.agent}]</span>
                          </div>
                          <p className="text-[11px] text-slate-400">{stage.desc}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Terminal Logs & Output */}
          {result && (
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs space-y-3">
              <div className="flex items-center justify-between text-slate-400 border-b border-slate-800 pb-2">
                <span className="flex items-center gap-1.5 text-emerald-400 font-bold">
                  <Terminal className="w-3.5 h-3.5" /> Simulation Run Summary: Case {result.caseId}
                </span>
                <span className="text-[11px]">Execution Time: {result.executionTimeMs}ms</span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-xs">
                <div className="p-2 rounded bg-slate-900 border border-slate-800">
                  <span className="text-slate-500 text-[10px] block">Relationships</span>
                  <span className="text-white font-bold text-sm">
                    {result.discoveredRelationships.length} Mapped
                  </span>
                </div>
                <div className="p-2 rounded bg-slate-900 border border-slate-800">
                  <span className="text-slate-500 text-[10px] block">Do First (Urgent)</span>
                  <span className="text-rose-400 font-bold text-sm">
                    {result.generatedWorkflows.filter((w) => w.priority === 'DO_FIRST').length} Tasks
                  </span>
                </div>
                <div className="p-2 rounded bg-slate-900 border border-slate-800">
                  <span className="text-slate-500 text-[10px] block">Claims & Trans.</span>
                  <span className="text-amber-400 font-bold text-sm">
                    {result.generatedWorkflows.filter((w) => w.priority === 'CLAIMS_TRANSFERS').length} Tasks
                  </span>
                </div>
                <div className="p-2 rounded bg-slate-900 border border-slate-800">
                  <span className="text-slate-500 text-[10px] block">Safety Guardrail</span>
                  <span className="text-emerald-400 font-bold text-sm">ENFORCED</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-950 flex items-center justify-between">
          <span className="text-xs text-slate-400">
            {result ? 'Case data generated and synchronized.' : 'Awaiting simulation launch.'}
          </span>

          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-800 transition-all"
            >
              Close
            </button>
            {result && (
              <button
                onClick={onClose}
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md transition-all flex items-center gap-1.5"
              >
                <span>View Family Dashboard</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
