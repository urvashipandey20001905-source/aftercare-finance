export type FinancialCategory =
  | 'bank'
  | 'insurance'
  | 'investment'
  | 'loan'
  | 'recurring';

export type RelationshipStatus = 'VERIFIED' | 'POTENTIAL' | 'UNKNOWN';

export type PriorityLevel = 'DO_FIRST' | 'CLAIMS_TRANSFERS' | 'REVIEW' | 'NO_ACTION';

export interface FinancialRelationship {
  id: string;
  category: FinancialCategory;
  institution: string;
  productName: string;
  accountNumberMasked: string;
  nomineeName?: string;
  nomineeRelationship?: string;
  nomineeConfirmed: boolean;
  valueOrBalance?: number;
  liabilityAmount?: number;
  linkedAccountId?: string; // e.g., Loan EMI or SIP debited from Bank Account
  confidence: number; // 0.0 to 1.0
  status: RelationshipStatus;
  notes?: string;
  requiredDocuments: string[];
}

export interface GraphNode {
  id: string;
  label: string;
  sublabel?: string;
  type: 'person' | 'bank' | 'insurance' | 'investment' | 'loan' | 'recurring' | 'nominee';
  val?: number;
  color?: string;
  data?: Record<string, any>;
}

export interface GraphEdge {
  id: string;
  source: string;
  target: string;
  label: string;
  type: 'OWNS' | 'HAS' | 'OWES' | 'NOMINEE' | 'FUNDS' | 'EMI' | 'DEBITS';
}

export interface FinancialGraph {
  nodes: GraphNode[];
  edges: GraphEdge[];
}

export interface BlindSpot {
  id: string;
  severity: 'CRITICAL' | 'WARNING' | 'INFO';
  title: string;
  description: string;
  relatedRelationshipId?: string;
  fixAction: string;
}

export interface ReadinessCategoryScore {
  name: string;
  score: number;
  maxScore: number;
  status: 'OPTIMAL' | 'ATTENTION' | 'CRITICAL';
}

export interface ReadinessAssessment {
  overallScore: number;
  status: 'EXCELLENT' | 'ADEQUATE' | 'VULNERABLE';
  categories: ReadinessCategoryScore[];
  blindSpots: BlindSpot[];
}

export interface DocumentSnippet {
  id: string;
  institution: string;
  category: string;
  title: string;
  content: string;
  sourceUrl?: string;
  score?: number;
}

export interface WorkflowAction {
  id: string;
  caseId: string;
  relationshipId: string;
  institution: string;
  title: string;
  category: FinancialCategory;
  priority: PriorityLevel;
  urgencyDays: number;
  legalStatus: string;
  technicalDetails: string;
  familyExplanation: string;
  requiredDocuments: string[];
  sources: string[];
  requiresHumanApproval: boolean;
  approvalStatus: 'PENDING' | 'APPROVED' | 'REJECTED' | 'DISPUTED';
  institutionStatus: 'NOT_SUBMITTED' | 'SUBMITTED' | 'PROCESSING' | 'COMPLETED';
}

export interface AgentLogStep {
  agentName: string;
  agentRole: string;
  timestamp: string;
  action: string;
  thought: string;
  details?: any;
}

export interface AfterCareCase {
  caseId: string;
  deceasedName: string;
  dateOfEvent: string;
  verificationStatus: 'PENDING' | 'VERIFIED_OFFICIAL' | 'VERIFIED_SIMULATED';
  safetyWindowRemainingHours: number; // 72 to 0
  safetyWindowActive: boolean;
  totalRelationships: number;
  assetsIdentifiedCount: number;
  liabilitiesIdentifiedCount: number;
  workflows: WorkflowAction[];
  timeline: {
    day: string;
    event: string;
    status: 'COMPLETED' | 'IN_PROGRESS' | 'UPCOMING';
  }[];
}

export interface EvaluationMetric {
  approach: 'Base LLM' | 'Traditional RAG' | 'Agentic RAG + Graph';
  accuracy: number; // percentage
  hallucinationRate: number; // percentage (lower is better)
  retrievalPrecision: number; // percentage
  taskCompletionRate: number; // percentage
  averageLatencyMs: number;
  citationCorrectness: number; // percentage
}
