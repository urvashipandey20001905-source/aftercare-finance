'use client';

import React, { useState } from 'react';
import { FinancialRelationship } from '../../lib/types';
import { GitFork, Layers, Info, CheckCircle2, AlertTriangle, ArrowRight } from 'lucide-react';

interface FinancialGraphViewProps {
  relationships: FinancialRelationship[];
  personName: string;
}

export const FinancialGraphView: React.FC<FinancialGraphViewProps> = ({
  relationships,
  personName,
}) => {
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>('rel_sbi_savings');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');

  const filteredRelationships = relationships.filter((rel) => {
    if (categoryFilter === 'all') return true;
    return rel.category === categoryFilter;
  });

  const selectedRel = relationships.find((r) => r.id === selectedNodeId);

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
      {/* Header & Controls */}
      <div className="p-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-50/50">
        <div>
          <div className="flex items-center gap-2">
            <GitFork className="w-5 h-5 text-indigo-600" />
            <h2 className="text-base font-bold text-slate-900">
              Relationships
            </h2>
            <span className="text-xs bg-indigo-50 text-indigo-700 font-semibold px-2 py-0.5 rounded-full border border-indigo-200">
              {filteredRelationships.length} of {relationships.length}
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Filter by type to narrow the map.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-1.5 bg-white p-1 rounded-xl border border-slate-200 text-xs">
          {['all', 'bank', 'insurance', 'investment', 'loan', 'recurring'].map((cat) => (
            <button
              key={cat}
              aria-pressed={categoryFilter === cat}
              onClick={() => {
                setCategoryFilter(cat);
                setSelectedNodeId(relationships.find(r => cat === "all" || r.category === cat)?.id ?? null);
              }}
              className={`px-2.5 py-1 rounded-lg capitalize font-medium transition-all ${
                categoryFilter === cat
                  ? 'bg-slate-900 text-white font-semibold shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              {cat === 'all' ? 'All Relationships' : cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-slate-100 min-h-[500px]">
        {/* Interactive Visual Graph Canvas */}
        <div className="lg:col-span-2 p-6 flex flex-col items-center justify-center relative bg-gradient-to-b from-slate-950 via-slate-900 to-navy-950 text-white overflow-hidden">
          {/* Subtle Grid Background */}
          <div
            className="absolute inset-0 opacity-15"
            style={{
              backgroundImage: 'radial-gradient(circle, #64748b 1px, transparent 1px)',
              backgroundSize: '24px 24px',
            }}
          />

          {/* Central Root Node (The Person) */}
          <div className="z-10 flex flex-col items-center mb-8">
            <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-emerald-500 to-teal-400 p-1 shadow-xl shadow-emerald-500/20 ring-4 ring-emerald-500/20 flex items-center justify-center transform hover:scale-105 transition-all">
              <div className="w-full h-full rounded-full bg-slate-950 flex flex-col items-center justify-center p-2 text-center">
                <span className="text-[10px] uppercase font-bold text-emerald-400 tracking-wider">
                  Person
                </span>
                <span className="text-xs font-bold text-white truncate max-w-[70px]">
                  {personName.split(' ')[0]}
                </span>
              </div>
            </div>
            <span className="text-xs font-semibold text-slate-300 mt-1.5">
              {personName}
            </span>
          </div>

          {/* Radial Categories Distribution */}
          <div className="nodes w-full max-w-2xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 z-10">
            {filteredRelationships.map((rel) => {
              const isSelected = selectedNodeId === rel.id;
              let borderBadge = 'border-blue-500/40 text-blue-400 bg-blue-500/10';
              let indicatorColor = 'bg-blue-500';

              if (rel.category === 'insurance') {
                borderBadge = 'border-emerald-500/40 text-emerald-400 bg-emerald-500/10';
                indicatorColor = 'bg-emerald-500';
              } else if (rel.category === 'investment') {
                borderBadge = 'border-purple-500/40 text-purple-400 bg-purple-500/10';
                indicatorColor = 'bg-purple-500';
              } else if (rel.category === 'loan') {
                borderBadge = 'border-rose-500/40 text-rose-400 bg-rose-500/10';
                indicatorColor = 'bg-rose-500';
              } else if (rel.category === 'recurring') {
                borderBadge = 'border-amber-500/40 text-amber-400 bg-amber-500/10';
                indicatorColor = 'bg-amber-500';
              }

              return (
                <div role="button" tabIndex={0} aria-pressed={isSelected}
                  onKeyDown={e=>{if(e.key==="Enter" || e.key===" ") { e.preventDefault(); e.currentTarget.click(); }}}
                  key={rel.id}
                  onClick={() => {setSelectedNodeId(rel.id); if(window.innerWidth<1024) document.getElementById("details")?.scrollIntoView();}}
                  className={`p-3 rounded-xl cursor-pointer transition-all border backdrop-blur-md ${
                    isSelected
                      ? 'bg-slate-800/90 border-emerald-400 ring-2 ring-emerald-500/30 scale-[1.02] shadow-lg shadow-black/40'
                      : 'bg-slate-900/60 border-slate-700/60 hover:bg-slate-800/60 hover:border-slate-600'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1 mb-1">
                    <span className={`text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded border ${borderBadge}`}>
                      {rel.category}
                    </span>
                    <span className="text-[10px] font-mono text-slate-400 truncate">
                      {rel.accountNumberMasked}
                    </span>
                  </div>

                  <h4 className="text-xs font-bold text-white truncate">{rel.institution}</h4>
                  <p className="text-[11px] text-slate-300 truncate">{rel.productName}</p>

                  <div className="mt-2 pt-2 border-t border-slate-800 flex items-center justify-between text-[11px]">
                    <span className="text-slate-400">Nominee:</span>
                    <span className={`font-semibold ${rel.nomineeConfirmed ? 'text-emerald-400' : 'text-rose-400'}`}>
                      {rel.nomineeName ? rel.nomineeName.split(' ')[0] : 'None'}
                    </span>
                  </div>

                  {rel.linkedAccountId && (
                    <div className="mt-1 flex items-center gap-1 text-[10px] text-amber-300 bg-amber-500/10 px-1.5 py-0.5 rounded border border-amber-500/20">
                      <span className="font-semibold">Linked:</span> {relationships.find(r=>r.id===rel.linkedAccountId)?.productName || "Account"}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-6 z-10 flex flex-wrap justify-center items-center gap-4 text-xs text-slate-400">
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-500" /> Bank
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> Insurance
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-purple-500" /> Investment
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500" /> Loan/Liability
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500" /> Recurring
            </span>
          </div>
        </div>

        {/* Selected Record details Drawer */}
        <div id="details" className="scroll-mt-24 p-6 bg-slate-50 flex flex-col justify-between space-y-6">
          {selectedRel ? (
            <div className="space-y-5">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs uppercase font-bold tracking-wider text-slate-500">
                    Entity Inspector
                  </span>
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full font-semibold border ${
                      selectedRel.status === 'VERIFIED'
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                        : 'bg-amber-50 text-amber-700 border-amber-200'
                    }`}
                  >
                    {selectedRel.status} ({(selectedRel.confidence * 100).toFixed(0)}% Conf.)
                  </span>
                </div>
                <h3 className="text-base font-bold text-slate-900">{selectedRel.institution}</h3>
                <p className="text-xs text-slate-600">{selectedRel.productName}</p>
                <p className="text-xs font-mono text-slate-400 mt-0.5">{selectedRel.accountNumberMasked}</p>
              </div>

              {/* Balance / Value / Liability */}
              <div className="p-3.5 bg-white rounded-xl border border-slate-200 shadow-sm">
                <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">
                  {selectedRel.category === 'loan' ? 'Outstanding Debt' : 'Estimated Asset Value'}
                </span>
                <p className={`text-xl font-extrabold mt-0.5 ${selectedRel.category === 'loan' ? 'text-rose-600' : 'text-slate-900'}`}>
                  ₹{((selectedRel.valueOrBalance || selectedRel.liabilityAmount || 0)).toLocaleString('en-IN')}
                </p>
              </div>

              {/* Nominee Details */}
              <div className="p-3.5 bg-white rounded-xl border border-slate-200 space-y-1.5 shadow-sm">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-600">Registered Nominee</span>
                  <span
                    className={`font-semibold flex items-center gap-1 ${
                      selectedRel.nomineeConfirmed ? 'text-emerald-600' : 'text-rose-600'
                    }`}
                  >
                    {selectedRel.nomineeConfirmed ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" /> Confirmed
                      </>
                    ) : (
                      <>
                        <AlertTriangle className="w-3.5 h-3.5" /> Unregistered
                      </>
                    )}
                  </span>
                </div>
                <p className="text-xs text-slate-900 font-bold">
                  {selectedRel.nomineeName || 'None on record'}
                </p>
                {selectedRel.nomineeRelationship && (
                  <p className="text-[11px] text-slate-500">
                    Relationship: {selectedRel.nomineeRelationship}
                  </p>
                )}
              </div>

              {/* Cross-Entity Dependency Warning */}
              {selectedRel.linkedAccountId && (
                <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-amber-900 text-xs space-y-1">
                  <div className="flex items-center gap-1.5 font-bold">
                    <AlertTriangle className="w-4 h-4 text-amber-600" />
                    <span>Cross-Entity Dependency Detected</span>
                  </div>
                  <p className="text-[11px] text-amber-800">
                    Auto-debit from <span className="font-semibold">SBI Savings Account</span>. If the bank freezes the savings account on death notification, payments will fail and trigger penalty fees.
                  </p>
                </div>
              )}

              {/* Required Documents */}
              <div>
                <h4 className="text-xs font-bold text-slate-700 mb-2">
                  Document Checklists Required for Transmission
                </h4>
                <ul className="space-y-1.5">
                  {selectedRel.requiredDocuments.map((doc, idx) => (
                    <li
                      key={idx}
                      className="text-xs text-slate-600 flex items-start gap-2 bg-white p-2 rounded-lg border border-slate-100"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ) : (
            <div className="text-center py-12 text-slate-400">
              <Info className="w-8 h-8 mx-auto mb-2 text-slate-300" />
              <p className="text-xs">Click any node on the graph to inspect its relationships and dependencies.</p>
            </div>
          )}

          <div className="text-[11px] text-slate-400 border-t border-slate-200 pt-3">
            <span className="font-semibold text-slate-600">Graph Theory in FinTech:</span> Neo4j/Cypher model ensures holistic family financial mapping instead of siloed account management.
          </div>
        </div>
      </div>
    </div>
  );
};
