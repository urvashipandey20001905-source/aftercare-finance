'use client';

import React, { useState } from 'react';
import { Navbar } from '../components/layout/Navbar';
import { ContinuityHub } from '../components/continuity/ContinuityHub';
import { FinancialGraphView } from '../components/graph/FinancialGraphView';
import { FamilyDashboard } from '../components/family/FamilyDashboard';
import { RagAssistantView } from '../components/rag/RagAssistantView';
import { EvaluationView } from '../components/evaluation/EvaluationView';
import { SimulatorModal } from '../components/simulator/SimulatorModal';
import { DocumentIntelligenceView } from '../components/documents/DocumentIntelligenceView';
import { AgentStudioView } from '../components/agents/AgentStudioView';
import { InstitutionalPortalView } from '../components/institution/InstitutionalPortalView';
import { CaseTimelineView } from '../components/timeline/CaseTimelineView';
import { FormPreviewModal } from '../components/forms/FormPreviewModal';
import { LandingView } from '../components/landing/LandingView';

import {
  INITIAL_USER_PROFILE,
  INITIAL_FINANCIAL_RELATIONSHIPS,
  INITIAL_CASE,
} from '../lib/data/sampleData';
import { calculateReadinessScore } from '../lib/readiness/readinessEngine';
import { FinancialRelationship, AfterCareCase, WorkflowAction } from '../lib/types';
import { AgentExecutionPipelineResult } from '../lib/agents/agents';

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<string>('landing');
  const [currentRole, setCurrentRole] = useState<string>('rajesh');
  const [isSimulatorOpen, setIsSimulatorOpen] = useState<boolean>(false);
  const [previewingWorkflow, setPreviewingWorkflow] = useState<WorkflowAction | null>(null);

  // App State
  const [relationships, setRelationships] = useState<FinancialRelationship[]>(
    INITIAL_FINANCIAL_RELATIONSHIPS
  );
  const [afterCareCase, setAfterCareCase] = useState<AfterCareCase>(INITIAL_CASE);

  // Compute live deterministic readiness score based on relationships
  const readinessAssessment = calculateReadinessScore(relationships, true);

  // Handle blind-spot resolution (e.g. user updates unconfirmed nominee)
  const handleFixBlindSpot = (blindSpotId: string) => {
    if (blindSpotId.includes('hdfc_savings')) {
      // Fix HDFC Bank Nominee
      setRelationships((prev) =>
        prev.map((r) =>
          r.id === 'rel_hdfc_savings'
            ? {
                ...r,
                nomineeName: 'Rohit Sharma',
                nomineeRelationship: 'Son',
                nomineeConfirmed: true,
                status: 'VERIFIED',
              }
            : r
        )
      );
    } else {
      // General fix: mark first unconfirmed relationship as verified with spouse
      setRelationships((prev) =>
        prev.map((r) =>
          !r.nomineeConfirmed && r.category !== 'loan' && r.category !== 'recurring'
            ? {
                ...r,
                nomineeName: 'Sunita Sharma',
                nomineeRelationship: 'Spouse',
                nomineeConfirmed: true,
                status: 'VERIFIED',
              }
            : r
        )
      );
    }
  };

  const handleAddRelationship = (newRel: FinancialRelationship) => {
    setRelationships((prev) => [newRel, ...prev]);
  };

  // Family Member approves workflow for dispatch to institution
  const handleApproveWorkflow = (wfId: string) => {
    setAfterCareCase((prev) => ({
      ...prev,
      workflows: prev.workflows.map((w) =>
        w.id === wfId
          ? {
              ...w,
              approvalStatus: 'APPROVED',
              institutionStatus: 'PROCESSING',
            }
          : w
      ),
    }));
  };

  const handleRejectWorkflow = (wfId: string) => {
    setAfterCareCase((prev) => ({
      ...prev,
      workflows: prev.workflows.map((w) =>
        w.id === wfId
          ? {
              ...w,
              approvalStatus: 'DISPUTED',
            }
          : w
      ),
    }));
  };

  // Institutional Officer settles workflow
  const handleSettleWorkflow = (wfId: string) => {
    setAfterCareCase((prev) => ({
      ...prev,
      workflows: prev.workflows.map((w) =>
        w.id === wfId
          ? {
              ...w,
              institutionStatus: 'COMPLETED',
            }
          : w
      ),
    }));
  };

  const handleCompleteSimulation = (pipelineResult: AgentExecutionPipelineResult) => {
    setAfterCareCase((prev) => ({
      ...prev,
      workflows: pipelineResult.generatedWorkflows,
    }));
    setActiveTab('phaseB'); // Switch to family dashboard to view orchestrated tasks
    setCurrentRole('sunita'); // Switch to family claimant persona
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      {/* Top Navbar with Role Switcher & Tab Bar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenSimulator={() => setIsSimulatorOpen(true)}
        caseId={afterCareCase.caseId}
        safetyHours={afterCareCase.safetyWindowRemainingHours}
        currentRole={currentRole}
        setCurrentRole={setCurrentRole}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tab 0: Landing & Overview */}
        {activeTab === 'landing' && (
          <LandingView
            onEnterPlatform={(tab) => setActiveTab(tab || 'phaseA')}
            onOpenSimulator={() => setIsSimulatorOpen(true)}
          />
        )}

        {/* Tab 1: Phase A Continuity Hub */}
        {activeTab === 'phaseA' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="border-b border-slate-200 pb-4">
              <span className="text-xs uppercase font-bold tracking-wider text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                Phase A — While User is Alive
              </span>
              <h1 className="text-2xl font-extrabold text-slate-900 mt-2">
                Financial Continuity Preparation Hub
              </h1>
              <p className="text-xs text-slate-500 mt-1">
                Organize your financial ecosystem, detect potential blind spots, and empower your family with a clear, verified roadmap.
              </p>
            </div>

            <ContinuityHub
              relationships={relationships}
              assessment={readinessAssessment}
              onFixBlindSpot={handleFixBlindSpot}
              onAddRelationship={handleAddRelationship}
            />
          </div>
        )}

        {/* Tab 2: Financial Relationship Graph */}
        {activeTab === 'graph' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="border-b border-slate-200 pb-4">
              <span className="text-xs uppercase font-bold tracking-wider text-indigo-600 bg-indigo-50 px-2.5 py-0.5 rounded-full border border-indigo-200">
                Neo4j Graph Theory Modeling
              </span>
              <h1 className="text-2xl font-extrabold text-slate-900 mt-2">
                Person-Centric Financial Relationship Graph
              </h1>
              <p className="text-xs text-slate-500 mt-1">
                Visualizes cross-institutional connections, nominee allocations, and dependent recurring payment mandates.
              </p>
            </div>

            <FinancialGraphView
              relationships={relationships}
              personName={INITIAL_USER_PROFILE.name}
            />
          </div>
        )}

        {/* Tab 3: Document Intelligence & OCR Lab */}
        {activeTab === 'docs' && (
          <div className="space-y-6 animate-fadeIn">
            <DocumentIntelligenceView onAddRelationship={handleAddRelationship} />
          </div>
        )}

        {/* Tab 4: Phase B Family Dashboard */}
        {activeTab === 'phaseB' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="border-b border-slate-200 pb-4">
              <span className="text-xs uppercase font-bold tracking-wider text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">
                Phase B — Post-Life Orchestration
              </span>
              <h1 className="text-2xl font-extrabold text-slate-900 mt-2">
                Family Financial Triage Dashboard
              </h1>
              <p className="text-xs text-slate-500 mt-1">
                Low cognitive-load orchestration dividing fragmented financial claims into clear, prioritized, human-authorized steps.
              </p>
            </div>

            <FamilyDashboard
              afterCareCase={afterCareCase}
              onApproveWorkflow={handleApproveWorkflow}
              onRejectWorkflow={handleRejectWorkflow}
              onPreviewForm={(wf) => setPreviewingWorkflow(wf)}
            />
          </div>
        )}

        {/* Tab 5: 7-Agent Architecture & Tool Guardrails Studio */}
        {activeTab === 'agents' && (
          <div className="space-y-6 animate-fadeIn">
            <AgentStudioView />
          </div>
        )}

        {/* Tab 6: Institutional Partner Portal */}
        {activeTab === 'institution' && (
          <div className="space-y-6 animate-fadeIn">
            <InstitutionalPortalView
              workflows={afterCareCase.workflows}
              onSettleWorkflow={handleSettleWorkflow}
              onPreviewForm={(wf) => setPreviewingWorkflow(wf)}
            />
          </div>
        )}

        {/* Tab 7: Milestone Case Timeline */}
        {activeTab === 'timeline' && (
          <div className="space-y-6 animate-fadeIn">
            <CaseTimelineView afterCareCase={afterCareCase} />
          </div>
        )}

        {/* Tab 8: RAG Knowledge Base & Regulatory Assistant */}
        {activeTab === 'rag' && (
          <div className="space-y-6 animate-fadeIn">
            <RagAssistantView />
          </div>
        )}

        {/* Tab 9: Academic CSE Evaluation Lab */}
        {activeTab === 'eval' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="border-b border-slate-200 pb-4">
              <span className="text-xs uppercase font-bold tracking-wider text-indigo-600 bg-indigo-50 px-2.5 py-0.5 rounded-full border border-indigo-200">
                CSE Academic Research
              </span>
              <h1 className="text-2xl font-extrabold text-slate-900 mt-2">
                Empirical AI Evaluation & Benchmark Lab
              </h1>
              <p className="text-xs text-slate-500 mt-1">
                Rigorous comparative analysis of Base LLM vs Traditional RAG vs Agentic RAG + Graph across accuracy, hallucination, and task success.
              </p>
            </div>

            <EvaluationView />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200/80 py-6 mt-12 text-center text-xs text-slate-500 space-y-1">
        <p className="font-semibold text-slate-700">
          AfterCare Finance — An Agentic AI, RAG & Graph-Based Financial Continuity Platform
        </p>
        <p className="text-[11px] text-slate-400">
          Privacy-First Architecture: Zero banking passwords, UPI PINs, or raw secrets collected. AI Recommends • Rules Enforce • Humans Authorize • Institutions Execute.
        </p>
      </footer>

      {/* Centerpiece Simulator Modal */}
      <SimulatorModal
        isOpen={isSimulatorOpen}
        onClose={() => setIsSimulatorOpen(false)}
        onCompleteSimulation={handleCompleteSimulation}
      />

      {/* Pre-filled Statutory Claim Form Modal */}
      <FormPreviewModal
        workflow={previewingWorkflow}
        onClose={() => setPreviewingWorkflow(null)}
      />
    </div>
  );
}
