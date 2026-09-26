import { OFFICIAL_KNOWLEDGE_BASE } from './ragKnowledgeBase';
import { DocumentSnippet } from '../types';

export interface RetrievalResult {
  query: string;
  snippets: DocumentSnippet[];
  bestScore: number;
  isGrounded: boolean;
  groundedSummary: string;
}

/**
 * High precision hybrid semantic retriever
 */
export function queryKnowledgeBase(query: string, topK: number = 3): RetrievalResult {
  const normalizedQuery = query.toLowerCase().trim();
  const queryTokens = normalizedQuery
    .split(/[\s,?.!-]+/)
    .filter((token) => token.length > 2);

  const scoredSnippets = OFFICIAL_KNOWLEDGE_BASE.map((doc) => {
    let score = 0;
    const docFullText = `${doc.title} ${doc.category} ${doc.institution} ${doc.content}`.toLowerCase();

    // Exact title matches give strong boost
    if (doc.title.toLowerCase().includes(normalizedQuery)) {
      score += 4.0;
    }

    // Token frequency & position scoring
    queryTokens.forEach((token) => {
      if (doc.title.toLowerCase().includes(token)) {
        score += 2.5;
      }
      if (doc.institution.toLowerCase().includes(token)) {
        score += 2.0;
      }
      if (doc.category.toLowerCase().includes(token)) {
        score += 1.5;
      }

      // Regex count in content
      const regex = new RegExp(`\\b${token}\\b`, 'gi');
      const matches = docFullText.match(regex);
      if (matches) {
        score += Math.min(matches.length * 0.8, 3.2);
      }
    });

    // Domain specific boost keywords
    const domainKeywords: Record<string, string[]> = {
      'kb_rbi_deceased_claim_nominee': ['bank', 'sbi', 'hdfc', 'savings', 'account', 'nominee', '15 days', 'annexure a'],
      'kb_rbi_deceased_claim_without_nominee': ['without nominee', 'no nominee', 'indemnity', 'annexure b', 'heirs', 'legal heir', 'threshold'],
      'kb_insurance_sec39_beneficial_nominee': ['insurance', 'lic', 'term', 'section 39', 'beneficial', 'spouse', 'nominee'],
      'kb_irdai_claim_turnaround_documents': ['claim', 'documents', 'hospital', 'doctor', 'turnaround', '30 days', 'death certificate'],
      'kb_sebi_demat_transmission': ['demat', 'shares', 'equity', 'zerodha', 'cdsl', 'nsdl', 'form t3', 'transmission'],
      'kb_amfi_mutual_fund_transmission': ['mutual fund', 'cams', 'kfintech', 'sip', 'amfi', 'folio', 'units'],
      'kb_rbi_liabilities_deceased_borrower': ['loan', 'credit card', 'debt', 'liability', 'emi', 'unsecured', 'home loan'],
      'kb_ppf_claim_nominee': ['ppf', 'provident fund', 'form g', 'post office'],
    };

    const docKeywords = domainKeywords[doc.id] || [];
    docKeywords.forEach((kw) => {
      if (normalizedQuery.includes(kw)) {
        score += 1.8;
      }
    });

    // Normalize score to 0.0 - 1.0 range
    const normalizedScore = Math.min(1.0, Number((score / 12.0).toFixed(2)));

    return {
      ...doc,
      score: Math.max(0.15, normalizedScore),
    };
  });

  // Sort descending by score
  scoredSnippets.sort((a, b) => (b.score || 0) - (a.score || 0));

  const topSnippets = scoredSnippets.slice(0, topK);
  const bestScore = topSnippets.length > 0 ? (topSnippets[0].score || 0) : 0;
  const isGrounded = bestScore >= 0.35;

  let groundedSummary = '';
  if (isGrounded) {
    groundedSummary = `Retrieved ${topSnippets.length} authoritative institutional guidelines matching "${query}" from ${topSnippets[0].institution}.`;
  } else {
    groundedSummary = `No high-confidence official institutional guideline was found for this specific query. The system avoids hallucinating rules and requests legal/institutional review.`;
  }

  return {
    query,
    snippets: topSnippets,
    bestScore,
    isGrounded,
    groundedSummary,
  };
}
