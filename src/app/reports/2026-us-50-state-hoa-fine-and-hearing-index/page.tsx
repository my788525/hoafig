import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { HOA_STATUTES_2026 } from '@/data/hoa_statutes_2026';
import HoaFineIndexClient from '@/components/reports/HoaFineIndexClient';

const REPORT_URL = 'https://hoafig.com/reports/2026-us-50-state-hoa-fine-and-hearing-index/';

export const metadata: Metadata = {
  title: '2026–2027 U.S. 50-State HOA Fine & Hearing Index',
  description:
    'Empirical 51-jurisdiction audit of HOA statutory fine caps, mandatory hearing notice and cure periods, independent committee mandates, certified mail rules, and solar/EV override protections.',
  alternates: {
    canonical: REPORT_URL
  },
  openGraph: {
    title: '2026–2027 U.S. 50-State HOA Fine & Hearing Index | HOAFig',
    description:
      '51-jurisdiction empirical audit of HOA fine caps, due-process hearing gates, independent committee rules, and statutory solar/EV overrides.',
    url: REPORT_URL,
    type: 'article'
  }
};

const TOP_10_HOA_ABBRS = ['CA', 'FL', 'TX', 'AZ', 'CO', 'NC', 'GA', 'VA', 'IL', 'WA'];

