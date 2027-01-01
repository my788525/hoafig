'use client';

import { useState } from 'react';
import Link from 'next/link';

type Answer = 'yes' | 'no' | 'unsure' | null;

export default function InvestorCapSelfCheck() {
  const [hasRentalCap, setHasRentalCap] = useState<Answer>(null);
  const [stateRestriction, setStateRestriction] = useState<Answer>(null);
  const [isInstitutional, setIsInstitutional] = useState<Answer>(null);

  const complete = hasRentalCap !== null && stateRestriction !== null && isInstitutional !== null;

  const getSummary = () => {
    if (!complete) return null;

    if (isInstitutional === 'yes') {
      return {
        tone: 'border-amber-300 bg-amber-50/70',
        badge: 'Higher Governance Relevance',
        badgeClass: 'bg-amber-100 text-amber-900',
        body:
          hasRentalCap === 'yes'
            ? 'Your association already uses a rental or investor cap, and the transaction involves an institutional buyer. Track Treasury final rulemaking for federal bulk-purchase definitions while enforcing your existing CC&R leasing clauses under state notice rules.'
            : 'Because an institutional buyer is involved and no cap is currently recorded, your board may review whether a prospective CC&R amendment is warranted. Verify statutory voting thresholds and existing-owner grandfathering rules before putting a rental cap to a vote.',
      };
    }

    if (stateRestriction === 'yes') {
      return {
        tone: 'border-sky-300 bg-sky-50/70',
        badge: 'State-Law Guardrails Apply',
        badgeClass: 'bg-sky-100 text-sky-900',
        body: 'State statutes may limit new rental caps, protect current owners via grandfathering, or mandate minimum leasing allowances. Any federal proposed rule on institutional bulk purchases does not automatically override state HOA leasing protections for individual homeowners.',
      };
    }

    return {
      tone: 'border-emerald-300 bg-emerald-50/70',
      badge: 'Standard Individual-Owner Track',
      badgeClass: 'bg-emerald-100 text-emerald-900',
      body: 'Based on your answers, the Treasury proposed rule framework targeting large institutional investors is unlikely to alter day-to-day leasing for individual owners. Continue tracking owner-occupancy ratios during annual reserve and lending reviews.',
    };
  };

  const summary = getSummary();

  const optionClass = (active: boolean) =>
    `px-3.5 py-2 rounded-lg text-xs font-bold border transition cursor-pointer ${
      active
        ? 'bg-[#0f2747] text-white border-[#0f2747]'
        : 'bg-white text-slate-700 border-slate-300 hover:border-[#0f2747]'
    }`;

  return (
    <section
      aria-labelledby="self-check-heading"
      className="brief-card p-6 sm:p-7 space-y-5 border-slate-200 bg-slate-50/60"
    >
      <div className="space-y-1">
        <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-[#0f2747]/10 text-[#0f2747]">
          3-Question Self-Check
        </span>
        <h2 id="self-check-heading" className="text-xl font-extrabold text-[#0f2747]">
          Does Section 1001 Affect Your HOA Governance Review?
        </h2>
        <p className="text-xs sm:text-sm text-slate-600">
          Informational screening only. Treasury&apos;s Section 1001 framework remains a proposed rule pending final rulemaking.
        </p>
      </div>

      <div className="space-y-4">
        <div className="space-y-2">
          <p className="text-sm font-bold text-slate-900">
            1. Does your community already have a Rental Cap or Investor Cap in its CC&amp;Rs?
          </p>
          <div className="flex flex-wrap gap-2">
            {(['yes', 'no', 'unsure'] as const).map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => setHasRentalCap(v)}
                className={optionClass(hasRentalCap === v)}
              >
                {v === 'yes' ? 'Yes' : v === 'no' ? 'No' : 'Not sure'}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-sm font-bold text-slate-900">
            2. Does your state restrict new HOA rental caps (for example, grandfathering existing owners)?
          </p>
          <div className="flex flex-wrap gap-2">
            {(['yes', 'no', 'unsure'] as const).map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => setStateRestriction(v)}
                className={optionClass(stateRestriction === v)}
              >
                {v === 'yes' ? 'Yes' : v === 'no' ? 'No' : 'Not sure'}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-sm font-bold text-slate-900">
            3. Is the buyer or landlord in question a large institutional investor?
          </p>
          <div className="flex flex-wrap gap-2">
            {(['yes', 'no', 'unsure'] as const).map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => setIsInstitutional(v)}
                className={optionClass(isInstitutional === v)}
              >
                {v === 'yes' ? 'Yes' : v === 'no' ? 'No (individual)' : 'Not sure'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {summary && (
        <div className={`rounded-xl border p-4 sm:p-5 space-y-3 ${summary.tone}`}>
          <span className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold ${summary.badgeClass}`}>
            {summary.badge}
          </span>
          <p className="text-sm text-slate-800 leading-relaxed">{summary.body}</p>
          <div className="pt-2 border-t border-slate-200/80 flex flex-wrap gap-3 text-xs font-bold">
            <Link
              href="/calculators/ccr-preemption-checker/"
              className="text-[#0f2747] underline underline-offset-2 hover:text-[#059669]"
            >
              Check CC&amp;R vs. State Law Preemption →
            </Link>
            <Link
              href="/calculators/non-warrantable-condo-calculator/"
              className="text-[#0f2747] underline underline-offset-2 hover:text-[#059669]"
            >
              Check Owner-Occupancy &amp; Warrantability →
            </Link>
          </div>
        </div>
      )}
    </section>
  );
}
