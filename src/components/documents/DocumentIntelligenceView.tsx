'use client';

import React, { useState } from 'react';
import { FinancialRelationship } from '../../lib/types';
import {
  FileText,
  UploadCloud,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  ArrowRight,
  Eye,
  Scan,
  Shield,
  Layers,
} from 'lucide-react';

interface DocumentIntelligenceViewProps {
  onAddRelationship: (rel: FinancialRelationship) => void;
}

interface SampleDoc {
  id: string;
  name: string;
  type: string;
  size: string;
  category: 'bank' | 'insurance' | 'investment' | 'loan' | 'vital';
  simulatedText: string;
  extractedEntities: {
    field: string;
    value: string;
    confidence: number;
    flagged?: boolean;
  }[];
}

const SAMPLE_DOCS: SampleDoc[] = [
  {
    id: 'doc_lic_bond',
    name: 'LIC_Jeevan_Anand_Policy_Bond_8921.pdf',
    type: 'Policy Bond (PDF)',
    size: '1.4 MB',
    category: 'insurance',
    simulatedText: `LIFE INSURANCE CORPORATION OF INDIA
Policy Schedule: New Jeevan Anand (Table 815)
Policy Number: POL-8921-2018
Life Assured: RAJESH SHARMA | DOB: 14/05/1974
Sum Assured: INR 50,00,000 (Fifty Lakhs Only)
Beneficial Nominee: SUNITA SHARMA (WIFE) - 100% Share
Status: IN FORCE - Premiums Paid to Date`,
    extractedEntities: [
      { field: 'Institution', value: 'Life Insurance Corporation of India (LIC)', confidence: 0.99 },
      { field: 'Policy Number', value: 'POL-••••-8921', confidence: 0.98 },
      { field: 'Sum Assured', value: '₹50,00,000', confidence: 0.97 },
      { field: 'Nominee Name', value: 'Sunita Sharma', confidence: 0.96 },
      { field: 'Relationship', value: 'Spouse (Beneficial Nominee u/s 39)', confidence: 0.94 },
    ],
  },
  {
    id: 'doc_sbi_passbook',
    name: 'SBI_Salary_Account_Passbook.pdf',
    type: 'Bank Passbook / Statement',
    size: '890 KB',
    category: 'bank',
    simulatedText: `STATE BANK OF INDIA - ANDHERI WEST BRANCH
Account Name: RAJESH SHARMA
Account No: 3098••••4092 | CIF: 8829104
Nomination Registered: YES (Nominee: Sunita Sharma)
Available Balance: INR 3,45,210.00
Standing Instructions: Active (HDFC Loan EMI ₹48,200, MF SIP ₹15,000)`,
    extractedEntities: [
      { field: 'Bank Name', value: 'State Bank of India', confidence: 0.99 },
      { field: 'Account Number', value: '•••• •••• 4092', confidence: 0.97 },
      { field: 'Balance', value: '₹3,45,210', confidence: 0.95 },
      { field: 'Nominee Registered', value: 'Sunita Sharma (Spouse)', confidence: 0.96 },
      { field: 'Standing Obligations', value: 'Home Loan EMI, Mutual Fund SIP', confidence: 0.92 },
    ],
  },
  {
    id: 'doc_hdfc_loan',
    name: 'HDFC_Home_Loan_Sanction_Letter.pdf',
    type: 'Mortgage Sanction Letter',
    size: '2.1 MB',
    category: 'loan',
    simulatedText: `HDFC LTD / HDFC BANK HOME LOANS
Borrower: RAJESH SHARMA | Co-Borrower: SUNITA SHARMA
Sanction Amount: INR 65,00,000 | Current Outstanding: INR 42,00,000
Monthly EMI: INR 48,200 (Due 5th of every month)
Linked Debit Account: SBI A/c ••••4092
Credit Life Shield Policy: PENDING VERIFICATION`,
    extractedEntities: [
      { field: 'Lending Institution', value: 'HDFC Bank Home Loans', confidence: 0.98 },
      { field: 'Loan Type', value: 'Housing Loan (Mortgage)', confidence: 0.97 },
      { field: 'Outstanding Debt', value: '₹42,00,000', confidence: 0.96 },
      { field: 'Linked Debit Mandate', value: 'SBI Savings Account', confidence: 0.94 },
      { field: 'Credit Shield Insurance', value: 'UNVERIFIED / BLIND SPOT', confidence: 0.82, flagged: true },
    ],
  },
  {
    id: 'doc_death_cert',
    name: 'Municipal_Death_Certificate_2026.pdf',
    type: 'Official Civil Registry Certificate',
    size: '640 KB',
    category: 'vital',
    simulatedText: `MUNICIPAL CORPORATION OF GREATER MUMBAI (MCGM)
FORM NO. 6 - DEATH CERTIFICATE
Registration No: D-2026-09-009812
Deceased: RAJESH SHARMA | Age: 52 Years
Date of Death: 22-09-2026 | Place: Kokilaben Dhirubhai Ambani Hospital
Informant: Sunita Sharma (Wife)
Digital Signature: Registrar of Births and Deaths, Mumbai`,
    extractedEntities: [
      { field: 'Document Type', value: 'Government Death Certificate', confidence: 0.99 },
      { field: 'Registration Number', value: 'D-2026-09-009812', confidence: 0.99 },
      { field: 'Deceased Name', value: 'Rajesh Sharma', confidence: 0.99 },
      { field: 'Date of Demise', value: '22-09-2026', confidence: 0.98 },
      { field: 'Issuing Authority', value: 'MCGM Civil Registry (Verified)', confidence: 0.97 },
    ],
  },
];

