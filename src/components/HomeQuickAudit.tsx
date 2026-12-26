'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { HOA_STATUTES_2026 } from '@/data/hoa_statutes_2026';
import VipConversionModule from '@/components/VipConversionModule';

const CREEM_PACKET_URL =
  'https://mail.lianu.com/api/creem/checkout?pid=prod_76cs15Pf8zdFgwZ1CpZYrw&src=hoafig_quick_audit&redirect_url=https%3A%2F%2Fhoafig.com%2Ftoolkits%2F%3Fstatus%3Dsuccess';

export default function HomeQuickAudit() {
  const [stateAbbr, setStateAbbr] = useState('FL');
  const [fineAmount, setFineAmount] = useState('250');
  const [noticeDays, setNoticeDays] = useState('7');
  const [hasWrittenSpecifics, setHasWrittenSpecifics] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const s = params.get('state');
    const f = params.get('fine');
    const d = params.get('days');
    const sp = params.get('specifics');
    if (s && HOA_STATUTES_2026.some((item) => item.abbr === s.toUpperCase())) {
      setStateAbbr(s.toUpperCase());
    }
    if (f !== null && !Number.isNaN(Number(f))) setFineAmount(String(Math.max(0, Number(f))));
    if (d !== null && !Number.isNaN(Number(d))) setNoticeDays(String(Math.max(0, Number(d))));
    if (sp === '1' || sp === 'true') setHasWrittenSpecifics(true);
  }, []);

  const statute = useMemo(
    () => HOA_STATUTES_2026.find((s) => s.abbr === stateAbbr) || HOA_STATUTES_2026[0],
    [stateAbbr]
  );

  const fine = Math.max(0, Number(fineAmount) || 0);
  const days = Math.max(0, Number(noticeDays) || 0);
  const reqNotice = statute.mandatoryNoticeDays || 0;
  const maxCap = statute.continuingFineCapUsd ?? statute.perViolationCapUsd;
  const isContinuingCap = Boolean(statute.continuingFineCapUsd && statute.dailyAccrualCapUsd);

  const hasNoticeDefect = reqNotice > 0 && days < reqNotice;
  const exceedsCap = maxCap !== null && maxCap > 0 && fine > maxCap;
  const missingSpecifics = !hasWrittenSpecifics;

  const defects = useMemo(() => {
    const list: { code: string; label: string; detail: string }[] = [];
    if (hasNoticeDefect) {
      list.push({
        code: 'NOTICE_WINDOW',
        label: 'Insufficient Hearing Notice Days',
        detail: `Notice given (${days}d) is below the ${reqNotice}-day statutory minimum under ${statute.primaryStatute}.`,
      });
    }
    if (missingSpecifics) {
      list.push({
        code: 'WRITTEN_SPECIFICS',
        label: 'Missing Written Violation Specifics',
        detail: `Notice lacks explicit CC&R section citation, alleged conduct date, or cure/hearing instructions.`,
      });
    }
    if (exceedsCap && maxCap !== null) {
      list.push({
        code: 'FINE_CAP_BREACH',
        label: 'Statutory Fine Cap Breach',
        detail: isContinuingCap
          ? `Billed fine ($${fine.toLocaleString()}) exceeds the $${maxCap.toLocaleString()} max aggregate cap ($${statute.dailyAccrualCapUsd}/day continuing unless governing documents expressly authorize more) under ${statute.primaryStatute}.`
          : `Billed fine ($${fine.toLocaleString()}) exceeds the $${maxCap.toLocaleString()} per-violation cap (${statute.primaryStatute}).`,
      });
    }
    return list;
  }, [hasNoticeDefect, missingSpecifics, exceedsCap, isContinuingCap, days, reqNotice, fine, maxCap, statute.primaryStatute, statute.dailyAccrualCapUsd]);

  const handleCopyShareLink = () => {
    if (typeof window === 'undefined') return;
    const url = new URL(window.location.href);
    url.searchParams.set('state', stateAbbr);
    url.searchParams.set('fine', String(fine));
    url.searchParams.set('days', String(days));
    url.searchParams.set('specifics', hasWrittenSpecifics ? '1' : '0');
    navigator.clipboard?.writeText(url.toString());
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  // Live SVG chart scaling
  const chartCap = maxCap && maxCap > 0 ? maxCap : Math.max(fine, 100);
  const maxFineScale = Math.max(fine, chartCap, 100);
  const fineBarPct = Math.min(100, Math.round((fine / maxFineScale) * 100));
  const capBarPct = Math.min(100, Math.round((chartCap / maxFineScale) * 100));

  const maxDayScale = Math.max(days, reqNotice || 14, 14);
  const daysBarPct = Math.min(100, Math.round((days / maxDayScale) * 100));
  const reqBarPct = Math.min(100, Math.round(((reqNotice || 0) / maxDayScale) * 100));

  return (
    <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-4 sm:p-5 space-y-4 text-left">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
          Instant 3-Field Statutory Quick-Audit &amp; Procedural Defect Detector
        </span>
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-mono text-slate-300">{statute.primaryStatute}</span>
          <button
            type="button"
            onClick={handleCopyShareLink}
            className="text-[11px] font-semibold px-2 py-0.5 rounded bg-white/10 hover:bg-white/20 text-amber-200 border border-white/20 transition-colors"
          >
            {copiedLink ? 'Link Copied!' : 'Share Audit URL'}
          </button>
        </div>
      </div>

      {/* 3-Field Inputs */}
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

      {/* Written Specifics Toggle */}
      <label className="flex items-center gap-2 text-xs text-slate-200 cursor-pointer select-none">
        <input
          type="checkbox"
          checked={hasWrittenSpecifics}
          onChange={(e) => setHasWrittenSpecifics(e.target.checked)}
          className="rounded border-slate-300 text-amber-500 focus:ring-amber-400"
        />
        <span>
          Written notice specifies exact CC&amp;R section, violation date, and hearing/cure rights
        </span>
      </label>

      {/* Procedural Defect Auto-Detector */}
      <div className="rounded-lg bg-slate-950/60 border border-white/15 p-3 space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-200">
            Procedural Defect Auto-Detector
          </span>
          <span
            className={`text-[11px] font-bold px-2 py-0.5 rounded ${
              defects.length > 0
                ? 'bg-rose-500/20 text-rose-200 border border-rose-400/40'
                : 'bg-emerald-500/20 text-emerald-200 border border-emerald-400/40'
            }`}
          >
            {defects.length > 0 ? `${defects.length} Defect(s) Flagged` : '0 Statutory Defects'}
          </span>
        </div>

        {defects.length > 0 ? (
          <ul className="space-y-1.5">
            {defects.map((d) => (
              <li key={d.code} className="text-xs text-rose-100 bg-rose-950/40 border border-rose-500/30 rounded px-2.5 py-1.5">
                <strong className="text-rose-300">{d.label}:</strong> {d.detail}
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-xs text-emerald-200">
            No facial fine-cap or notice-window defect detected under {statute.primaryStatute}. Verify CC&amp;R architectural &amp; selective-enforcement records before paying.
          </p>
        )}
      </div>

      {/* Live SVG Chart */}
      <div className="rounded-lg bg-slate-950/50 border border-white/10 p-3">
        <div className="text-[11px] font-semibold text-slate-300 mb-2">
          Live Statutory Threshold Comparison ({statute.abbr})
        </div>
        <svg viewBox="0 0 420 76" className="w-full h-auto" role="img" aria-label="Live fine cap and notice window comparison chart">
          {/* Fine vs Cap */}
          <text x="0" y="12" fill="#cbd5e1" fontSize="10" fontWeight="600">
            Billed Fine (${fine.toLocaleString()}) vs {isContinuingCap ? `Aggregate Cap ($${maxCap?.toLocaleString()} max; $${statute.dailyAccrualCapUsd}/day)` : `Cap (${maxCap ? `$${maxCap.toLocaleString()}` : 'CC&Rs'})`}
          </text>
          <rect x="0" y="17" width="420" height="8" rx="4" fill="#1e293b" />
          <rect x="0" y="17" width={Math.max(4, (fineBarPct / 100) * 420)} height="8" rx="4" fill={exceedsCap ? '#f43f5e' : '#38bdf8'} />
          {maxCap ? (
            <line
              x1={(capBarPct / 100) * 420}
              y1="14"
              x2={(capBarPct / 100) * 420}
              y2="28"
              stroke="#fbbf24"
              strokeWidth="2"
            />
          ) : null}

          {/* Notice vs Required */}
          <text x="0" y="48" fill="#cbd5e1" fontSize="10" fontWeight="600">
            Notice Given ({days}d) vs Statutory Minimum ({reqNotice > 0 ? `${reqNotice}d` : 'CC&Rs'})
          </text>
          <rect x="0" y="53" width="420" height="8" rx="4" fill="#1e293b" />
          <rect x="0" y="53" width={Math.max(4, (daysBarPct / 100) * 420)} height="8" rx="4" fill={hasNoticeDefect ? '#f59e0b' : '#10b981'} />
          {reqNotice > 0 ? (
            <line
              x1={(reqBarPct / 100) * 420}
              y1="50"
              x2={(reqBarPct / 100) * 420}
              y2="64"
              stroke="#fbbf24"
              strokeWidth="2"
            />
          ) : null}
        </svg>
      </div>

      {/* Compliant CTA + Workbench Link */}
      <figure className="overflow-hidden rounded-lg border border-white/15 bg-white">
        <img
          src="/previews/hoafig_HOA_Fine_Dispute_Compliance_2027_preview_1200.webp"
          alt="Preview of the HOA Fine Dispute Compliance 2027 Excel workbook"
          width={1200}
          height={675}
          loading="lazy"
          className="w-full h-auto block"
        />
      </figure>
      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <a
          href={CREEM_PACKET_URL}
          data-offer-id="prod_76cs15Pf8zdFgwZ1CpZYrw"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center px-3.5 py-2 rounded-lg text-xs font-bold bg-amber-400 hover:bg-amber-300 text-slate-950 transition-colors"
        >
          Get HOA Fine Dispute Compliance Excel ($14) →
        </a>
        <Link
          href={`/calculators/hoa-fine-compliance/?state=${stateAbbr}`}
          className="text-xs font-bold text-amber-300 hover:text-amber-200 underline underline-offset-2"
        >
          Open Full {stateAbbr} Workbench →
        </Link>
      </div>

      <VipConversionModule
        stateAbbr={stateAbbr}
        stateName={statute.name}
        statuteCitation={statute.primaryStatute}
        billedFine={fine}
        capExcess={exceedsCap && maxCap ? fine - maxCap : 0}
        defectsChecked={[
          ...(hasNoticeDefect ? [`Notice < ${reqNotice} Days`] : []),
          ...(exceedsCap ? [`Exceeds $${maxCap} Cap`] : []),
          ...(missingSpecifics ? ['Missing Written Specifics'] : []),
        ].length > 0
          ? [
              ...(hasNoticeDefect ? [`Notice < ${reqNotice} Days`] : []),
              ...(exceedsCap ? [`Exceeds $${maxCap} Cap`] : []),
              ...(missingSpecifics ? ['Missing Written Specifics'] : []),
            ]
          : ['6-Point Procedural Audit']}
        noticeDays={reqNotice || 14}
      />

      {/* Next-Step Decision Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2 border-t border-white/10">
        <Link
          href="/guides/14-day-hoa-violation-response-playbook/"
          className="rounded-lg bg-white/5 hover:bg-white/10 border border-white/15 p-2.5 transition-colors"
        >
          <div className="text-[11px] font-bold text-amber-300">Step 1: Hearing Playbook</div>
          <div className="text-[11px] text-slate-300 mt-0.5">14-day response &amp; board questions</div>
        </Link>
        <Link
          href={`/calculators/hoa-fine-compliance/?state=${stateAbbr}`}
          className="rounded-lg bg-white/5 hover:bg-white/10 border border-white/15 p-2.5 transition-colors"
        >
          <div className="text-[11px] font-bold text-sky-300">Step 2: {stateAbbr} Fine Audit</div>
          <div className="text-[11px] text-slate-300 mt-0.5">Daily accrual &amp; cap calculator</div>
        </Link>
        <Link
          href="/research/2026-2027-50-state-hoa-fine-cap-and-hearing-index/"
          className="rounded-lg bg-white/5 hover:bg-white/10 border border-white/15 p-2.5 transition-colors"
        >
          <div className="text-[11px] font-bold text-emerald-300">Step 3: 50-State Index</div>
          <div className="text-[11px] text-slate-300 mt-0.5">Compare statutory caps &amp; citations</div>
        </Link>
      </div>
    </div>
  );
}
