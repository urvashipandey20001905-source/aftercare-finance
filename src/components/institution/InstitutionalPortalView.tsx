'use client';

import React, { useState } from 'react';
import { WorkflowAction } from '../../lib/types';
import {
  Building2,
  CheckCircle2,
  Clock,
  FileCheck,
  Send,
  ShieldCheck,
  AlertCircle,
  Eye,
  FileText,
  BadgeCheck,
} from 'lucide-react';

interface InstitutionalPortalViewProps {
  workflows: WorkflowAction[];
  onSettleWorkflow: (workflowId: string) => void;
  onPreviewForm: (workflow: WorkflowAction) => void;
}

export const InstitutionalPortalView: React.FC<InstitutionalPortalViewProps> = ({
  workflows,
  onSettleWorkflow,
  onPreviewForm,
}) => {
  const [selectedInst, setSelectedInst] = useState<string>('all');
  const [settledSuccessId, setSettledSuccessId] = useState<string | null>(null);

  // Filter workflows that have been approved by the family and are ready for institutional execution
  const authorizedWorkflows = workflows.filter((w) => w.approvalStatus === 'APPROVED' || w.institutionStatus !== 'NOT_SUBMITTED');

  const filtered = workflows.filter((w) => {
    if (selectedInst === 'all') return true;
    return w.institution.toLowerCase().includes(selectedInst.toLowerCase());
  });

  const handleSettle = (wfId: string) => {
    onSettleWorkflow(wfId);
    setSettledSuccessId(wfId);
    setTimeout(() => setSettledSuccessId(null), 3000);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-slate-900 to-navy-900 text-white rounded-2xl border border-slate-800 p-6 sm:p-8 shadow-xl relative overflow-hidden">
        <div className="max-w-2xl relative z-10 space-y-2">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono uppercase tracking-widest text-emerald-400 font-bold bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20">
              B2B Institutional Adapter
            </span>
            <span className="text-xs text-slate-400">
              Sections 49–51 & 85: Digital Post-Life Servicing Layer
            </span>
          </div>

          <h2 className="text-2xl font-extrabold tracking-tight">
            Institutional Partner Servicing Portal
          </h2>
          <p className="text-xs text-slate-300 leading-relaxed">
            Banks, Insurers, and Asset Management Companies license AfterCare to eliminate fragmented branch visits and receive structured, KYC-verified claim submissions with 100% complete statutory documentation.
          </p>
        </div>

        {/* Institution Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 mt-6 pt-6 border-t border-slate-800 text-xs">
          <span className="text-slate-400 mr-1">Switch Institution View:</span>
          {[
            { id: 'all', label: 'All Institutions' },
            { id: 'lic', label: 'LIC of India' },
            { id: 'sbi', label: 'State Bank of India' },
            { id: 'icici', label: 'ICICI Prudential' },
            { id: 'hdfc', label: 'HDFC Bank' },
            { id: 'zerodha', label: 'Zerodha / CDSL' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setSelectedInst(item.id)}
              className={`px-3 py-1.5 rounded-xl font-medium transition-all ${
                selectedInst === item.id
                  ? 'bg-emerald-500 text-slate-950 font-bold shadow-sm'
                  : 'bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Dispatched Claim Batches Table */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
        <div className="p-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-50/50">
          <div>
            <h3 className="text-sm font-bold text-slate-900">
              Family-Authorized Claim Submissions ({filtered.length})
            </h3>
            <p className="text-xs text-slate-500">
              Each submission arrives with complete digital KYC, municipal death verification, and pre-filled statutory forms.
            </p>
          </div>

          <div className="text-xs font-semibold text-slate-600 bg-white px-3 py-1.5 rounded-xl border border-slate-200">
            Target SLA: <span className="text-emerald-600 font-bold">15 Days (RBI) / 30 Days (IRDAI)</span>
          </div>
        </div>

        <div className="divide-y divide-slate-100">
          {filtered.map((wf) => {
            const isCompleted = wf.institutionStatus === 'COMPLETED';
            const isFamilyApproved = wf.approvalStatus === 'APPROVED';

            return (
              <div
                key={wf.id}
                className="p-5 hover:bg-slate-50/80 transition-all flex flex-col lg:flex-row lg:items-center justify-between gap-4"
              >
                <div className="space-y-1.5 max-w-xl">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold text-slate-400">
                      Case: {wf.caseId}
                    </span>
                    <span className="text-xs font-bold text-slate-900">• {wf.institution}</span>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                        isCompleted
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          : isFamilyApproved
                          ? 'bg-blue-50 text-blue-700 border-blue-200'
                          : 'bg-amber-50 text-amber-700 border-amber-200'
                      }`}
                    >
                      {isCompleted ? 'SETTLED & DISCHARGED' : isFamilyApproved ? 'READY FOR SETTLEMENT' : 'PENDING FAMILY APPROVAL'}
                    </span>
                  </div>

                  <h4 className="text-sm font-bold text-slate-900">{wf.title}</h4>
                  <p className="text-xs text-slate-600">{wf.legalStatus}</p>

                  <div className="flex flex-wrap items-center gap-2 pt-1 text-[11px] text-slate-500">
                    <span className="flex items-center gap-1">
                      <FileCheck className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{wf.requiredDocuments.length} Documents Attached</span>
                    </span>
                    <span>•</span>
                    <span>Beneficiary: <strong className="text-slate-700">Sunita Sharma (Spouse)</strong></span>
                  </div>
                </div>

                {/* Institution Action Buttons */}
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => onPreviewForm(wf)}
                    className="px-3.5 py-2 rounded-xl border border-slate-200 hover:bg-slate-100 text-slate-700 text-xs font-semibold transition-all flex items-center gap-1.5"
                  >
                    <Eye className="w-3.5 h-3.5 text-slate-500" />
                    <span>Inspect Form</span>
                  </button>

                  <button
                    onClick={() => handleSettle(wf.id)}
                    disabled={isCompleted || !isFamilyApproved}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-sm flex items-center gap-1.5 ${
                      isCompleted
                        ? 'bg-emerald-100 text-emerald-800 cursor-not-allowed'
                        : !isFamilyApproved
                        ? 'bg-slate-100 text-slate-400 cursor-not-allowed border border-slate-200'
                        : 'bg-slate-900 hover:bg-slate-800 text-white'
                    }`}
                  >
                    {isCompleted ? (
                      <>
                        <BadgeCheck className="w-4 h-4 text-emerald-600" />
                        <span>Payout Released</span>
                      </>
                    ) : (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                        <span>Execute & Release Settlement</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
