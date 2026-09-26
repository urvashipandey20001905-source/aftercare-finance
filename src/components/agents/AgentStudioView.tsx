'use client';

import React, { useState } from 'react';
import {
  Cpu,
  ShieldAlert,
  ShieldCheck,
  Terminal,
  Layers,
  ChevronRight,
  Sparkles,
  FileCode,
  Lock,
  CheckCircle2,
  XCircle,
} from 'lucide-react';

interface AgentSpec {
  id: string;
  name: string;
  role: string;
  iconColor: string;
  purpose: string;
  systemPrompt: string;
  permittedTools: string[];
  forbiddenTools: string[];
  sampleOutputJson: any;
}

const AGENTS_LIST: AgentSpec[] = [
  {
    id: 'agent_orchestrator',
    name: 'Orchestrator Agent',
    role: 'Central Workflow Conductor',
    iconColor: 'text-indigo-600 bg-indigo-50 border-indigo-200',
    purpose: 'Coordinates all 6 specialized agents, manages lifecycle transitions from death verification through family triage.',
    systemPrompt: `You are the Master Orchestrator for AfterCare Finance. Your responsibility is to sequence discovery, classification, regulatory RAG retrieval, and human authorization. You must NEVER execute financial transactions or bypass the 72-hour safety window.`,
    permittedTools: ['dispatch_agent()', 'check_safety_window()', 'verify_case_status()', 'route_to_rules_engine()'],
    forbiddenTools: ['execute_transaction()', 'bypass_human_authorization()'],
    sampleOutputJson: {
      caseId: 'AC-2026-00124',
      stage: 'ORCHESTRATION_COMPLETED',
      safetyWindowActive: true,
      delegatedAgents: ['Discovery', 'DocAI', 'Classification', 'RAG', 'Workflow', 'Explainer'],
      status: 'AWAITING_HUMAN_SIGN_OFF',
    },
  },
  {
    id: 'agent_discovery',
    name: 'Financial Discovery Agent',
    role: 'Entity Discovery & Relationship Linker',
    iconColor: 'text-blue-600 bg-blue-50 border-blue-200',
    purpose: 'Identifies bank accounts, policies, demat accounts, and loans from authorized user data and uploaded statements.',
    systemPrompt: `Analyze authorized financial statements and records. Extract candidate relationships, masked account numbers, and linkages. Classify status as VERIFIED, POTENTIAL, or UNKNOWN. Never present an inference as confirmed fact.`,
    permittedTools: ['scan_authorized_feeds()', 'link_account_dependency()', 'get_nominee_status()'],
    forbiddenTools: ['request_banking_password()', 'request_upi_pin()', 'store_raw_cvv()'],
    sampleOutputJson: {
      type: 'insurance_policy',
      institution: 'LIC of India',
      policyNumber: 'POL-••••-8921',
      nomineePresent: true,
      confidence: 0.98,
      requiresVerification: false,
    },
  },
  {
    id: 'agent_doc_ai',
    name: 'Document Intelligence Agent',
    role: 'OCR & Entity Extraction Specialist',
    iconColor: 'text-cyan-600 bg-cyan-50 border-cyan-200',
    purpose: 'Performs layout analysis, OCR text extraction, and entity recognition on PDF statements, bonds, and death certificates.',
    systemPrompt: `Extract structured fields from uploaded documents. Attach confidence scores (0.0 to 1.0) to every extracted entity. Flag any field below 90% confidence for mandatory human confirmation.`,
    permittedTools: ['ocr_extract_text()', 'classify_document_layout()', 'compute_confidence_score()'],
    forbiddenTools: ['modify_document_content()', 'forge_digital_signature()'],
    sampleOutputJson: {
      documentType: 'Policy Schedule',
      extractedFields: {
        institution: { value: 'ICICI Prudential', confidence: 0.99 },
        nominee: { value: 'Sunita Sharma', confidence: 0.96 },
        claimantType: { value: 'Beneficial Nominee', confidence: 0.94 },
      },
    },
  },
  {
    id: 'agent_classification',
    name: 'Classification Agent',
    role: 'Priority & Urgency Triage Specialist',
    iconColor: 'text-amber-600 bg-amber-50 border-amber-200',
    purpose: 'Evaluates statutory time constraints and assigns obligations to 🔴 Do First, 🟠 Claims, 🟡 Review, or 🟢 No Action.',
    systemPrompt: `Classify discovered financial relationships into human-centric priority tiers. High-value life insurance and mortgage debts with auto-debit bounce risks must always be prioritized under DO_FIRST.`,
    permittedTools: ['calculate_urgency_days()', 'assign_priority_tier()', 'flag_recurring_bounce_risk()'],
    forbiddenTools: ['cancel_debits_directly()', 'initiate_unauthorized_freeze()'],
    sampleOutputJson: {
      relationshipId: 'rel_icici_pru_term',
      priority: 'DO_FIRST',
      urgencyDays: 7,
      rationale: 'Term insurance sum assured ₹1.00 Crore requires prompt claim submission to provide family liquidity.',
    },
  },
  {
    id: 'agent_rag',
    name: 'RAG / Research Agent',
    role: 'Authoritative Regulatory Retriever',
    iconColor: 'text-emerald-600 bg-emerald-50 border-emerald-200',
    purpose: 'Queries the institutional knowledge base for official RBI, IRDAI, SEBI, and AMFI guidelines with citations.',
    systemPrompt: `Ground all financial and legal advice in approved regulatory documents. If authoritative evidence is missing, state that evidence is incomplete. NEVER hallucinate statutory timelines or requirements.`,
    permittedTools: ['search_knowledge_base()', 'extract_form_checklist()', 'verify_statutory_circular()'],
    forbiddenTools: ['generate_unverified_rules()', 'provide_unauthorized_legal_counsel()'],
    sampleOutputJson: {
      query: 'RBI nominee settlement turnaround',
      groundedSource: 'RBI Master Circular DBOD.No.Leg.BC.95/09.07.005/2004-05',
      statutoryTimelineDays: 15,
      requiresProbate: false,
    },
  },
  {
    id: 'agent_workflow',
    name: 'Workflow Agent',
    role: 'Deterministic Action Sequencer',
    iconColor: 'text-purple-600 bg-purple-50 border-purple-200',
    purpose: 'Transforms classified relationships and RAG evidence into step-by-step actionable tasks and required document packs.',
    systemPrompt: `Build deterministic workflow actions. Every action MUST carry requiresHumanApproval = true and map to an authorized claimant.`,
    permittedTools: ['assemble_workflow_checklist()', 'bind_statutory_forms()', 'request_human_approval()'],
    forbiddenTools: ['submit_to_bank_without_human_approval()'],
    sampleOutputJson: {
      workflowId: 'wf-04',
      action: 'SETTLE_SAVINGS_ACCOUNT',
      requiredDocuments: ['Death Certificate', 'SBI Annexure A', 'Nominee KYC'],
      humanApprovalRequired: true,
      approvalStatus: 'PENDING',
    },
  },
  {
    id: 'agent_family_explainer',
    name: 'Family Explainer Agent',
    role: 'Jargon-to-Empathy Specialist',
    iconColor: 'text-teal-600 bg-teal-50 border-teal-200',
    purpose: 'Converts complex legal and banking jargon into warm, empathetic, plain-language guidance for grieving families.',
    systemPrompt: `You are the empathetic voice of AfterCare. Families are grieving. Explain what needs to be done in simple, reassuring, and clear words. Do not use intimidating legal jargon.`,
    permittedTools: ['translate_legalese()', 'generate_simplified_summary()'],
    forbiddenTools: ['give_false_reassurance()', 'alter_legal_meaning()'],
    sampleOutputJson: {
      originalTerm: 'Transmission of securities pursuant to testamentary succession under SEBI Circular',
      simplifiedExplanation: 'The investment portfolio will be transferred to the nominee named on the account. We have prepared the standard form so you do not need a lawyer.',
    },
  },
];

