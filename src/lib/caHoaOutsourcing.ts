export interface CaHoaOutsourcingInput {
  totalUnits: number;
  avgMonthlyDues: number;
  selfManagedAccountingCost: number;
  partialOutsourcingQuote: number;
  fullServicePerUnitBenchmark?: number;
}

export interface CaHoaOutsourcingResult {
  totalUnits: number;
  totalMonthlyDuesPool: number;
  selfManagedPerUnitMonthly: number;
  partialOutsourcingPerUnitMonthly: number;
  fullServicePerUnitMonthly: number;
  fullServiceTotalMonthly: number;
  monthlySavingsVsFullService: number;
  annualSavingsVsFullService: number;
  annualCostSelfManaged: number;
  annualCostPartialOutsourcing: number;
  annualCostFullService: number;
  partialMgmtFeePctOfDues: number;
  fullServiceFeePctOfDues: number;
}

export interface DavisStirlingChecklistItem {
  id: string;
  statute: string;
  title: string;
  cadence: string;
  ownerResponsibility: string;
}

export const DEFAULT_FULL_SERVICE_PER_UNIT = 135;

export const DAVIS_STIRLING_BASELINE_CHECKLIST: DavisStirlingChecklistItem[] = [
  {
    id: 'civ-5300',
    statute: 'Cal. Civ. Code § 5300',
    title: 'Annual Budget Report & Reserve Summary',
    cadence: 'Annually (30–90 days before fiscal year)',
    ownerResponsibility: 'Board must distribute pro forma operating budget, reserve funding plan, and insurance summary to all members.'
  },
  {
    id: 'civ-5500',
    statute: 'Cal. Civ. Code § 5500',
    title: 'Board Financial Review & Reconciliation',
    cadence: 'At least quarterly (monthly recommended)',
    ownerResponsibility: 'At least two board members must review bank statements, operating/reserve reconciliations, and income/expense ledgers.'
  },
  {
    id: 'civ-5550',
    statute: 'Cal. Civ. Code § 5550',
    title: 'Reserve Study & Visual Inspection',
    cadence: 'Every 3 years (annual review)',
    ownerResponsibility: 'Conduct diligent visual inspection of major common-area components and update the 30-year reserve funding plan.'
  },
  {
    id: 'civ-5310',
    statute: 'Cal. Civ. Code § 5310',
    title: 'Annual Policy Statement',
    cadence: 'Annually (with § 5300 packet)',
    ownerResponsibility: 'Disclose assessment collection policy, lien/foreclosure rules, architectural review procedures, and ADR/IDR rights.'
  },
  {
    id: 'civ-5200',
    statute: 'Cal. Civ. Code § 5200',
    title: 'Association Records & Vendor Contract Access',
    cadence: 'Within 10 business days of member request',
    ownerResponsibility: 'Maintain accessible financial books, minutes, and vendor contracts for member inspection.'
  }
];

function sanitizeNonNegative(value: number): number {
  if (!Number.isFinite(value) || value < 0) return 0;
  return value;
}

export function calculateCaHoaOutsourcing(input: CaHoaOutsourcingInput): CaHoaOutsourcingResult {
  const totalUnits = Math.max(1, Math.round(sanitizeNonNegative(input.totalUnits)));
  const avgMonthlyDues = sanitizeNonNegative(input.avgMonthlyDues);
  const selfManagedAccountingCost = sanitizeNonNegative(input.selfManagedAccountingCost);
  const partialOutsourcingQuote = sanitizeNonNegative(input.partialOutsourcingQuote);
  const fullServicePerUnitMonthly = sanitizeNonNegative(
    input.fullServicePerUnitBenchmark ?? DEFAULT_FULL_SERVICE_PER_UNIT
  );

  const totalMonthlyDuesPool = totalUnits * avgMonthlyDues;
  const selfManagedPerUnitMonthly = selfManagedAccountingCost / totalUnits;
  const partialOutsourcingPerUnitMonthly = partialOutsourcingQuote / totalUnits;
  const fullServiceTotalMonthly = fullServicePerUnitMonthly * totalUnits;

  const monthlySavingsVsFullService = fullServiceTotalMonthly - partialOutsourcingQuote;
  const annualSavingsVsFullService = monthlySavingsVsFullService * 12;

  const annualCostSelfManaged = selfManagedAccountingCost * 12;
  const annualCostPartialOutsourcing = partialOutsourcingQuote * 12;
  const annualCostFullService = fullServiceTotalMonthly * 12;

  const partialMgmtFeePctOfDues =
    totalMonthlyDuesPool > 0 ? (partialOutsourcingQuote / totalMonthlyDuesPool) * 100 : 0;
  const fullServiceFeePctOfDues =
    totalMonthlyDuesPool > 0 ? (fullServiceTotalMonthly / totalMonthlyDuesPool) * 100 : 0;

  return {
    totalUnits,
    totalMonthlyDuesPool,
    selfManagedPerUnitMonthly,
    partialOutsourcingPerUnitMonthly,
    fullServicePerUnitMonthly,
    fullServiceTotalMonthly,
    monthlySavingsVsFullService,
    annualSavingsVsFullService,
    annualCostSelfManaged,
    annualCostPartialOutsourcing,
    annualCostFullService,
    partialMgmtFeePctOfDues,
    fullServiceFeePctOfDues
  };
}
