'use client';

import React from 'react';
import { AfterCareCase } from '../../lib/types';
import { Clock, CheckCircle2, CircleDot, Calendar, ShieldCheck, ArrowRight } from 'lucide-react';

interface CaseTimelineViewProps {
  afterCareCase: AfterCareCase;
}

export const CaseTimelineView: React.FC<CaseTimelineViewProps> = ({ afterCareCase }) => {
  const { caseId, timeline } = afterCareCase;

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-indigo-600" />
            <h3 className="text-base font-bold text-slate-900">
              Orchestration Milestone Timeline
            </h3>
            <span className="text-xs font-mono bg-slate-100 px-2 py-0.5 rounded text-slate-600">
              Case {caseId}
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Answers: What happened? What is happening right now? What happens next?
          </p>
        </div>

        <span className="text-xs font-bold text-amber-600 bg-amber-50 border border-amber-200 px-3 py-1 rounded-xl flex items-center gap-1.5">
          <Clock className="w-3.5 h-3.5" />
          <span>Current Phase: Day 0–3 Safety Period</span>
        </span>
      </div>

      {/* Timeline Steps */}
      <div className="relative pl-6 sm:pl-8 space-y-6 before:absolute before:left-3 sm:before:left-4 before:top-3 before:bottom-3 before:w-0.5 before:bg-slate-200">
        {timeline.map((step, idx) => {
          const isDone = step.status === 'COMPLETED';
          const isCurrent = step.status === 'IN_PROGRESS';

          return (
            <div key={idx} className="relative group">
              {/* Dot */}
              <div
                className={`absolute -left-[27px] sm:-left-[31px] top-1 w-6 h-6 rounded-full flex items-center justify-center border-2 bg-white transition-all ${
                  isDone
                    ? 'border-emerald-500 text-emerald-500'
                    : isCurrent
                    ? 'border-amber-500 text-amber-500 ring-4 ring-amber-500/20'
                    : 'border-slate-300 text-slate-300'
                }`}
              >
                {isDone ? (
                  <CheckCircle2 className="w-3.5 h-3.5 fill-emerald-500 text-white" />
                ) : isCurrent ? (
                  <CircleDot className="w-3.5 h-3.5 fill-amber-500 text-white animate-pulse" />
                ) : (
                  <div className="w-2 h-2 rounded-full bg-slate-300" />
                )}
              </div>

              {/* Card */}
              <div
                className={`p-4 rounded-xl border transition-all ${
                  isCurrent
                    ? 'bg-amber-50/50 border-amber-300 shadow-sm'
                    : isDone
                    ? 'bg-slate-50/70 border-slate-200'
                    : 'bg-white border-slate-100 opacity-75'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span
                    className={`text-xs font-bold font-mono px-2 py-0.5 rounded ${
                      isDone
                        ? 'bg-emerald-100 text-emerald-800'
                        : isCurrent
                        ? 'bg-amber-200 text-amber-900 font-extrabold'
                        : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    {step.day}
                  </span>
                  <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">
                    {step.status.replace('_', ' ')}
                  </span>
                </div>
                <h4 className="text-xs font-bold text-slate-800">{step.event}</h4>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
