import { DocumentSnippet } from '../types';

export const OFFICIAL_KNOWLEDGE_BASE: DocumentSnippet[] = [
  // 1. Banking - Nominee Settlement (RBI)
  {
    id: 'kb_rbi_deceased_claim_nominee',
    institution: 'Reserve Bank of India (RBI)',
    category: 'Banking',
    title: 'Settlement of Claims of Deceased Depositor - Accounts with Nomination',
    content: `Under RBI Master Circular DBOD.No.Leg.BC.95/09.07.005/2004-05, when an account has a registered nominee:
1. The bank is required to settle the balance in the account to the nominee within a maximum period of 15 days from the date of receipt of the claim application.
2. The bank MUST NOT insist on production of Succession Certificate, Letter of Administration, Probate, or obtaining any bond of indemnity or surety from the nominee, irrespective of the amount at credit.
3. The bank only requires: (a) Original Death Certificate for verification, (b) Identity and address proof (KYC) of the nominee, and (c) Annexure A claim form signed by the nominee.
4. Payment to the nominee represents a full legal discharge of the bank's liability toward the account.`,
    sourceUrl: 'https://rbi.org.in/commonman/English/Scripts/Notification.aspx?Id=248',
  },

  // 2. Banking - Without Nominee (RBI / IBA)
  {
    id: 'kb_rbi_deceased_claim_without_nominee',
    institution: 'Reserve Bank of India (RBI)',
    category: 'Banking',
    title: 'Settlement of Claims of Deceased Depositor - Accounts WITHOUT Nomination (Simplified Threshold)',
    content: `For accounts where NO nomination is registered or surviving:
1. Banks are advised to fix a simplified threshold limit (typically between ₹1,00,000 to ₹5,00,000, e.g., SBI threshold is ₹5,00,000, HDFC is ₹5,00,000) where claims can be settled without insisting on a Succession Certificate or Court Probate.
2. Below the threshold limit, settlement is made upon submission of: (a) Claim Form signed by all legal heirs, (b) Copy of Death Certificate, (c) Letter of Indemnity (Annexure B) stamped with appropriate stamp duty, (d) Consent/No-Objection letters from other legal heirs in favor of the claimant.
3. If balance exceeds the institutional threshold and there is no will or dispute among heirs, a Succession Certificate issued by a competent Civil Court is mandatory.`,
    sourceUrl: 'https://rbi.org.in/scripts/BS_CircularIndexDisplay.aspx?Id=2295',
  },

  // 3. Insurance - Section 39 Beneficial Nominee (IRDAI / Insurance Act)
  {
    id: 'kb_insurance_sec39_beneficial_nominee',
    institution: 'IRDAI & Insurance Laws Act',
    category: 'Insurance',
    title: 'Section 39 Insurance Act 1938: Rights of Beneficial Nominees',
    content: `Under the Insurance Laws (Amendment) Act 2015:
1. If the nominee of a life insurance policy is the spouse, children, or parents of the policyholder, they become a 'Beneficial Nominee' (Beneficiary).
2. The beneficial nominee does not merely collect the proceeds as an agent for legal heirs; they are the sole absolute legal owners of the death claim payout.
3. Other legal heirs (such as siblings or distant relatives) cannot claim or contest the policy proceeds against a beneficial nominee.
4. The policy money is protected from general creditors, except for court attachments existing prior to death.`,
    sourceUrl: 'https://irdai.gov.in/regulations/insurance-laws-amendment-act',
  },

  // 4. Insurance - Claim Processing Turnaround & Documents (IRDAI)
  {
    id: 'kb_irdai_claim_turnaround_documents',
    institution: 'IRDAI Policyholder Protection Regulations',
    category: 'Insurance',
    title: 'Mandatory Claim Settlement Timelines & Required Documents',
    content: `Under IRDAI (Protection of Policyholders' Interests) Regulations:
1. An insurer must settle or reject a death claim within 30 days from the date of receipt of all required documents.
2. If the claim requires further medical or forensic investigation, the investigation must be completed within 90 days, and the decision communicated within 30 days thereafter.
3. Mandatory Documents:
   - Original policy document / bond
   - Certified Death Certificate issued by the Municipal Corporation / Registrar of Births and Deaths
   - Claimant statement form duly filled and signed by the nominee
   - Nominee's bank account verification (cancelled cheque with printed name or bank passbook)
   - Medical Attendant certificate and hospital records if death occurred during hospitalization.
4. Under Section 45 of the Insurance Act, a policy cannot be called in question or repudiated by the insurer on any ground after the expiry of 3 years from policy commencement.`,
    sourceUrl: 'https://irdai.gov.in/web/guest/consumer-education/claims',
  },

  // 5. Demat & Shares Transmission (SEBI & CDSL/NSDL)
  {
    id: 'kb_sebi_demat_transmission',
    institution: 'Securities and Exchange Board of India (SEBI)',
    category: 'Investments',
    title: 'Simplified Transmission of Securities in Demat Accounts to Nominees',
    content: `Under SEBI Circular SEBI/HO/MIRSD/RTAMB/CIR/P/2022/65:
1. Where nomination is registered in the Depository (CDSL/NSDL):
   - The securities are transmitted directly to the Demat Account of the nominee.
   - Required: (a) Transmission Request Form (Form T3), (b) Original or notarized copy of Death Certificate, (c) Client Master Report (CMR) of the nominee's Demat Account proving active KYC status.
2. No financial limit or succession certificate applies when a valid nominee exists.
3. Where no nominee is registered:
   - For market value up to ₹5,00,000 per issuer: Letter of indemnity from legal heirs, NOC from co-heirs, and affidavit.
   - For market value exceeding ₹5,00,000: Succession Certificate, Probate of Will, or Legal Heirship Certificate is compulsory.`,
    sourceUrl: 'https://sebi.gov.in/legal/circulars/may-2022/simplification-of-procedure-for-transmission-of-securities_59092.html',
  },

  // 6. Mutual Fund Unit Transmission (AMFI)
  {
    id: 'kb_amfi_mutual_fund_transmission',
    institution: 'Association of Mutual Funds in India (AMFI)',
    category: 'Investments',
    title: 'AMFI Standard Guidelines on Transmission of Mutual Fund Units',
    content: `Under AMFI Guidelines Circular 20/2010-11 for mutual fund transmission:
1. When Nominee is registered:
   - Claimant submits Form T3 (Transmission Request for Nominee).
   - Copy of Death Certificate attested by a Gazetted Officer, Notary, or AMC branch manager.
   - Nominee must be KYC compliant (or submit fresh KYC documents).
   - Cancelled cheque of claimant's bank account with name pre-printed.
2. Units will be transferred to the nominee's folio within 7 to 10 working days.
3. Active Systematic Investment Plans (SIPs) and Systematic Transfer Plans (STPs) MUST be cancelled to prevent payment bounce charges on the deceased depositor's bank account.`,
    sourceUrl: 'https://www.amfiindia.com/investor-corner/transmission-of-units',
  },

  // 7. Liabilities & Credit Cards (RBI Fair Lending Practices)
  {
    id: 'kb_rbi_liabilities_deceased_borrower',
    institution: 'Reserve Bank of India (RBI)',
    category: 'Loans & Liabilities',
    title: 'Liability of Legal Heirs for Deceased Borrower Debts and Credit Cards',
    content: `Legal position and RBI Fair Practices regarding deceased borrower liabilities:
1. Unsecured Loans & Credit Card Dues:
   - Legal heirs and nominees are NOT personally liable to pay outstanding credit card bills or unsecured personal loans from their personal income.
   - Creditors can only recover dues from the estate/assets left behind by the deceased borrower.
   - If the deceased left no estate or the estate value is zero, the debt must be written off by the lending institution.
2. Secured Loans (Home Loans / Vehicle Loans):
   - The mortgage lien remains on the property. The property cannot be transferred or sold without clearing the loan.
   - Check immediately for Credit Life Insurance (e.g., Home Loan Suraksha) bundled with the loan at sanction time, which pays off the entire remaining loan principal upon the borrower's death.
   - If co-borrower exists, the co-borrower remains responsible for servicing EMIs.`,
    sourceUrl: 'https://rbi.org.in/scripts/FAQView.aspx?Id=74',
  },

  // 8. Public Provident Fund (PPF) & Government Savings (Dept of Posts / MoF)
  {
    id: 'kb_ppf_claim_nominee',
    institution: 'Ministry of Finance / Dept of Posts',
    category: 'Investments',
    title: 'Settlement of Public Provident Fund (PPF) upon Account Holder Demise',
    content: `Under Public Provident Fund Scheme 2019 (G.S.R. 915(E)):
1. A PPF account cannot be continued by a nominee; it must be closed upon the death of the subscriber.
2. Interest continues to accrue on the PPF balance up to the end of the month preceding the month of final payout.
3. The balance in a PPF account cannot be attached by any decree or order of any court in respect of any debt or liability incurred by the subscriber (Section 15 of Government Savings Promotion Act).
4. Nominee submits Form G, original passbook, and death certificate for immediate transfer of entire accumulated balance.`,
    sourceUrl: 'https://indiapost.gov.in/Financial/Pages/Content/Post-Office-Savings-Schemes.aspx',
  },
];
