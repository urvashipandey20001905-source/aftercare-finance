import { FinancialRelationship, ReadinessAssessment, BlindSpot, ReadinessCategoryScore } from '../types';

export function calculateReadinessScore(
  relationships: FinancialRelationship[],
  trustedContactConfigured: boolean
): ReadinessAssessment {
  const blindSpots: BlindSpot[] = [];

  // 1. Inventory Completeness (Max 25 pts)
  const hasBank = relationships.some((r) => r.category === 'bank');
  const hasInsurance = relationships.some((r) => r.category === 'insurance');
  const hasInvestment = relationships.some((r) => r.category === 'investment');
  const hasLiabilitiesMapped = relationships.some((r) => r.category === 'loan');

  let inventoryScore = 0;
  if (hasBank) inventoryScore += 8;
  if (hasInsurance) inventoryScore += 8;
  if (hasInvestment) inventoryScore += 5;
  if (hasLiabilitiesMapped) inventoryScore += 4;

  // 2. Nominee Coverage (Max 25 pts)
  const nonDebtItems = relationships.filter((r) => r.category !== 'loan' && r.category !== 'recurring');
  const itemsWithNominee = nonDebtItems.filter((r) => r.nomineeConfirmed && r.nomineeName);
  const nomineeRatio = nonDebtItems.length > 0 ? itemsWithNominee.length / nonDebtItems.length : 0;
  const nomineeScore = Math.round(nomineeRatio * 25);

  // Check for blind spots in nominees
  nonDebtItems.forEach((item) => {
    if (!item.nomineeConfirmed || !item.nomineeName) {
      blindSpots.push({
        id: `bs_nominee_${item.id}`,
        severity: 'CRITICAL',
        title: `Unconfirmed Nominee: ${item.institution}`,
        description: `${item.productName} does not have a verified nominee on record. In post-life settlement, this forces the family to obtain a Succession Certificate or Court Probate.`,
        relatedRelationshipId: item.id,
        fixAction: `Update nominee details directly at ${item.institution} and upload confirmation slip.`,
      });
    }
  });

  // 3. Document Readiness (Max 20 pts)
  const verifiedCount = relationships.filter((r) => r.status === 'VERIFIED').length;
  const docRatio = relationships.length > 0 ? verifiedCount / relationships.length : 0;
  const documentScore = Math.round(docRatio * 20);

  // 4. Liabilities & Debt Shielding (Max 15 pts)
  let liabilityScore = 15;
  const loans = relationships.filter((r) => r.category === 'loan');
  loans.forEach((loan) => {
    if (loan.liabilityAmount && loan.liabilityAmount > 1000000) {
      // Big liability: check if credit protection insurance exists
      const hasTermPlan = relationships.some(
        (r) => r.category === 'insurance' && (r.valueOrBalance || 0) >= (loan.liabilityAmount || 0)
      );
      if (!hasTermPlan) {
        liabilityScore = Math.max(5, liabilityScore - 5);
        blindSpots.push({
          id: `bs_debt_${loan.id}`,
          severity: 'WARNING',
          title: `Large Unshielded Liability: ${loan.productName}`,
          description: `₹${((loan.liabilityAmount || 0) / 100000).toFixed(1)} Lakhs outstanding loan is not backed by a matching credit protection insurance or linked policy.`,
          relatedRelationshipId: loan.id,
          fixAction: 'Verify whether loan insurance was taken at mortgage origination or increase term cover.',
        });
      }
    }
  });

  // Check recurring payment blind spot
  const bankAccounts = relationships.filter((r) => r.category === 'bank').map((b) => b.id);
  const dependentDebits = relationships.filter(
    (r) => r.linkedAccountId && bankAccounts.includes(r.linkedAccountId)
  );
  if (dependentDebits.length > 0) {
    blindSpots.push({
      id: 'bs_recurring_frozen',
      severity: 'WARNING',
      title: 'Auto-Debit Risk on Deceased Account Freeze',
      description: `${dependentDebits.length} recurring mandates (Loan EMIs or SIPs) debit from primary savings accounts. When the bank freezes the account upon death notice, NACH bounce penalties occur.`,
      fixAction: 'Maintain a secondary joint operational mandate or record explicit cancellation protocol.',
    });
  }

  // 5. Trusted Contact & Family Access (Max 15 pts)
  const familyScore = trustedContactConfigured ? 15 : 0;
  if (!trustedContactConfigured) {
    blindSpots.push({
      id: 'bs_trusted_contact',
      severity: 'CRITICAL',
      title: 'No Trusted Contact Authorized',
      description: 'Without an authorized trusted contact, AfterCare cannot safely initiate post-life orchestration workflows or family notifications.',
      fixAction: 'Designate at least one trusted primary contact in Settings.',
    });
  }

  const overallScore = inventoryScore + nomineeScore + documentScore + liabilityScore + familyScore;

  const categories: ReadinessCategoryScore[] = [
    {
      name: 'Financial Inventory',
      score: inventoryScore,
      maxScore: 25,
      status: inventoryScore >= 20 ? 'OPTIMAL' : inventoryScore >= 12 ? 'ATTENTION' : 'CRITICAL',
    },
    {
      name: 'Nominees Recorded',
      score: nomineeScore,
      maxScore: 25,
      status: nomineeScore >= 22 ? 'OPTIMAL' : nomineeScore >= 14 ? 'ATTENTION' : 'CRITICAL',
    },
    {
      name: 'Documents & Proofs',
      score: documentScore,
      maxScore: 20,
      status: documentScore >= 16 ? 'OPTIMAL' : documentScore >= 10 ? 'ATTENTION' : 'CRITICAL',
    },
    {
      name: 'Liabilities Shielding',
      score: liabilityScore,
      maxScore: 15,
      status: liabilityScore >= 12 ? 'OPTIMAL' : liabilityScore >= 8 ? 'ATTENTION' : 'CRITICAL',
    },
    {
      name: 'Family & Trusted Contact',
      score: familyScore,
      maxScore: 15,
      status: familyScore === 15 ? 'OPTIMAL' : 'CRITICAL',
    },
  ];

  let status: ReadinessAssessment['status'] = 'ADEQUATE';
  if (overallScore >= 80) status = 'EXCELLENT';
  else if (overallScore < 60) status = 'VULNERABLE';

  return {
    overallScore,
    status,
    categories,
    blindSpots,
  };
}