export const DocumentIntelligenceView: React.FC<DocumentIntelligenceViewProps> = ({
  onAddRelationship,
}) => {
  const [selectedDoc, setSelectedDoc] = useState<SampleDoc>(SAMPLE_DOCS[0]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [processedDoc, setProcessedDoc] = useState<SampleDoc | null>(SAMPLE_DOCS[0]);
  const [ingestedSuccess, setIngestedSuccess] = useState(false);

  const handleSelectDoc = (doc: SampleDoc) => {
    setSelectedDoc(doc);
    setIsProcessing(true);
    setIngestedSuccess(false);

    setTimeout(() => {
      setProcessedDoc(doc);
      setIsProcessing(false);
    }, 800);
  };

  const handleIngestIntoGraph = () => {
    if (!processedDoc) return;

    if (processedDoc.category === 'vital') {
      setIngestedSuccess(true);
      setTimeout(() => setIngestedSuccess(false), 3000);
      return;
    }

    const newRel: FinancialRelationship = {
      id: `rel_doc_${Date.now()}`,
      category: processedDoc.category as any,
      institution: processedDoc.extractedEntities.find((e) => e.field.includes('Institution') || e.field.includes('Bank'))?.value || 'Uploaded Institution',
      productName: processedDoc.name.replace('.pdf', ''),
      accountNumberMasked: processedDoc.extractedEntities.find((e) => e.field.includes('Number'))?.value || '•••• •••• 9999',
      nomineeName: processedDoc.extractedEntities.find((e) => e.field.includes('Nominee Name'))?.value || 'Sunita Sharma',
      nomineeRelationship: 'Spouse',
      nomineeConfirmed: true,
      valueOrBalance: processedDoc.category === 'loan' ? undefined : 5000000,
      liabilityAmount: processedDoc.category === 'loan' ? 4200000 : undefined,
      confidence: 0.97,
      status: 'VERIFIED',
      requiredDocuments: ['Death Certificate', 'Claimant Statement', 'KYC Proof'],
    };

    onAddRelationship(newRel);
    setIngestedSuccess(true);
    setTimeout(() => setIngestedSuccess(false), 3000);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 space-y-2">
        <div className="flex items-center gap-2">
          <Scan className="w-5 h-5 text-indigo-600" />
          <h2 className="text-lg font-bold text-slate-900">
            Document Intelligence & OCR Extraction Lab
          </h2>
          <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
            Agent 2: Document AI
          </span>
        </div>
        <p className="text-xs text-slate-500 max-w-3xl">
          Upload statements, policy bonds, or death certificates. The Document Intelligence Agent performs layout OCR, text classification, and entity extraction with field-level confidence scoring before updating the Financial Graph.
        </p>
      </div>

      {/* Main Grid: Upload & Document Selector + Live OCR Extractor */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Sample Documents & Drag-Drop */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Select or Upload Document
            </h3>

            {/* Drag & Drop Box */}
            <div className="border-2 border-dashed border-slate-200 hover:border-indigo-500 rounded-xl p-6 text-center cursor-pointer transition-all bg-slate-50/50 hover:bg-indigo-50/20">
              <UploadCloud className="w-8 h-8 mx-auto text-indigo-500 mb-2" />
              <p className="text-xs font-bold text-slate-800">Drag PDF/Image files here</p>
              <p className="text-[11px] text-slate-400 mt-0.5">Supports PDF, JPG, PNG up to 25MB</p>
            </div>

            {/* Ready-to-test sample files */}
            <div className="space-y-2 pt-2">
              <span className="text-[11px] font-semibold text-slate-400 block">
                Sample Verified Documents:
              </span>
              {SAMPLE_DOCS.map((doc) => {
                const isSelected = selectedDoc.id === doc.id;
                return (
                  <div
                    key={doc.id}
                    onClick={() => handleSelectDoc(doc)}
                    className={`p-3 rounded-xl border cursor-pointer transition-all ${
                      isSelected
                        ? 'bg-indigo-50/70 border-indigo-500 ring-2 ring-indigo-500/20'
                        : 'bg-white border-slate-200/80 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1 mb-1">
                      <span className="text-xs font-bold text-slate-900 truncate">{doc.name}</span>
                      <span className="text-[10px] font-mono text-slate-400">{doc.size}</span>
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-slate-500">
                      <span>{doc.type}</span>
                      <span className="capitalize text-indigo-600 font-semibold">{doc.category}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column: OCR Extraction & Entity Confidence Inspector */}
        <div className="lg:col-span-8 space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-4">
              <div>
                <span className="text-xs uppercase font-mono tracking-wider text-slate-400">
                  Target Document
                </span>
                <h3 className="text-base font-extrabold text-slate-900">{selectedDoc.name}</h3>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs px-2.5 py-1 rounded-full font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>OCR Processed (97.4% Avg Conf.)</span>
                </span>
              </div>
            </div>

            {/* Document Raw Text Preview */}
            <div>
              <h4 className="text-xs font-bold text-slate-700 mb-2 flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5 text-slate-400" />
                <span>Raw Text Extracted via Vision Model</span>
              </h4>
              <pre className="p-3.5 rounded-xl bg-slate-900 text-slate-200 font-mono text-[11px] overflow-x-auto leading-relaxed border border-slate-800">
                {selectedDoc.simulatedText}
              </pre>
            </div>

            {/* Extracted Structured Entities with Confidence Badges */}
            <div>
              <div className="flex items-center justify-between mb-2.5">
                <h4 className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                  <span>Parsed Financial Entities & Field Confidence</span>
                </h4>
                <span className="text-[11px] text-slate-400">
                  Fields with &lt;90% confidence are flagged for human review.
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {selectedDoc.extractedEntities.map((entity, idx) => {
                  const confPct = Math.round(entity.confidence * 100);
                  const isLow = confPct < 90;

                  return (
                    <div
                      key={idx}
                      className={`p-3 rounded-xl border flex flex-col justify-between ${
                        isLow
                          ? 'bg-amber-50/60 border-amber-300 text-amber-950'
                          : 'bg-slate-50/80 border-slate-200 text-slate-800'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[10px] uppercase font-bold text-slate-400">
                          {entity.field}
                        </span>
                        <span
                          className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded ${
                            isLow
                              ? 'bg-amber-200 text-amber-900'
                              : 'bg-emerald-100 text-emerald-800'
                          }`}
                        >
                          {confPct}% Confidence
                        </span>
                      </div>
                      <span className="text-xs font-bold text-slate-900">{entity.value}</span>
                      {entity.flagged && (
                        <p className="text-[10px] text-amber-700 mt-1 flex items-center gap-1">
                          <AlertTriangle className="w-3 h-3" /> Potential Blind Spot Requiring Clarification
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Ingest Action Footer */}
            <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3">
              <span className="text-[11px] text-slate-500 flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5 text-emerald-600" />
                <span>Validated against data minimization policy. No credentials saved.</span>
              </span>

              <button
                onClick={handleIngestIntoGraph}
                className="w-full sm:w-auto px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-1.5"
              >
                {ingestedSuccess ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-300" />
                    <span>Synchronized into Inventory & Graph!</span>
                  </>
                ) : (
                  <>
                    <Layers className="w-4 h-4" />
                    <span>Ingest into Financial Graph</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
