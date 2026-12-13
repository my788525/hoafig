'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { HOA_STATUTES_2026 } from '@/data/hoa_statutes_2026';

export default function HomeQuickAudit() {
  const [stateAbbr, setStateAbbr] = useState('FL');
  const [fineAmount, setFineAmount] = useState('250');
  const [noticeDays, setNoticeDays] = useState('7');

  const statute = useMemo(
    () => HOA_STATUTES_2026.find((s) => s.abbr === stateAbbr) || HOA_STATUTES_2026[0],
    [stateAbbr]
  );

  const fine = Math.max(0, Number(fineAmount) || 0);
  const days = Math.max(0, Number(noticeDays) || 0);
  const reqNotice = statute.mandatoryNoticeDays || 0;
  const maxCap = statute.perViolationCapUsd;

  const hasNoticeDefect = reqNotice > 0 && days < reqNotice;
  const exceedsCap = maxCap !== null && maxCap > 0 && fine > maxCap;

  return (
    <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-4 sm:p-5 space-y-3 text-left">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
          Instant 3-Field Statutory Quick-Audit
        </span>
        <span className="text-[11px] font-mono text-slate-300">{statute.primaryStatute}</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div>
          <label htmlFor="qa-state" className="block text-[11px] font-semibold text-slate-200 mb-1">
            State
          </label>
          <select
            id="qa-state"
            value={stateAbbr}
            onChange={(e) => setStateAbbr(e.target.value)}
            className="w-full rounded-lg bg-white text-slate-900 text-sm font-semibold px-3 py-2 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-400"
          >
            {HOA_STATUTES_2026.map((s) => (
              <option key={s.abbr} value={s.abbr}>
                {s.name} ({s.abbr})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="qa-fine" className="block text-[11px] font-semibold text-slate-200 mb-1">
            Billed Fine ($)
          </label>
          <input
            id="qa-fine"
            type="number"
            min={0}
            value={fineAmount}
            onChange={(e) => setFineAmount(e.target.value)}
            className="w-full rounded-lg bg-white text-slate-900 text-sm font-semibold px-3 py-2 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-400"
          />
        </div>

        <div>
          <label htmlFor="qa-days" className="block text-[11px] font-semibold text-slate-200 mb-1">
            Notice Given (Days)
          </label>
          <input
            id="qa-days"
            type="number"
            min={0}
            value={noticeDays}
            onChange={(e) => setNoticeDays(e.target.value)}
            className="w-full rounded-lg bg-white text-slate-900 text-sm font-semibold px-3 py-2 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-400"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <div className="flex flex-wrap items-center gap-2">
          {exceedsCap ? (
            <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-bold bg-rose-500/20 text-rose-200 border border-rose-400/40">
              Exceeds Lawful Cap (${maxCap?.toLocaleString()})
            </span>
          ) : (
            <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-bold bg-emerald-500/20 text-emerald-200 border border-emerald-400/40">
              Lawful Cap: {maxCap !== null && maxCap > 0 ? `$${maxCap.toLocaleString()}` : 'Governing Docs'}
            </span>
          )}

          {hasNoticeDefect ? (
            <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-bold bg-amber-500/20 text-amber-200 border border-amber-400/40">
              Notice Defect ({days}d &lt; {reqNotice}d min)
            </span>
          ) : (
            <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-bold bg-emerald-500/20 text-emerald-200 border border-emerald-400/40">
              Notice Window OK ({reqNotice > 0 ? `${reqNotice}d min` : 'Check Docs'})
            </span>
          )}
        </div>

        <Link
          href={`/calculators/hoa-fine-compliance/?state=${stateAbbr}`}
          className="text-xs font-bold text-amber-300 hover:text-amber-200 underline underline-offset-2"
        >
          Open Full {stateAbbr} Workbench →
        </Link>
      </div>
    </div>
  );
}
