'use client';

import React, { useState } from 'react';
import { WorkflowAction } from '../../lib/types';
import { FileText, Download, Printer, CheckCircle2, X, Shield, Building } from 'lucide-react';

interface FormPreviewModalProps {
  workflow: WorkflowAction | null;
  onClose: () => void;
}

export const FormPreviewModal: React.FC<FormPreviewModalProps> = ({ workflow, onClose }) => {
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  if (!workflow) return null;

  const handleDownload = () => {
    setDownloadSuccess(true);
    setTimeout(() => setDownloadSuccess(false), 3000);
  };

  const isLIC = workflow.institution.toLowerCase().includes('lic') || workflow.institution.toLowerCase().includes('insurance');
  const isSBI = workflow.institution.toLowerCase().includes('sbi') || workflow.institution.toLowerCase().includes('bank');
  const isDemat = workflow.institution.toLowerCase().includes('zerodha') || workflow.institution.toLowerCase().includes('cams');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className="bg-white rounded-2xl border border-slate-200 w-full max-w-3xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 border border-emerald-300 flex items-center justify-center text-emerald-700">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-extrabold text-sm text-slate-900">
                  Pre-filled Statutory Claim Form
                </h3>
                <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                  Ready to Submit
                </span>
              </div>
              <p className="text-xs text-slate-500">
                Generated from verified case data & statutory regulatory templates
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200 transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Printable Official Form Preview */}
        <div className="p-6 overflow-y-auto space-y-6 text-xs bg-slate-100/50 font-sans">
          <div className="bg-white p-8 rounded-xl border border-slate-300 shadow-sm space-y-6 max-w-2xl mx-auto">
            {/* Form Top Title */}
            <div className="text-center border-b border-slate-200 pb-4 space-y-1">
              <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400">
                Standard Statutory Document
              </span>
              <h2 className="text-base font-extrabold text-slate-900 tracking-tight">
                {isLIC && 'FORM NO. 3783 / 3801 — CLAIMANT STATEMENT (DEATH CLAIM)'}
                {isSBI && 'ANNEXURE A — APPLICATION FOR SETTLEMENT OF DECEASED ACCOUNT (WITH NOMINATION)'}
                {isDemat && 'FORM T3 — TRANSMISSION REQUEST FORM FOR REGISTERED NOMINEE'}
                {!isLIC && !isSBI && !isDemat && 'STATUTORY CLAIM DISPATCH NOTICE'}
              </h2>
              <p className="text-[11px] text-slate-500">
                To: <span className="font-semibold text-slate-800">{workflow.institution}</span> • Branch Operations
              </p>
            </div>

            {/* Case & Deceased Details Table */}
            <div className="grid grid-cols-2 gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200">
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Deceased Person</span>
                <span className="font-bold text-slate-900 text-sm">Rajesh Sharma</span>
                <p className="text-[11px] text-slate-500">Date of Demise: 22-Sep-2026</p>
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 block">AfterCare Case ID</span>
                <span className="font-mono font-bold text-emerald-700 text-sm">{workflow.caseId}</span>
                <p className="text-[11px] text-slate-500">Verification: Municipal Registry</p>
              </div>
            </div>

            {/* Account / Policy Details */}
            <div className="space-y-2 border-t border-slate-200 pt-4">
              <h4 className="font-bold text-slate-800 text-xs uppercase tracking-wide">
                Account / Instrument Identification
              </h4>
              <div className="grid grid-cols-2 gap-3 text-[11px]">
                <div className="p-2.5 rounded-lg border border-slate-200 bg-white">
                  <span className="text-slate-400 block">Instrument Name</span>
                  <span className="font-semibold text-slate-800">{workflow.title}</span>
                </div>
                <div className="p-2.5 rounded-lg border border-slate-200 bg-white">
                  <span className="text-slate-400 block">Statutory Reference</span>
                  <span className="font-semibold text-slate-800">{workflow.legalStatus}</span>
                </div>
              </div>
            </div>

            {/* Claimant / Nominee Details */}
            <div className="space-y-2 border-t border-slate-200 pt-4">
              <h4 className="font-bold text-slate-800 text-xs uppercase tracking-wide">
                Authorized Claimant Details
              </h4>
              <div className="grid grid-cols-3 gap-3 text-[11px]">
                <div className="p-2.5 rounded-lg border border-slate-200 bg-white">
                  <span className="text-slate-400 block">Claimant Name</span>
                  <span className="font-semibold text-slate-800">Sunita Sharma</span>
                </div>
                <div className="p-2.5 rounded-lg border border-slate-200 bg-white">
                  <span className="text-slate-400 block">Relationship</span>
                  <span className="font-semibold text-slate-800">Spouse / Nominee</span>
                </div>
                <div className="p-2.5 rounded-lg border border-slate-200 bg-white">
                  <span className="text-slate-400 block">KYC Status</span>
                  <span className="font-semibold text-emerald-600">Aadhaar/PAN Verified</span>
                </div>
              </div>
            </div>

            {/* Checklist of Enclosures */}
            <div className="space-y-2 border-t border-slate-200 pt-4">
              <h4 className="font-bold text-slate-800 text-xs uppercase tracking-wide">
                Enclosed Documents for Institutional Verification
              </h4>
              <ul className="space-y-1 text-[11px] text-slate-600">
                {workflow.requiredDocuments.map((doc, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Declaration & Signatures */}
            <div className="border-t border-slate-200 pt-6 space-y-4">
              <p className="text-[10px] text-slate-500 italic">
                I hereby declare that the particulars given above are true and correct to the best of my knowledge and belief. As the designated statutory beneficiary/nominee, I request the release/transmission of funds.
              </p>

              <div className="flex items-center justify-between pt-4">
                <div>
                  <span className="block text-[10px] text-slate-400">Place: Mumbai</span>
                  <span className="block text-[10px] text-slate-400">Date: {new Date().toLocaleDateString('en-IN')}</span>
                </div>
                <div className="text-right">
                  <div className="border-b border-slate-400 w-40 h-8 mb-1" />
                  <span className="text-[10px] font-bold text-slate-700">Signature of Claimant</span>
                  <span className="block text-[9px] text-slate-400">(Sunita Sharma)</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 border-t border-slate-200 bg-slate-50 flex items-center justify-between">
          <span className="text-xs text-slate-500 flex items-center gap-1.5">
            <Shield className="w-3.5 h-3.5 text-emerald-600" />
            <span>Digital verification seal attached (AfterCare Vault)</span>
          </span>

          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-200 transition-all"
            >
              Close
            </button>
            <button
              onClick={handleDownload}
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md transition-all flex items-center gap-1.5"
            >
              {downloadSuccess ? (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Dossier Downloaded!</span>
                </>
              ) : (
                <>
                  <Download className="w-4 h-4" />
                  <span>Download Pre-filled Form</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
