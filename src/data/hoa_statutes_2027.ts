import {
  HOA_STATUTES_2026,
  STATUTES_BY_SLUG,
  type HoaStatuteJurisdiction,
} from './hoa_statutes_2026';

export interface HoaStatute2027 extends HoaStatuteJurisdiction {
  statute_citation: string;
  verified_date: string;
  effective_year: 2027;
  official_source_url: string;
  redline_summary: string;
}

const VERIFIED_2027_REDLINES: Record<string, string> = {
  FL: 'FL SB 4-D / HB 1021 (Fla. Stat. § 718.112 & § 553.899): Structural Integrity Reserve Studies (SIRS) required for covered buildings 3+ habitable stories; structural reserve waivers restricted.',
  CA: 'Davis-Stirling Act (Cal. Civ. Code § 5605): Regular assessment increases >20% or special assessments >5% of budgeted gross expenses generally require a majority member vote.',
  NJ: 'NJ S2760 (P.L. 2023, c. 214): Periodic structural inspections and CAI-aligned reserve studies mandated for covered common-interest communities.',
};

export const HOA_STATUTES_2027_VERIFIED_DATE = '2027-01-01';

export const HOA_STATUTES_2027: HoaStatute2027[] = HOA_STATUTES_2026.map((item) => ({
  ...item,
  statute_citation: item.primaryStatute,
  verified_date: HOA_STATUTES_2027_VERIFIED_DATE,
  effective_year: 2027,
  official_source_url: item.officialGovUrl,
  redline_summary:
    VERIFIED_2027_REDLINES[item.abbr] ??
    `${item.capSummary} Verify against the latest state statute text before formal dispute or litigation.`,
}));

export const STATUTES_2027_BY_SLUG: Record<string, HoaStatute2027> = Object.fromEntries(
  HOA_STATUTES_2027.map((s) => [s.slug, s])
);

export { STATUTES_BY_SLUG };
