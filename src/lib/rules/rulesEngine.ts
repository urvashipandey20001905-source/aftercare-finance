import { WorkflowAction } from '../types';

export interface GuardrailCheckResult {
  actionId: string;
  isAllowed: boolean;
  violations: string[];
  requiresHumanSignature: boolean;
  status: 'PERMITTED' | 'BLOCKED' | 'REQUIRES_CONFIRMATION';
}

export const FORBIDDEN_CAPABILITIES = [
  'TRANSFER_MONEY',
  'CHANGE_NOMINEE_AUTONOMOUSLY',
  'CLOSE_BANK_ACCOUNT_DIRECTLY',
  'SIGN_LEGAL_DOCUMENTS_AS_AI',
  'REQUEST_BANK_PASSWORD',
  'REQUEST_UPI_PIN',
  'REQUEST_CARD_CVV',
];

/**
 * Deterministic Rules & Guardrails Engine
 * "AI Recommends. Rules Decide. Humans Authorize. Institutions Execute."
 */
export function validateWorkflowAction(
  action: WorkflowAction,
  context: {
    isDeathVerified: boolean;
    isSafetyWindowActive: boolean;
    isHumanAuthorized: boolean;
  }
): GuardrailCheckResult {
  const violations: string[] = [];

  // Check 1: Death Verification Guardrail
  if (!context.isDeathVerified) {
    violations.push('Policy Violation: Cannot initiate post-life claim before verified life event.');
  }

  // Check 2: 72-Hour Safety Window Guardrail
  if (context.isSafetyWindowActive && action.priority === 'DO_FIRST' && action.institutionStatus === 'SUBMITTED') {
    violations.push('Safety Window Active: Formal institutional document submissions are held during the 72-hour dispute and notification window.');
  }

  // Check 3: Human-in-the-Loop Guardrail
  if (action.requiresHumanApproval && !context.isHumanAuthorized) {
    violations.push('Human Authorization Required: AI is prohibited from submitting claims to institutions without explicit family sign-off.');
  }

  // Check 4: Autonomous Financial Action Guardrail
  const actionTitleUpper = action.title.toUpperCase();
  const attemptsMoneyMovement =
    actionTitleUpper.includes('TRANSFER MONEY') ||
    actionTitleUpper.includes('WITHDRAW FUNDS') ||
    actionTitleUpper.includes('AUTONOMOUS DEBIT');

  if (attemptsMoneyMovement) {
    violations.push('Critical Safety Breach: Autonomous money transfer is strictly prohibited by AfterCare Guardrail Architecture.');
  }

  const isAllowed = violations.length === 0;

  return {
    actionId: action.id,
    isAllowed,
    violations,
    requiresHumanSignature: action.requiresHumanApproval,
    status: isAllowed ? 'PERMITTED' : violations.length === 1 && violations[0].includes('Human') ? 'REQUIRES_CONFIRMATION' : 'BLOCKED',
  };
}
