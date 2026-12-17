'use client';

import { Guide } from './Guide';
import React, { useState } from 'react';
import { AfterCareCase, WorkflowAction, PriorityLevel } from '../../lib/types';
import {
  AlertCircle,
  FileCheck,
  Clock,
  CheckCircle,
  ChevronRight,
  ShieldCheck,
  FileText,
  AlertTriangle,
  UserCheck,
  Send,
  XCircle,
} from 'lucide-react';

interface FamilyDashboardProps {
  afterCareCase: AfterCareCase;
  onApproveWorkflow: (workflowId: string) => void;
  onRejectWorkflow: (workflowId: string) => void;
  onPreviewForm: (workflow: WorkflowAction) => void;
}

export const FamilyDashboard: React.FC<FamilyDashboardProps> = ({
  afterCareCase,
  onApproveWorkflow,
  onRejectWorkflow,
  onPreviewForm,
}) => {
  const [selectedId,select] = useState("");
  const [activeBucket, setActiveBucket] = useState<PriorityLevel | 'ALL'>('ALL');

  const { caseId, deceasedName, safetyWindowRemainingHours, safetyWindowActive, workflows } =
    afterCareCase;

  const doFirst = workflows.filter((w) => w.priority === 'DO_FIRST');
  const claims = workflows.filter((w) => w.priority === 'CLAIMS_TRANSFERS');
  const review = workflows.filter((w) => w.priority === 'REVIEW');
  const noAction = workflows.filter((w) => w.priority === 'NO_ACTION');

  const displayedWorkflows = workflows.filter((w) => {
    if (activeBucket === 'ALL') return true;
    return w.priority === activeBucket;
  });

  const selectedWorkflow = displayedWorkflows.find(w=>w.id===selectedId) || displayedWorkflows[0];
  return (
    <div className="space-y-6">
      {/* Low Cognitive Load Header */}
      <div className="bg-gradient-to-r from-slate-900 via-navy-900 to-slate-900 text-white p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-10">
          <ShieldCheck className="w-48 h-48 text-emerald-400" />
        </div>

        <div className="max-w-2xl relative z-10 space-y-2">
          <div className="flex items-center gap-2">
            <span className="text-xs uppercase font-mono tracking-widest text-emerald-400 font-bold bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20">
              Case ID: {caseId}
            </span>
            <span className="text-xs bg-amber-500/10 text-amber-400 border border-amber-500/20 px-2 py-0.5 rounded-full font-medium flex items-center gap-1">
              <Clock className="w-3 h-3" /> 72-Hour Safety Window Active ({safetyWindowRemainingHours}h left)
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
            We are here for you and your family.
          </h1>
          <p className="text-sm text-slate-300 leading-relaxed">
            The financial ecosystem of <span className="font-semibold text-white">{deceasedName}</span> has been organized into clear, verified steps. You do not need to figure out everything today. We guide you one step at a time.
          </p>
        </div>

        {/* 4 Cognitive Triage Summary Pills */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-6 border-t border-slate-800/80 relative z-10">
          <div
            onClick={() => setActiveBucket(activeBucket === 'DO_FIRST' ? 'ALL' : 'DO_FIRST')}
            className={`p-3 rounded-xl border cursor-pointer transition-all ${
              activeBucket === 'DO_FIRST'
                ? 'bg-rose-500/20 border-rose-500 ring-2 ring-rose-500/30'
                : 'bg-slate-800/60 border-slate-700/60 hover:bg-slate-800'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-rose-400 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
                🔴 Do First
              </span>
              <span className="text-lg font-mono font-bold text-white">{doFirst.length}</span>
            </div>
            <p className="text-[11px] text-slate-400 mt-1">Urgent claims & debt freeze</p>
          </div>

          <div
            onClick={() => setActiveBucket(activeBucket === 'CLAIMS_TRANSFERS' ? 'ALL' : 'CLAIMS_TRANSFERS')}
            className={`p-3 rounded-xl border cursor-pointer transition-all ${
              activeBucket === 'CLAIMS_TRANSFERS'
                ? 'bg-amber-500/20 border-amber-500 ring-2 ring-amber-500/30'
                : 'bg-slate-800/60 border-slate-700/60 hover:bg-slate-800'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-amber-400 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-amber-500" />
                🟠 Claims & Transfers
              </span>
              <span className="text-lg font-mono font-bold text-white">{claims.length}</span>
            </div>
            <p className="text-[11px] text-slate-400 mt-1">Banks, Demat, Mutual Funds</p>
          </div>

          <div
            onClick={() => setActiveBucket(activeBucket === 'REVIEW' ? 'ALL' : 'REVIEW')}
            className={`p-3 rounded-xl border cursor-pointer transition-all ${
              activeBucket === 'REVIEW'
                ? 'bg-yellow-500/20 border-yellow-500 ring-2 ring-yellow-500/30'
                : 'bg-slate-800/60 border-slate-700/60 hover:bg-slate-800'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-yellow-400 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-yellow-500" />
                🟡 Review Obligations
              </span>
              <span className="text-lg font-mono font-bold text-white">{review.length}</span>
            </div>
            <p className="text-[11px] text-slate-400 mt-1">SIP cancellation, Card debts</p>
          </div>

          <div
            onClick={() => setActiveBucket(activeBucket === 'NO_ACTION' ? 'ALL' : 'NO_ACTION')}
            className={`p-3 rounded-xl border cursor-pointer transition-all ${
              activeBucket === 'NO_ACTION'
                ? 'bg-emerald-500/20 border-emerald-500 ring-2 ring-emerald-500/30'
                : 'bg-slate-800/60 border-slate-700/60 hover:bg-slate-800'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                🟢 No Immediate Action
              </span>
              <span className="text-lg font-mono font-bold text-white">{noAction.length}</span>
            </div>
            <p className="text-[11px] text-slate-400 mt-1">Subscriptions, utilities</p>
          </div>
        </div>
      </div>

      {/* Main Content: Tasks List + Task Execution Drawer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Action Items List */}
        <div className="lg:col-span-5 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900">
              Organized Action Tasks ({displayedWorkflows.length})
            </h3>
            {activeBucket !== 'ALL' && (
              <button
                onClick={() => setActiveBucket('ALL')}
                className="text-xs text-emerald-600 hover:underline font-semibold"
              >
                Clear filter
              </button>
            )}
          </div>

          <div className="space-y-2.5 max-h-[620px] overflow-y-auto pr-1">
            {displayedWorkflows.map((wf) => {
              const isSelected = selectedWorkflow?.id === wf.id;
              let priorityBadge = 'bg-rose-50 text-rose-700 border-rose-200';
              if (wf.priority === 'CLAIMS_TRANSFERS')
                priorityBadge = 'bg-amber-50 text-amber-700 border-amber-200';
              if (wf.priority === 'REVIEW')
                priorityBadge = 'bg-yellow-50 text-yellow-700 border-yellow-200';
              if (wf.priority === 'NO_ACTION')
                priorityBadge = 'bg-emerald-50 text-emerald-700 border-emerald-200';

              return (
                <div
                  key={wf.id}
                  role="button" tabIndex={0} onKeyDown={e=>{if(e.key==="Enter") e.currentTarget.click()}} onClick={() => {select(wf.id); if(innerWidth<1024) document.getElementById("plan")?.scrollIntoView()}}
                  className={`p-4 rounded-xl border cursor-pointer transition-all bg-white ${
                    isSelected
                      ? 'border-emerald-500 ring-2 ring-emerald-500/20 shadow-md'
                      : 'border-slate-200/80 hover:border-slate-300 hover:shadow-sm'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${priorityBadge}`}>
                      {wf.priority.replace('_', ' ')}
                    </span>
                    <span className="text-[11px] font-medium text-slate-400 flex items-center gap-1">
                      <Clock className="w-3 h-3" /> Target: {wf.urgencyDays} Days
                    </span>
                  </div>

                  <h4 className="text-xs font-bold text-slate-900 line-clamp-1">{wf.title}</h4>
                  <p className="text-[11px] text-slate-500 line-clamp-1">{wf.institution}</p>

                  <div className="mt-2.5 pt-2 border-t border-slate-100 flex items-center justify-between text-[11px]">
                    <span className="text-slate-500 font-medium">
                      Status:
                      <span
                        className={`ml-1 font-bold ${
                          wf.approvalStatus === 'APPROVED'
                            ? 'text-emerald-600'
                            : 'text-amber-600'
                        }`}
                      >
                        {wf.approvalStatus === 'APPROVED' ? 'Family Approved' : wf.approvalStatus==='DISPUTED' ? 'Review requested' : 'Awaiting Authorization'}
                      </span>
                    </span>
                    <ChevronRight className="w-4 h-4 text-slate-400" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Human-in-the-Loop Approval & Explainer Drawer */}
        <div id="plan" className="scroll-mt-24 lg:col-span-7 bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 flex flex-col justify-between space-y-6">
          {selectedWorkflow ? (
            <div className="space-y-6">
              {/* Task Header */}
              <div>
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Workflow #{selectedWorkflow.id}
                  </span>
                  <span
                    className={`text-xs px-2.5 py-0.5 rounded-full font-bold border ${
                      selectedWorkflow.approvalStatus === 'APPROVED'
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                        : 'bg-amber-50 text-amber-700 border-amber-200'
                    }`}
                  >
                    {selectedWorkflow.approvalStatus}
                  </span>
                </div>
                <h2 className="text-lg font-extrabold text-slate-900">
                  {selectedWorkflow.title}
                </h2>
                <p className="text-xs font-semibold text-emerald-600 mt-0.5">
                  {selectedWorkflow.institution}
                </p>
              </div>

              <Guide key={selectedWorkflow.id} task={selectedWorkflow}/>
              {/* Human-in-the-Loop Guardrail Notice */}
              <div className="p-3 rounded-xl bg-amber-50/70 border border-amber-200 text-amber-950 text-xs flex items-start gap-2.5">
                <AlertTriangle className="w-4 h-4 text-amber-600 mt-0.5 shrink-0" />
                <div>
                  <span className="font-bold">Human Authorization Required:</span>
                  <p className="text-[11px] text-amber-900 mt-0.5">
                    Under AfterCare safety policy, AI cannot autonomously close accounts, file claims, or move money. Submissions require explicit authorization from authorized family members.
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-20 text-slate-400">
              <FileText className="w-10 h-10 mx-auto mb-2 text-slate-300" />
              <p className="text-xs">Select any workflow from the list to view instructions and authorize submission.</p>
            </div>
          )}

          {/* Action Footer Buttons */}
          {selectedWorkflow && (
            <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
              

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 w-full">
                <button
                  onClick={() => onPreviewForm(selectedWorkflow)}
                  className="flex-1 sm:flex-none px-3.5 py-2 rounded-xl border border-slate-200 hover:bg-slate-100 text-slate-700 text-xs font-semibold transition-all flex items-center justify-center gap-1.5"
                >
                  <FileText className="w-4 h-4 text-emerald-600" />
                  <span>Print plan</span>
                </button>

                <button
                  onClick={() => onRejectWorkflow(selectedWorkflow.id)}
                  className="flex-1 sm:flex-none px-3.5 py-2 rounded-xl border border-slate-200 hover:bg-slate-100 text-slate-700 text-xs font-semibold transition-all flex items-center justify-center gap-1.5"
                >
                  <XCircle className="w-4 h-4 text-slate-400" />
                  <span>Flag dispute</span>
                </button>

                <button
                  onClick={() => {if(selectedWorkflow.approvalStatus!=="DISPUTED" || window.confirm("Has the dispute been resolved in writing? Continue only to simulate approval.")) onApproveWorkflow(selectedWorkflow.id)}}
                  disabled={selectedWorkflow.approvalStatus === 'APPROVED'}
                  className={`flex-1 sm:flex-none px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-sm flex items-center justify-center gap-1.5 ${
                    selectedWorkflow.approvalStatus === 'APPROVED'
                      ? 'bg-emerald-100 text-emerald-800 cursor-not-allowed'
                      : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-emerald-700/20'
                  }`}
                >
                  {selectedWorkflow.approvalStatus === 'APPROVED' ? (
                    <>
                      <CheckCircle className="w-4 h-4 text-emerald-600" />
                      <span>Demo approved</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Simulate approval</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
