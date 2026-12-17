'use client';

import React from 'react';
import { ReadinessAssessment } from '../../lib/types';
import { CheckCircle2, AlertTriangle, AlertOctagon, Sparkles, ArrowRight, Shield } from 'lucide-react';

interface ReadinessCardProps {
  assessment: ReadinessAssessment;
  onFixBlindSpot: (blindSpotId: string) => void;
}

export const ReadinessCard: React.FC<ReadinessCardProps> = ({
  assessment,
  onFixBlindSpot,
}) => {
  const { overallScore, status, categories, blindSpots } = assessment;

  const scoreColor =
    overallScore >= 80
      ? 'text-emerald-500'
      : overallScore >= 60
      ? 'text-amber-500'
      : 'text-rose-500';

  const badgeColor =
    overallScore >= 80
      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
      : overallScore >= 60
      ? 'bg-amber-50 text-amber-700 border-amber-200'
      : 'bg-rose-50 text-rose-700 border-rose-200';

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 space-y-6">
      {/* Top Banner & Score */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Shield className="w-5 h-5 text-emerald-600" />
            <h2 className="text-lg font-bold text-slate-900">
              AfterCare Readiness Score
            </h2>
            <span
              className={`text-xs px-2.5 py-0.5 rounded-full font-semibold border ${badgeColor}`}
            >
              {status}
            </span>
          </div>
          <p className="text-xs text-slate-500 max-w-md">
            Computed using deterministic financial rules (not LLM guesswork).
            Evaluates completeness, nominees, liabilities, and family handover capability.
          </p>
        </div>

        {/* Big Score Wheel */}
        <div className="flex items-center gap-3">
          <div className="text-right">
            <span className={`text-4xl font-extrabold tracking-tight ${scoreColor}`}>
              {overallScore}
            </span>
            <span className="text-sm font-semibold text-slate-400">/100</span>
            <p className="text-[11px] font-medium text-slate-500">Continuity Index</p>
          </div>
          {/* Circular Indicator */}
          <div className="relative w-14 h-14 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
              <path
                className="text-slate-100"
                strokeWidth="3.5"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path
                className={`${
                  overallScore >= 80
                    ? 'text-emerald-500'
                    : overallScore >= 60
                    ? 'text-amber-500'
                    : 'text-rose-500'
                } transition-all duration-700 ease-out`}
                strokeDasharray={`${overallScore}, 100`}
                strokeWidth="3.5"
                strokeLinecap="round"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
            </svg>
            <Sparkles className="w-4 h-4 text-amber-400 absolute" />
          </div>
        </div>
      </div>

      {/* Category Breakdown Bars */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {categories.map((cat) => {
          const pct = Math.round((cat.score / cat.maxScore) * 100);
          return (
            <div
              key={cat.name}
              className="bg-slate-50/80 rounded-xl p-3 border border-slate-100 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between text-xs font-semibold text-slate-700 mb-1">
                  <span>{cat.name}</span>
                  <span className="font-mono text-slate-500">
                    {cat.score}/{cat.maxScore}
                  </span>
                </div>
                <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      pct >= 85
                        ? 'bg-emerald-500'
                        : pct >= 50
                        ? 'bg-amber-500'
                        : 'bg-rose-500'
                    }`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
              <div className="mt-2 flex items-center gap-1 text-[11px] font-medium text-slate-500">
                {cat.status === 'OPTIMAL' && (
                  <span className="text-emerald-600 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> Optimal
                  </span>
                )}
                {cat.status === 'ATTENTION' && (
                  <span className="text-amber-600 flex items-center gap-1">
                    <AlertTriangle className="w-3 h-3" /> Needs Review
                  </span>
                )}
                {cat.status === 'CRITICAL' && (
                  <span className="text-rose-600 flex items-center gap-1">
                    <AlertOctagon className="w-3 h-3" /> Critical Gap
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Financial Blind-Spot Detector */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-500" />
            <h3 className="text-sm font-bold text-slate-800">
              Detected Financial Blind Spots ({blindSpots.length})
            </h3>
          </div>
          <span className="text-xs text-slate-400">
            Reviewing an alert hides it for this session. Only your provider can confirm a change.
          </span>
        </div>

        {blindSpots.length === 0 ? (
          <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 rounded-xl flex items-center gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            <span className="text-xs font-medium">
              No remaining alerts to review.
            </span>
          </div>
        ) : (
          <div className="space-y-2.5">
            {blindSpots.map((bs) => (
              <div
                key={bs.id}
                className={`p-3.5 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-all ${
                  bs.severity === 'CRITICAL'
                    ? 'bg-rose-50/50 border-rose-200 text-rose-950'
                    : 'bg-amber-50/40 border-amber-200 text-amber-950'
                }`}
              >
                <div className="flex items-start gap-2.5">
                  {bs.severity === 'CRITICAL' ? (
                    <AlertOctagon className="w-4 h-4 text-rose-600 mt-0.5 shrink-0" />
                  ) : (
                    <AlertTriangle className="w-4 h-4 text-amber-600 mt-0.5 shrink-0" />
                  )}
                  <div>
                    <h4 className="text-xs font-bold">{bs.title}</h4>
                    <p className="text-xs text-slate-600 mt-0.5">{bs.description}</p>
                    <p className="text-[11px] font-medium text-slate-500 mt-1">
                      <span className="font-semibold text-slate-700">Action:</span> {bs.fixAction}
                    </p>
                    <details className="text-sm mt-3">
                      <summary className="cursor-pointer font-semibold">Resolution steps</summary>
                      <p className="my-2">{bs.id.includes('nominee') ? 'While planning, ask the provider for its nomination form. Check spelling, relationship and shares, submit through its secure channel and retain the updated record. After a death, use the claim procedure instead.' : bs.id.includes('recurring') ? 'List payment dates, amounts and mandate IDs. Separate essential EMIs from optional subscriptions. Ask the lender about alternate payments before changing mandates. Keep confirmation and check the next statement.' : 'Gather the agreement, confirm coverage or contact permissions with the provider and keep its written response.'}</p>
                      For a death claim, open Family and select the provider for forms and a printable plan.
                    </details>
                  </div>
                </div>

                <button
                  onClick={() => onFixBlindSpot(bs.id)}
                  className="self-end sm:self-center shrink-0 px-3 py-1.5 rounded-lg bg-white border border-slate-200 hover:border-emerald-500 hover:bg-emerald-50 hover:text-emerald-700 text-slate-700 text-xs font-semibold shadow-sm transition-all flex items-center gap-1.5"
                >
                  <span>Mark reviewed</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