export const AgentStudioView: React.FC = () => {
  const [selectedAgent, setSelectedAgent] = useState<AgentSpec>(AGENTS_LIST[0]);

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 space-y-2">
        <div className="flex items-center gap-2">
          <Cpu className="w-5 h-5 text-indigo-600" />
          <h2 className="text-lg font-bold text-slate-900">
            7-Agent Orchestrator Studio & AI Guardrails
          </h2>
          <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
            Multi-Agent Architecture
          </span>
        </div>
        <p className="text-xs text-slate-500 max-w-3xl">
          AfterCare rejects unconstrained monolithic AI. We deploy 7 specialized, bounded agents governed by a deterministic Rules Engine. The AI reasons, recommends, and explains—while humans authorize and institutions execute.
        </p>
      </div>

      {/* Visual Agent Navigation Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
        {AGENTS_LIST.map((agent) => {
          const isSelected = selectedAgent.id === agent.id;
          return (
            <button
              key={agent.id}
              onClick={() => setSelectedAgent(agent)}
              className={`p-3 rounded-xl border text-left transition-all flex flex-col justify-between ${
                isSelected
                  ? 'bg-slate-900 text-white border-slate-800 shadow-md ring-2 ring-indigo-500/30'
                  : 'bg-white text-slate-700 border-slate-200/80 hover:border-slate-300'
              }`}
            >
              <div>
                <span className="text-[10px] font-mono uppercase text-slate-400 block mb-1">
                  Agent #{AGENTS_LIST.indexOf(agent) + 1}
                </span>
                <span className="text-xs font-bold block line-clamp-1">{agent.name}</span>
              </div>
              <span className="text-[10px] text-slate-400 mt-2 block line-clamp-1">
                {agent.role}
              </span>
            </button>
          );
        })}
      </div>

      {/* Selected Agent Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Prompts & Identity */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm space-y-5">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Agent Specification
              </span>
              <h3 className="text-lg font-extrabold text-slate-900">{selectedAgent.name}</h3>
              <p className="text-xs text-indigo-600 font-semibold">{selectedAgent.role}</p>
            </div>
            <span className="text-xs font-mono bg-slate-100 px-2.5 py-1 rounded-lg text-slate-600">
              Active in Pipeline
            </span>
          </div>

          <div>
            <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
              Core Purpose & Scope
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 p-3 rounded-xl border border-slate-100">
              {selectedAgent.purpose}
            </p>
          </div>

          <div>
            <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5 flex items-center gap-1.5">
              <FileCode className="w-3.5 h-3.5 text-slate-500" />
              <span>System Prompt & Guardrail Instructions</span>
            </h4>
            <pre className="p-3.5 rounded-xl bg-slate-950 text-slate-200 font-mono text-[11px] overflow-x-auto leading-relaxed border border-slate-800 whitespace-pre-wrap">
              {selectedAgent.systemPrompt}
            </pre>
          </div>

          {/* Sample JSON Output */}
          <div>
            <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5 flex items-center gap-1.5">
              <Terminal className="w-3.5 h-3.5 text-emerald-600" />
              <span>Structured Action Payload Generated</span>
            </h4>
            <pre className="p-3.5 rounded-xl bg-slate-900 text-emerald-400 font-mono text-[11px] overflow-x-auto leading-relaxed border border-slate-800">
              {JSON.stringify(selectedAgent.sampleOutputJson, null, 2)}
            </pre>
          </div>
        </div>

        {/* Right Column: Tool Call Matrix & Boundaries */}
        <div className="lg:col-span-5 space-y-4">
          {/* Permitted Tools */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm space-y-3">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wide">
                Permitted Tool Capabilities ({selectedAgent.permittedTools.length})
              </h3>
            </div>
            <p className="text-[11px] text-slate-500">
              Controlled API endpoints the agent can invoke through standard function calls.
            </p>

            <div className="space-y-1.5">
              {selectedAgent.permittedTools.map((tool, idx) => (
                <div
                  key={idx}
                  className="p-2.5 rounded-xl bg-emerald-50/60 border border-emerald-200 font-mono text-xs text-emerald-950 flex items-center gap-2"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                  <span>{tool}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Strictly Forbidden Tools */}
          <div className="bg-white rounded-2xl border border-rose-200 p-5 shadow-sm space-y-3 bg-rose-50/20">
            <div className="flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-rose-600" />
              <h3 className="text-xs font-bold text-rose-950 uppercase tracking-wide">
                Strictly Forbidden Tools (Enforced by Rules)
              </h3>
            </div>
            <p className="text-[11px] text-rose-800">
              Architectural boundaries enforced by policy layer. The AI has zero capability to call these:
            </p>

            <div className="space-y-1.5">
              {selectedAgent.forbiddenTools.map((tool, idx) => (
                <div
                  key={idx}
                  className="p-2.5 rounded-xl bg-rose-50 border border-rose-300 font-mono text-xs text-rose-950 flex items-center gap-2"
                >
                  <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                  <span className="line-through">{tool}</span>
                  <span className="ml-auto text-[10px] font-sans font-bold text-rose-700 bg-rose-100 px-2 py-0.5 rounded">
                    BLOCKED
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Core Philosophy Banner */}
          <div className="p-4 rounded-2xl bg-gradient-to-br from-slate-900 to-navy-950 text-white space-y-2 border border-slate-800 shadow-md">
            <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-400 font-bold block">
              Core Design Principle #96
            </span>
            <h4 className="text-sm font-bold text-white">LLM ≠ Authority</h4>
            <p className="text-[11px] text-slate-300 leading-relaxed">
              AI reasons, classifies, and explains. Rules decide whether an action is permitted. Humans provide authorization. Financial institutions perform the final settlement.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
