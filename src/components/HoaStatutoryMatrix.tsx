import React from 'react';
import Link from 'next/link';
import { HOA_STATUTES_2026 } from '@/data/hoa_statutes_2026';
import TableExitCaptureStrip from '@/components/TableExitCaptureStrip';

const TOP_10_HOA_ABBRS = ['CA', 'FL', 'TX', 'AZ', 'CO', 'NC', 'GA', 'VA', 'IL', 'WA'];

export default function HoaStatutoryMatrix() {
  const rows = TOP_10_HOA_ABBRS.map((abbr) => HOA_STATUTES_2026.find((s) => s.abbr === abbr)).filter(
    (s): s is NonNullable<typeof s> => Boolean(s)
  );

  return (
    <section className="container-exec space-y-4" aria-labelledby="hoa-matrix-heading">
      <div className="brief-card overflow-hidden">
        <div className="p-6 border-b border-slate-200 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <div className="text-xs font-mono uppercase tracking-widest text-[#854d0e] font-bold">
              2026 STATUTORY MATRIX · TOP 10 HOA STATES
            </div>
            <h2 id="hoa-matrix-heading" className="mt-1 text-2xl font-extrabold text-[#0c2921]">
              2026 State HOA Fine &amp; Hearing Statutory Matrix
            </h2>
            <p className="mt-1.5 text-xs sm:text-sm text-slate-600 max-w-3xl">
              Primary statutory fine caps, mandatory notice and cure windows, and board hearing rights across the 10 highest-volume HOA jurisdictions.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 shrink-0">
            <Link
              href="/reports/2026-us-50-state-hoa-fine-and-hearing-index/"
              className="px-4 py-2 rounded-xl bg-[#c8a24a] hover:bg-[#b5913d] text-[#09221c] text-xs font-bold transition"
            >
              2026–2027 50-State Index Report →
            </Link>
            <Link
              href="/calculators/hoa-fine-compliance/"
              className="px-4 py-2 rounded-xl bg-[#0c2921] hover:bg-[#0f332a] text-white text-xs font-bold transition"
            >
              Fine Compliance Checker
            </Link>
            <Link
              href="/toolkits/"
              className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-[#0c2921] text-xs font-bold transition"
            >
              Hearing Toolkits
            </Link>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-[#09221c] text-white text-[11px] font-mono uppercase tracking-wider">
                <th scope="col" className="px-2.5 py-2.5">State</th>
                <th scope="col" className="px-2.5 py-2.5">Notice / Cure</th>
                <th scope="col" className="px-2.5 py-2.5">Statutory Fine Cap</th>
                <th scope="col" className="px-2.5 py-2.5">Hearing Mandate</th>
                <th scope="col" className="px-2.5 py-2.5">Primary Statute</th>
                <th scope="col" className="px-2.5 py-2.5 text-right">Appeal Guide</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {rows.map((s) => (
                <tr key={s.abbr} className="hover:bg-slate-50 transition-colors">
                  <td className="px-2.5 py-2.5 font-bold text-[#0c2921] whitespace-nowrap">
                    {s.name} ({s.abbr})
                  </td>
                  <td className="px-2.5 py-2.5 text-slate-700 font-medium">
                    {s.abbr === 'TX'
                      ? '30d from mail to request hearing; ≥10d notice'
                      : s.abbr === 'CA'
                      ? '10d notice + cure prior to hearing (AB 130)'
                      : `${s.mandatoryNoticeDays}d notice / ${s.mandatoryCureDays}d cure`}
                  </td>
                  <td className="px-2.5 py-2.5 font-mono font-bold text-[#059669] whitespace-nowrap">
                    {s.abbr === 'VA'
                      ? '$50 single / $10/d (90d max)'
                      : s.abbr === 'FL'
                      ? '$1,000 cap (no lien <$1k)'
                      : s.continuingFineCapUsd
                      ? `$${s.continuingFineCapUsd.toLocaleString()} cap`
                      : s.perViolationCapUsd
                      ? `$${s.perViolationCapUsd.toLocaleString()} / violation`
                      : 'Reasonable / Gov. Docs'}
                  </td>
                  <td className="px-2.5 py-2.5 text-slate-600 max-w-[180px] truncate" title={s.hearingRight}>
                    {s.independentCommitteeRequired ? 'Independent Committee' : 'Board Hearing Right'}
                  </td>
                  <td className="px-2.5 py-2.5 font-mono text-xs text-slate-600 max-w-[180px] truncate" title={s.primaryStatute}>
                    {s.primaryStatute}
                  </td>
                  <td className="px-2.5 py-2.5 text-right whitespace-nowrap">
                    <Link
                      href={`/states/${s.slug}/fine-appeal/`}
                      className="text-xs font-bold text-[#0c2921] hover:text-[#059669] hover:underline"
                    >
                      {s.abbr} Appeal Guide →
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <TableExitCaptureStrip />
    </section>
  );
}
