import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { HOA_STATUTES_2026 } from '@/data/hoa_statutes_2026';
import HoaFineIndexClient from '@/components/reports/HoaFineIndexClient';
import { CiteThisPage } from '@/components/CiteThisPage';

const RESEARCH_URL = 'https://hoafig.com/research/2026-2027-50-state-hoa-fine-cap-and-hearing-index/';

export const metadata: Metadata = {
  title: '2026–2027 50-State HOA Fine Cap & Hearing Index | HOAFig Research',
  description:
    'Complete 50-state + DC statutory matrix of HOA fine caps, mandatory hearing notice windows, cure periods, and exact statute citations (Fla. Stat. § 720.305, Cal. Civ. Code § 5855, Tex. Prop. Code § 209.006). Includes CSV export.',
  alternates: {
    canonical: RESEARCH_URL,
  },
  openGraph: {
    title: '2026–2027 50-State HOA Fine Cap & Hearing Index',
    description:
      '51-jurisdiction statutory matrix of HOA fine caps, hearing notice windows, and primary statute citations with CSV export.',
    url: RESEARCH_URL,
    type: 'article',
  },
};

export default function FiftyStateHoaResearchPage() {
  const total = HOA_STATUTES_2026.length;
  const cappedCount = HOA_STATUTES_2026.filter(
    (s) => s.perViolationCapUsd !== null || s.continuingFineCapUsd !== null || s.dailyAccrualCapUsd !== null
  ).length;
  const indepCount = HOA_STATUTES_2026.filter((s) => s.independentCommitteeRequired).length;
  const certMailCount = HOA_STATUTES_2026.filter((s) => s.certifiedMailRequired).length;

  const datasetJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Dataset',
    name: '2026–2027 50-State HOA Fine Cap & Hearing Index',
    description:
      'Structured statutory dataset covering per-violation fine caps, continuing fine caps, mandatory hearing notice days, cure periods, independent committee requirements, and primary statutory citations across all 50 U.S. states and D.C.',
    url: RESEARCH_URL,
    dateModified: '2026-12-14',
    datePublished: '2026-01-15',
    creator: {
      '@type': 'Organization',
      name: 'HOAFig Statutory Research Desk',
      url: 'https://hoafig.com/',
    },
    license: 'https://creativecommons.org/licenses/by/4.0/',
    variableMeasured: [
      'Per-Violation Statutory Fine Cap (USD)',
      'Continuing / Aggregate Fine Cap (USD)',
      'Mandatory Hearing Notice Window (Days)',
      'Mandatory Cure Period (Days)',
      'Independent Fining Committee Mandate',
      'Primary State Statute Citation',
    ],
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(datasetJsonLd) }}
      />

      {/* Header */}
      <header className="bg-slate-900 text-white rounded-2xl p-6 sm:p-10 space-y-4">
        <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
          <span className="px-2.5 py-1 rounded-full bg-amber-400/20 text-amber-300 border border-amber-400/30">
            Flagship Statutory Dataset
          </span>
          <span className="px-2.5 py-1 rounded-full bg-emerald-400/20 text-emerald-300 border border-emerald-400/30">
            Last Verified: December 2026
          </span>
          <span className="text-slate-400 font-mono">{total} Jurisdictions (50 States + D.C.)</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
          2026–2027 50-State HOA Fine Cap &amp; Hearing Index
        </h1>
        <p className="text-slate-300 max-w-3xl text-sm sm:text-base leading-relaxed">
          An empirical, statute-cited reference matrix of homeowner association (HOA) and condominium fining authority across all 50 U.S. states and the District of Columbia. Filter by state, compare statutory fine caps and mandatory hearing notice windows, or export the full dataset to CSV.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
          <div className="bg-white/5 border border-white/10 rounded-xl p-3">
            <div className="text-xs text-slate-400">Jurisdictions Audited</div>
            <div className="text-2xl font-extrabold text-white">{total}</div>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-xl p-3">
            <div className="text-xs text-slate-400">Explicit Statutory Caps</div>
            <div className="text-2xl font-extrabold text-amber-300">{cappedCount}</div>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-xl p-3">
            <div className="text-xs text-slate-400">Independent Committee</div>
            <div className="text-2xl font-extrabold text-sky-300">{indepCount}</div>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-xl p-3">
            <div className="text-xs text-slate-400">Certified Mail Required</div>
            <div className="text-2xl font-extrabold text-emerald-300">{certMailCount}</div>
          </div>
        </div>
      </header>

      {/* Interactive 50-State Matrix + CSV Export */}
      <section aria-label="Interactive 50-State HOA Statutory Matrix">
        <HoaFineIndexClient
          jurisdictions={HOA_STATUTES_2026}
          top10={HOA_STATUTES_2026.slice(0, 10)}
          reportUrl="https://hoafig.com/research/2026-2027-50-state-hoa-fine-cap-and-hearing-index/"
        />
      </section>

      {/* Change Log */}
      <section className="bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-3">
        <h2 className="text-lg font-bold text-slate-900">Dataset Change Log</h2>
        <ul className="space-y-2 text-sm text-slate-700">
          <li>
            <strong>December 2026:</strong> Verified 2026–2027 statutory thresholds for Florida (
            <code className="text-xs bg-slate-200 px-1 py-0.5 rounded">Fla. Stat. § 720.305</code>), California (
            <code className="text-xs bg-slate-200 px-1 py-0.5 rounded">Cal. Civ. Code § 5855</code>), Texas (
            <code className="text-xs bg-slate-200 px-1 py-0.5 rounded">Tex. Prop. Code § 209.006</code>), and all remaining 48 jurisdictions; added <code className="text-xs bg-slate-200 px-1 py-0.5 rounded">Dataset</code> JSON-LD schema.
          </li>
          <li>
            <strong>October 2026:</strong> Added continuing/aggregate fine cap columns and certified-mail delivery flags across all 51 jurisdictions.
          </li>
          <li>
            <strong>January 2026:</strong> Initial 2026–2027 50-state + D.C. statutory baseline published.
          </li>
        </ul>
        <div className="pt-2 flex flex-wrap gap-4 text-xs font-semibold">
          <Link href="/calculators/hoa-fine-compliance/" className="text-sky-700 hover:underline">
            Run 50-State Fine Compliance Calculator →
          </Link>
          <Link href="/guides/14-day-hoa-violation-response-playbook/" className="text-sky-700 hover:underline">
            Read 14-Day HOA Violation Response Playbook →
          </Link>
        </div>
      </section>

      <CiteThisPage
        siteName="HOAFig"
        pageTitle="2026–2027 50-State HOA Fine Cap & Hearing Index"
        canonicalUrl={RESEARCH_URL}
        updatedDate="December 26, 2026"
        yearLabel="2026–2027"
        sources={[
          { label: 'Florida Statutes § 720.305 — HOA Fines & Suspension (leg.state.fl.us)', url: 'https://www.leg.state.fl.us/statutes/' },
          { label: 'California Civil Code § 5855 — Davis-Stirling Hearing Notice (leginfo.legislature.ca.gov)', url: 'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=5855' },
          { label: 'Texas Property Code § 209.006 — Notice Before Enforcement (statutes.capitol.texas.gov)', url: 'https://statutes.capitol.texas.gov/Docs/PR/htm/PR.209.htm' },
        ]}
      />
    </div>
  );
}