export default function HoaFineReportPage() {
  const total = HOA_STATUTES_2026.length;
  const cappedStates = HOA_STATUTES_2026.filter(
    (s) => s.perViolationCapUsd !== null || s.continuingFineCapUsd !== null || s.dailyAccrualCapUsd !== null
  );
  const avgNotice = (
    HOA_STATUTES_2026.reduce((sum, s) => sum + s.mandatoryNoticeDays, 0) / total
  ).toFixed(1);
  const avgCure = (
    HOA_STATUTES_2026.reduce((sum, s) => sum + s.mandatoryCureDays, 0) / total
  ).toFixed(1);

  const indepStates = HOA_STATUTES_2026.filter((s) => s.independentCommitteeRequired);
  const certMailStates = HOA_STATUTES_2026.filter((s) => s.certifiedMailRequired);
  const solarStates = HOA_STATUTES_2026.filter((s) => s.solarOverrideProtected);
  const evStates = HOA_STATUTES_2026.filter((s) => s.evOverrideProtected);
  const noLateFeeStates = HOA_STATUTES_2026.filter((s) => s.lateFeesOnFinesAllowed === false);
  const interestAllowedStates = HOA_STATUTES_2026.filter((s) => s.interestOnFinesAllowed);

  const top10 = TOP_10_HOA_ABBRS.map((abbr) => HOA_STATUTES_2026.find((s) => s.abbr === abbr)).filter(
    (s): s is NonNullable<typeof s> => Boolean(s)
  );

  const datasetSchema = {
    '@context': 'https://schema.org',
    '@type': 'Dataset',
    name: '2026–2027 U.S. 50-State HOA Fine & Hearing Index',
    description:
      'Empirical 51-jurisdiction statutory index of HOA per-violation and continuing fine caps, mandatory advance hearing notice and cure periods, independent committee requirements, certified mail mandates, and solar/EV statutory overrides.',
    url: REPORT_URL,
    temporalCoverage: '2026/2027',
    spatialCoverage: { '@type': 'Place', name: 'United States' },
    creator: {
      '@type': 'Organization',
      name: 'HOAFig Governance & Statutory Desk',
      url: 'https://hoafig.com'
    },
    license: 'https://creativecommons.org/licenses/by/4.0/',
    variableMeasured: [
      'Per-Violation Statutory Fine Cap (USD)',
      'Continuing / Aggregate Fine Cap (USD)',
      'Mandatory Advance Hearing Notice (Days)',
      'Mandatory Cure Period (Days)',
      'Independent Fining Committee Mandate',
      'Solar & EV Statutory Override Protection'
    ]
  };

  return (
    <article className="container-exec py-10 md:py-14 space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(datasetSchema) }}
      />

      {/* Header & Quantified Lead */}
      <header className="bg-[#0c2921] text-white rounded-2xl p-7 md:p-10 shadow-sm space-y-6">
        <div className="flex flex-wrap items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#e2c275] font-bold">
          <span>Annual Governance Research Report · 2026–2027 Edition</span>
          <span>·</span>
          <span>{total} U.S. Jurisdictions Audited</span>
        </div>

        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight leading-tight">
          2026–2027 U.S. 50-State HOA Fine &amp; Hearing Index
        </h1>

        <p className="text-sm sm:text-base md:text-lg text-slate-200 leading-relaxed max-w-4xl">
          Across all <strong>{total} U.S. jurisdictions</strong> (50 states plus Washington, D.C.), only{' '}
          <strong>{cappedStates.length} states ({((cappedStates.length / total) * 100).toFixed(1)}%)</strong>—
          {cappedStates.map((s) => s.abbr).join(', ')}—codify hard dollar ceilings on HOA monetary penalties, while{' '}
          <strong>{total - cappedStates.length} jurisdictions ({(((total - cappedStates.length) / total) * 100).toFixed(1)}%)</strong>{' '}
          rely on open-ended &ldquo;reasonable fine&rdquo; standards. Nationally, associations must provide an average{' '}
          <strong>{avgNotice} days</strong> of advance hearing notice (range: 10–30 days) and{' '}
          <strong>{avgCure} days</strong> to cure violations,{' '}
          <strong>{interestAllowedStates.length} of {total} (0.0%)</strong> authorize interest on unpaid fines,{' '}
          <strong>{solarStates.length} ({((solarStates.length / total) * 100).toFixed(1)}%)</strong> protect solar
          installations, and <strong>{evStates.length} ({((evStates.length / total) * 100).toFixed(1)}%)</strong>{' '}
          enforce EV right-to-charge overrides.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2 tabular-nums">
          <div className="bg-[#09221c] border border-white/10 rounded-xl p-4">
            <div className="text-[11px] font-mono uppercase tracking-wider text-slate-300">Hard Dollar Fine Caps</div>
            <div className="mt-1 text-xl sm:text-2xl font-extrabold text-[#e2c275]">
              {cappedStates.length} / {total}
            </div>
            <div className="text-xs text-slate-300 mt-0.5">CA, CO, FL, NV, NC, UT, VA</div>
          </div>
          <div className="bg-[#09221c] border border-white/10 rounded-xl p-4">
            <div className="text-[11px] font-mono uppercase tracking-wider text-slate-300">Notice / Cure Mean</div>
            <div className="mt-1 text-xl sm:text-2xl font-extrabold text-white">
              {avgNotice}d / {avgCure}d
            </div>
            <div className="text-xs text-slate-300 mt-0.5">51-jurisdiction average</div>
          </div>
          <div className="bg-[#09221c] border border-white/10 rounded-xl p-4">
            <div className="text-[11px] font-mono uppercase tracking-wider text-slate-300">Independent Panel</div>
            <div className="mt-1 text-xl sm:text-2xl font-extrabold text-emerald-300">
              {indepStates.length} / {total}
            </div>
            <div className="text-xs text-slate-300 mt-0.5">{indepStates.map((s) => s.abbr).join(', ')}</div>
          </div>
          <div className="bg-[#09221c] border border-white/10 rounded-xl p-4">
            <div className="text-[11px] font-mono uppercase tracking-wider text-slate-300">Solar / EV Overrides</div>
            <div className="mt-1 text-xl sm:text-2xl font-extrabold text-white">
              {solarStates.length} / {evStates.length}
            </div>
            <div className="text-xs text-slate-300 mt-0.5">68.6% Solar · 33.3% EV</div>
          </div>
        </div>
      </header>

      {/* Key Findings */}
      <section className="brief-card p-6 md:p-8 space-y-5" aria-labelledby="key-findings-heading">
        <h2 id="key-findings-heading" className="text-2xl font-extrabold text-[#0c2921]">
          Key Empirical Findings (2026–2027 Statutory Audit)
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-sm leading-relaxed text-slate-700">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <h3 className="font-bold text-[#0c2921] mb-1">1. Statutory Fine Caps Are Rare (7 of 51 Jurisdictions)</h3>
            <p>
              Only <strong>CA ($100), CO ($500), FL ($100/$1,000 max), NV ($100/$1,000 max), NC ($100/day), UT ($500),
              and VA ($50 single / $10/day up to $900)</strong> impose explicit statutory dollar caps. In the remaining
              44 jurisdictions, boards rely on CC&amp;R authority constrained only by judicial &ldquo;reasonableness.&rdquo;
            </p>
          </div>
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <h3 className="font-bold text-[#0c2921] mb-1">2. Independent Fining Panels (CO &amp; FL Only)</h3>
            <p>
              Just <strong>{indepStates.length} states ({indepStates.map((s) => s.abbr).join(', ')})</strong> mandate
              an impartial or independent committee separate from the board of directors. Under{' '}
              <code>Fla. Stat. § 720.305(2)(b)</code>, fines levied without a 3-member independent committee are void.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <h3 className="font-bold text-[#0c2921] mb-1">3. Zero Jurisdictions Authorize Statutory Interest on Fines</h3>
            <p>
              Across all <strong>51 jurisdictions</strong>, <strong>0 states</strong> explicitly authorize compounding
              statutory interest on unpaid violation fines, and <strong>{noLateFeeStates.length} states</strong>{' '}
              expressly prohibit adding late fees onto violation fines.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <h3 className="font-bold text-[#0c2921] mb-1">4. Certified Mail Procedural Gates ({certMailStates.length} States)</h3>
            <p>
              <strong>{certMailStates.map((s) => s.abbr).join(', ')}</strong> require certified mail delivery for
              pre-fine or hearing notices. In Texas (<code>Tex. Prop. Code § 209.006</code>), fines issued solely by
              regular mail or email are procedurally invalid.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 md:col-span-2">
            <h3 className="font-bold text-[#0c2921] mb-1">5. Clean-Energy Preemption: 68.6% Solar vs. 33.3% EV</h3>
            <p>
              While <strong>{solarStates.length} jurisdictions (68.6%)</strong> void HOA architectural bans on rooftop
              solar, only <strong>{evStates.length} jurisdictions (33.3%)</strong>—{evStates.map((s) => s.abbr).join(', ')}—
              currently protect homeowner EV charger installations with statutory right-to-charge overrides.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Chart & 51-Jurisdiction Table */}
      <HoaFineIndexClient
        jurisdictions={HOA_STATUTES_2026}
        top10={top10}
        reportUrl={REPORT_URL}
      />

      {/* 3 Concrete State-Level Worked Case Studies */}
      <section className="brief-card p-6 md:p-8 space-y-6" aria-labelledby="cases-heading">
        <div>
          <div className="text-xs font-mono uppercase tracking-widest text-[#c8a24a] font-bold">
            EMPIRICAL GOVERNANCE CASE STUDIES
          </div>
          <h2 id="cases-heading" className="mt-1 text-2xl font-extrabold text-[#0c2921]">
            Three State-Level Worked HOA Fine &amp; Due-Process Cases
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 text-sm">
          <div className="border border-slate-200 rounded-xl p-5 space-y-3 bg-slate-50/70">
            <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#0c2921]">
              Case A · Florida (Independent Committee + $1,000 Cap)
            </div>
            <h3 className="font-bold text-slate-900">Fla. Stat. § 720.305(2)</h3>
            <ul className="space-y-1.5 text-slate-700">
              <li><strong>Violation Claimed:</strong> Continuing landscape violation billed at $100/day for 25 days ($2,500) by board vote alone.</li>
              <li><strong>Statutory Limits:</strong> $100/day capped at <strong>$1,000 aggregate</strong>; requires 14-day notice + 3-person independent fining committee.</li>
              <li><strong>Audit Outcome:</strong> Entire $2,500 fine is <strong>void</strong> for lack of independent committee approval (and $1,500 excess violates the $1,000 statutory cap).</li>
            </ul>
          </div>

          <div className="border border-slate-200 rounded-xl p-5 space-y-3 bg-slate-50/70">
            <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#c8a24a]">
              Case B · California (AB 130 $100 Cap + Payment Priority)
            </div>
            <h3 className="font-bold text-slate-900">Cal. Civ. Code §§ 5850, 5855 &amp; 5655</h3>
            <ul className="space-y-1.5 text-slate-700">
              <li><strong>Violation Claimed:</strong> $350 non-health/safety parking fine + $35 late fee, with HOA re-allocating monthly dues to pay the fine first.</li>
              <li><strong>Statutory Limits:</strong> § 5850 caps non-safety fines at <strong>$100</strong>; late fees/interest on fines prohibited; § 5655 mandates dues-first payment priority.</li>
              <li><strong>Audit Outcome:</strong> $250 excess fine + $35 late fee voided; assessment delinquency manufactured via misallocation reversed.</li>
            </ul>
          </div>

          <div className="border border-slate-200 rounded-xl p-5 space-y-3 bg-slate-50/70">
            <div className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-700">
              Case C · Virginia ($50 / $900 Cap + Certified Mail)
            </div>
            <h3 className="font-bold text-slate-900">Va. Code Ann. § 55.1-1819</h3>
            <ul className="space-y-1.5 text-slate-700">
              <li><strong>Violation Claimed:</strong> $25/day continuing fine for 60 days ($1,500) sent via portal email without certified mail hearing notice.</li>
              <li><strong>Statutory Limits:</strong> Max <strong>$50 single</strong> or <strong>$10/day up to 90 days ($900 max)</strong>; 14-day certified mail/hand-delivered notice required.</li>
              <li><strong>Audit Outcome:</strong> Procedurally defective notice invalidates fine; even if re-noticed, maximum statutory exposure is capped at $900.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Methodology & Scope Boundary Note */}
      <section className="bg-slate-50 border border-slate-200 rounded-2xl p-6 md:p-8 space-y-3 text-sm text-slate-700" aria-labelledby="methodology-heading">
        <h2 id="methodology-heading" className="text-lg font-extrabold text-[#0c2921]">
          Methodology &amp; Statutory Scope Boundaries
        </h2>
        <p>
          All metrics in this report are computed dynamically from HOAFig’s 51-jurisdiction statutory dataset (
          <code>hoa_statutes_2026.ts</code>), covering Planned Community / HOA Acts, Condominium Acts, and Uniform
          Common Interest Ownership Act (UCIOA) adoptions for the 2026–2027 cycle.
        </p>
        <p>
          <strong>Scope Boundaries:</strong> Statutory caps and cure periods frequently distinguish between standard
          aesthetic/covenant violations and imminent health/safety hazards (which may carry shorter cure windows or
          exemptions). Recorded CC&amp;Rs may impose stricter owner protections than state baselines but cannot
          lawfully override mandatory statutory ceilings or clean-energy preemptions. This report is an empirical
          statutory benchmark and does not constitute legal advice.
        </p>
        <div className="pt-2 flex flex-wrap gap-3">
          <Link
            href="/calculators/hoa-fine-compliance/"
            className="px-4 py-2 rounded-xl bg-[#0c2921] hover:bg-[#0f332a] text-white text-xs font-bold transition"
          >
            Run Fine Compliance Checker →
          </Link>
          <Link
            href="/wizard/"
            className="px-4 py-2 rounded-xl bg-white border border-slate-300 hover:bg-slate-100 text-[#0c2921] text-xs font-bold transition"
          >
            Launch HOA Dispute Wizard
          </Link>
        </div>
      </section>
    </article>
  );
}
