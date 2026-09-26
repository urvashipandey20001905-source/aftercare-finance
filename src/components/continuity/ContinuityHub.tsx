'use client';

import React, { useState } from 'react';
import { FinancialRelationship, ReadinessAssessment } from '../../lib/types';
import { ReadinessCard } from '../readiness/ReadinessCard';
import {
  Building2,
  Shield,
  TrendingUp,
  CreditCard,
  RefreshCw,
  Plus,
  Lock,
  Eye,
  CheckCircle2,
  AlertTriangle,
  History,
} from 'lucide-react';

interface ContinuityHubProps {
  relationships: FinancialRelationship[];
  assessment: ReadinessAssessment;
  onFixBlindSpot: (blindSpotId: string) => void;
  onAddRelationship: (rel: FinancialRelationship) => void;
}

export const ContinuityHub: React.FC<ContinuityHubProps> = ({
  relationships,
  assessment,
  onFixBlindSpot,
  onAddRelationship,
}) => {
  const [activeTab, setActiveTab] = useState<'inventory' | 'privacy'>('inventory');
  const [showAddModal, setShowAddModal] = useState(false);

  // Quick state for new relationship form
  const [newInstitution, setNewInstitution] = useState('');
  const [newProduct, setNewProduct] = useState('');
  const [newCategory, setNewCategory] = useState<'bank' | 'insurance' | 'investment' | 'loan' | 'recurring'>('bank');
  const [newNominee, setNewNominee] = useState('');
  const [newValue, setNewValue] = useState('');

  const handleCreateRelationship = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newInstitution || !newProduct) return;

    const newRel: FinancialRelationship = {
      id: `rel_custom_${Date.now()}`,
      category: newCategory,
      institution: newInstitution,
      productName: newProduct,
      accountNumberMasked: '•••• •••• ' + Math.floor(1000 + Math.random() * 9000),
      nomineeName: newNominee || undefined,
      nomineeRelationship: newNominee ? 'Designated Nominee' : undefined,
      nomineeConfirmed: Boolean(newNominee),
      valueOrBalance: newCategory === 'loan' ? undefined : Number(newValue) || 100000,
      liabilityAmount: newCategory === 'loan' ? Number(newValue) || 100000 : undefined,
      confidence: 0.95,
      status: 'VERIFIED',
      requiredDocuments: ['Death Certificate', 'Nominee KYC (PAN/Aadhaar)'],
    };

    onAddRelationship(newRel);
    setShowAddModal(false);
    setNewInstitution('');
    setNewProduct('');
    setNewNominee('');
    setNewValue('');
  };

  return (
    <div className="space-y-6">
      {/* Readiness Assessment & Blind Spot Banner */}
      <ReadinessCard assessment={assessment} onFixBlindSpot={onFixBlindSpot} />

      {/* Sub Tabs: Inventory vs Privacy Center */}
      <div className="flex items-center justify-between border-b border-slate-200 pb-2">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab('inventory')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeTab === 'inventory'
                ? 'bg-slate-900 text-white'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            Financial Inventory ({relationships.length})
          </button>
          <button
            onClick={() => setActiveTab('privacy')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeTab === 'privacy'
                ? 'bg-slate-900 text-white'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <Lock className="w-3.5 h-3.5 text-emerald-500" />
            <span>Data Minimization & Consent Center</span>
          </button>
        </div>

        {activeTab === 'inventory' && (
          <button
            onClick={() => setShowAddModal(true)}
            className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-sm transition-all flex items-center gap-1.5"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Relationship</span>
          </button>
        )}
      </div>

      {/* Tab 1: Financial Inventory List */}
      {activeTab === 'inventory' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {relationships.map((rel) => {
            let catColor = 'text-blue-600 bg-blue-50 border-blue-200';
            if (rel.category === 'insurance') catColor = 'text-emerald-600 bg-emerald-50 border-emerald-200';
            if (rel.category === 'investment') catColor = 'text-purple-600 bg-purple-50 border-purple-200';
            if (rel.category === 'loan') catColor = 'text-rose-600 bg-rose-50 border-rose-200';
            if (rel.category === 'recurring') catColor = 'text-amber-600 bg-amber-50 border-amber-200';

            return (
              <div
                key={rel.id}
                className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-1 mb-2">
                    <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border ${catColor}`}>
                      {rel.category}
                    </span>
                    <span className="text-[11px] font-mono text-slate-400">
                      {rel.accountNumberMasked}
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-slate-900">{rel.institution}</h3>
                  <p className="text-xs text-slate-500">{rel.productName}</p>

                  <div className="mt-3 p-2.5 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between text-xs">
                    <span className="text-slate-500">
                      {rel.category === 'loan' ? 'Liability' : 'Asset Value'}
                    </span>
                    <span className={`font-bold ${rel.category === 'loan' ? 'text-rose-600' : 'text-slate-900'}`}>
                      ₹{(rel.valueOrBalance || rel.liabilityAmount || 0).toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1.5">
                    <span className="text-slate-500">Nominee:</span>
                    <span className={`font-semibold ${rel.nomineeConfirmed ? 'text-emerald-600' : 'text-rose-600'}`}>
                      {rel.nomineeName || 'None (Blind Spot)'}
                    </span>
                  </div>
                  {rel.nomineeConfirmed ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  ) : (
                    <AlertTriangle className="w-4 h-4 text-rose-500" />
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Tab 2: Privacy, Consent & Data Minimization Center */}
      {activeTab === 'privacy' && (
        <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm space-y-6">
          <div className="max-w-2xl space-y-1">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Shield className="w-5 h-5 text-emerald-600" />
              <span>Privacy-First Architecture & Data Minimization</span>
            </h3>
            <p className="text-xs text-slate-500">
              AfterCare never stores passwords, card CVVs, or UPI PINs. We store only metadata proofs and authorized relationship pointers.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
              <span className="text-xs font-bold text-emerald-700">1. Data Minimization</span>
              <p className="text-[11px] text-slate-600">
                Collect only what is legally necessary to construct the family continuity map.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
              <span className="text-xs font-bold text-emerald-700">2. Consent Revocation</span>
              <p className="text-[11px] text-slate-600">
                Instantly revoke authorized institutional adapters or family member view rights at any time.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
              <span className="text-xs font-bold text-emerald-700">3. Immutable Audit Log</span>
              <p className="text-[11px] text-slate-600">
                Every access records WHO accessed WHAT, WHEN, and for which workflow purpose.
              </p>
            </div>
          </div>

          {/* Access History Log Table */}
          <div className="space-y-3 pt-4 border-t border-slate-100">
            <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wide flex items-center gap-1.5">
              <History className="w-3.5 h-3.5 text-slate-500" />
              <span>Audit Access Log (WHO $\rightarrow$ WHAT $\rightarrow$ WHEN $\rightarrow$ WHY)</span>
            </h4>

            <div className="divide-y divide-slate-100 border border-slate-100 rounded-xl overflow-hidden text-xs">
              {[
                { who: 'Rajesh Sharma (Owner)', what: 'SBI Savings Account Statement', when: 'Today, 14:22', why: 'Financial Inventory Sync' },
                { who: 'Document AI Agent', what: 'LIC Policy Bond PDF', when: 'Today, 14:23', why: 'Entity OCR & Nominee Verification' },
                { who: 'Rohit Sharma (Trusted Contact)', what: 'Readiness Score View', when: 'Yesterday, 18:05', why: 'Emergency Preparedness Review' },
              ].map((log, idx) => (
                <div key={idx} className="p-3 bg-slate-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="space-y-0.5">
                    <span className="font-bold text-slate-800">{log.who}</span>
                    <p className="text-slate-500 text-[11px]">Accessed: {log.what}</p>
                  </div>
                  <div className="text-right sm:text-right">
                    <span className="text-[10px] font-mono text-slate-400">{log.when}</span>
                    <p className="text-emerald-700 font-semibold text-[11px]">{log.why}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Add Relationship Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-2xl border border-slate-200 w-full max-w-md p-6 space-y-4 shadow-xl">
            <h3 className="text-base font-bold text-slate-900">Add Financial Relationship</h3>
            <form onSubmit={handleCreateRelationship} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Category</label>
                <select
                  value={newCategory}
                  onChange={(e: any) => setNewCategory(e.target.value)}
                  className="w-full p-2 rounded-xl border border-slate-200 bg-slate-50"
                >
                  <option value="bank">Bank Account / FD</option>
                  <option value="insurance">Insurance Policy</option>
                  <option value="investment">Investment / Demat / MF</option>
                  <option value="loan">Loan / Credit Liability</option>
                  <option value="recurring">Recurring SIP / Mandate</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Financial Institution</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Axis Bank, Tata AIA, Zerodha"
                  value={newInstitution}
                  onChange={(e) => setNewInstitution(e.target.value)}
                  className="w-full p-2 rounded-xl border border-slate-200"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Product Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Prestige Savings, Term Life Plan"
                  value={newProduct}
                  onChange={(e) => setNewProduct(e.target.value)}
                  className="w-full p-2 rounded-xl border border-slate-200"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Estimated Asset or Debt Amount (₹)</label>
                <input
                  type="number"
                  placeholder="e.g. 500000"
                  value={newValue}
                  onChange={(e) => setNewValue(e.target.value)}
                  className="w-full p-2 rounded-xl border border-slate-200"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Registered Nominee (Optional)</label>
                <input
                  type="text"
                  placeholder="e.g. Sunita Sharma"
                  value={newNominee}
                  onChange={(e) => setNewNominee(e.target.value)}
                  className="w-full p-2 rounded-xl border border-slate-200"
                />
              </div>

              <div className="pt-3 flex items-center justify-end gap-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-3.5 py-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold shadow-sm"
                >
                  Save Relationship
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
