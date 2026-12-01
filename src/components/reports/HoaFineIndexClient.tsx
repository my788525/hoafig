'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import type { HoaStatuteJurisdiction } from '@/data/hoa_statutes_2026';

interface Props {
  jurisdictions: HoaStatuteJurisdiction[];
  top10: HoaStatuteJurisdiction[];
  reportUrl: string;
}

type FilterMode = 'all' | 'capped' | 'indep' | 'certmail' | 'ev' | 'nolates';
type SortMode = 'name-asc' | 'notice-desc' | 'cure-desc' | 'cap-asc';

export default function HoaFineIndexClient({ jurisdictions, top10, reportUrl }: Props) {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<FilterMode>('all');
  const [sort, setSort] = useState<SortMode>('notice-desc');
  const [embedCopied, setEmbedCopied] = useState(false);
  const [citeCopied, setCiteCopied] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = jurisdictions.filter((s) => {
      const matchesQuery =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.abbr.toLowerCase().includes(q) ||
        s.primaryStatute.toLowerCase().includes(q);
      if (!matchesQuery) return false;

      if (filter === 'capped')
        return s.perViolationCapUsd !== null || s.continuingFineCapUsd !== null || s.dailyAccrualCapUsd !== null;
      if (filter === 'indep') return s.independentCommitteeRequired;
      if (filter === 'certmail') return s.certifiedMailRequired;
      if (filter === 'ev') return s.evOverrideProtected;
      if (filter === 'nolates') return s.lateFeesOnFinesAllowed === false;
      return true;
    });

    return [...list].sort((a, b) => {
      if (sort === 'notice-desc') return b.mandatoryNoticeDays - a.mandatoryNoticeDays || a.name.localeCompare(b.name);
      if (sort === 'cure-desc') return b.mandatoryCureDays - a.mandatoryCureDays || a.name.localeCompare(b.name);
      if (sort === 'cap-asc') {
        const capA = a.perViolationCapUsd ?? 999999;
        const capB = b.perViolationCapUsd ?? 999999;
        return capA - capB || a.name.localeCompare(b.name);
      }
      return a.name.localeCompare(b.name);
    });
  }, [jurisdictions, query, filter, sort]);

  const handleExportCsv = () => {
    const headers = [
      'Jurisdiction',
      'Abbr',
      'Primary Statute',
      'Per-Violation Cap (USD)',
      'Continuing Cap (USD)',
      'Daily Accrual Cap (USD)',
      'Mandatory Notice (Days)',
      'Mandatory Cure (Days)',
      'Independent Committee Required',
      'Certified Mail Required',
      'Late Fees On Fines Allowed',
      'Interest On Fines Allowed',
      'Solar Override Protected',
      'EV Override Protected',
      'Records Inspection (Days)',
    ];
    const esc = (v: string | number | boolean | null) =>
      `"${String(v === null ? 'No Statutory Cap' : v).replace(/"/g, '""')}"`;
    const rows = filtered.map((s) =>
      [
        s.name,
        s.abbr,
        s.primaryStatute,
        s.perViolationCapUsd,
        s.continuingFineCapUsd,
        s.dailyAccrualCapUsd,
        s.mandatoryNoticeDays,
        s.mandatoryCureDays,
        s.independentCommitteeRequired ? 'Yes' : 'No',
        s.certifiedMailRequired ? 'Yes' : 'No',
        String(s.lateFeesOnFinesAllowed),
        s.interestOnFinesAllowed ? 'Yes' : 'No',
        s.solarOverrideProtected ? 'Yes' : 'No',
        s.evOverrideProtected ? 'Yes' : 'No',
        s.recordsInspectionDays,
      ]
        .map(esc)
        .join(',')
    );
    const csv = [headers.map(esc).join(','), ...rows].join('\r\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = '2026-us-50-state-hoa-fine-and-hearing-index.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleCopyEmbed = async () => {
    const snippet = `<figure style="font-family:system-ui,sans-serif;border:1px solid #d1d5db;border-radius:12px;padding:16px;max-width:720px;background:#fff;">
  <figcaption style="font-weight:700;font-size:15px;color:#0c2921;margin-bottom:8px;">2026 U.S. Top-10 HOA States: Mandatory Hearing Notice &amp; Cure Windows</figcaption>
  <iframe src="${reportUrl}#top10-chart" title="2026 U.S. HOA Fine & Hearing Index Chart" width="100%" height="420" style="border:0;" loading="lazy"></iframe>
  <p style="font-size:12px;color:#475569;margin-top:8px;">Source: <a href="${reportUrl}" target="_blank" rel="noopener">HOAFig 2026–2027 U.S. 50-State HOA Fine &amp; Hearing Index</a></p>
</figure>`;
    try {
      await navigator.clipboard.writeText(snippet);
      setEmbedCopied(true);
      setTimeout(() => setEmbedCopied(false), 2500);
    } catch {
      setEmbedCopied(false);
    }
  };

  const handleCopyCitation = async () => {
    const citation = `HOAFig Governance & Statutory Desk. (2026). 2026–2027 U.S. 50-State HOA Fine & Hearing Index (51 Jurisdictions). HOAFig. ${reportUrl}`;
    try {
      await navigator.clipboard.writeText(citation);
      setCiteCopied(true);
      setTimeout(() => setCiteCopied(false), 2500);
    } catch {
      setCiteCopied(false);
    }
  };

  const maxNotice = 30;

  return (
    <div className="space-y-10">
      {/* Embeddable Top-10 Chart */}
      <section
        id="top10-chart"
        className="brief-card p-6 md:p-8"
        aria-labelledby="top10-chart-heading"
      >
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 pb-6 border-b border-slate-200">
          <div>
            <div className="text-xs font-mono uppercase tracking-widest text-[#c8a24a] font-bold">
              EMBEDDABLE BENCHMARK CHART · TOP 10 HOA JURISDICTIONS
            </div>
            <h2 id="top10-chart-heading" className="mt-1 text-xl md:text-2xl font-extrabold text-[#0c2921]">
              Top-10 HOA States: Mandatory Notice Windows &amp; Statutory Fine Caps (2026)
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-slate-600">
              Comparing mandatory advance hearing notice periods (10–30 days) and statutory fine ceilings across the 10 largest U.S. HOA markets.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 shrink-0">
            <button
              type="button"
              onClick={handleCopyEmbed}
              className="px-3.5 py-2 text-xs font-bold rounded-xl border border-slate-300 bg-white text-[#0c2921] hover:bg-slate-50 transition cursor-pointer"
            >
              {embedCopied ? 'Copied Embed HTML!' : '<Embed This Chart>'}
            </button>
            <button
              type="button"
              onClick={handleCopyCitation}
              className="px-3.5 py-2 text-xs font-bold rounded-xl bg-[#0c2921] text-white hover:bg-[#0f332a] transition cursor-pointer"
            >
              {citeCopied ? 'Copied Citation!' : 'Cite Report'}
            </button>
          </div>
        </div>

        <div className="mt-6 space-y-3" role="img" aria-label="Horizontal bar chart of HOA mandatory notice days and fine caps for Top 10 states">
          {top10.map((s) => {
            const pct = Math.min(100, Math.round((s.mandatoryNoticeDays / maxNotice) * 100));
            const hasCap = s.perViolationCapUsd !== null || s.continuingFineCapUsd !== null;
            return (
              <div key={s.abbr} className="grid grid-cols-12 items-center gap-3 text-xs sm:text-sm">
                <div className="col-span-4 sm:col-span-3 font-bold text-[#0c2921] truncate">
                  {s.name} ({s.abbr})
                </div>
                <div className="col-span-5 sm:col-span-6">
                  <div className="w-full bg-slate-100 rounded-full h-5 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${hasCap ? 'bg-[#0c2921]' : 'bg-[#c8a24a]'}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
                <div className="col-span-3 text-right flex items-center justify-end gap-2 tabular-nums">
                  <span className="font-mono font-bold text-slate-900">{s.mandatoryNoticeDays}d notice</span>
                  <span className="hidden sm:inline-block px-2 py-0.5 rounded bg-slate-100 text-slate-700 text-[11px] font-semibold">
                    {s.perViolationCapUsd !== null ? `$${s.perViolationCapUsd} cap` : 'Reasonable'}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
        <div className="mt-4 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
          <span>Bar scale: 0 to 30 days mandatory advance hearing notice.</span>
          <span>Forest Green = Statutory Dollar Cap Enacted · Gold = &ldquo;Reasonable&rdquo; Standard (No Hard Cap)</span>
        </div>
      </section>

      {/* 51-Jurisdiction Interactive Table */}
      <section
        id="jurisdiction-index"
        className="brief-card overflow-hidden"
        aria-labelledby="table-heading"
      >
        <div className="p-6 md:p-8 border-b border-slate-200 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <div className="text-xs font-mono uppercase tracking-widest text-[#c8a24a] font-bold">
                COMPLETE STATUTORY DATASET · 51 JURISDICTIONS
              </div>
              <h2 id="table-heading" className="mt-1 text-xl md:text-2xl font-extrabold text-[#0c2921]">
                Searchable 51-Jurisdiction HOA Fine Cap, Hearing &amp; Override Table
              </h2>
            </div>
            <button
              type="button"
              onClick={handleExportCsv}
              className="px-4 py-2.5 rounded-xl bg-[#0c2921] hover:bg-[#0f332a] text-white text-xs font-bold transition cursor-pointer shrink-0"
            >
              Export Filtered CSV ({filtered.length} rows)
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            <div className="md:col-span-5">
              <label htmlFor="hoa-search" className="sr-only">Search state, abbr, or statute</label>
              <input
                id="hoa-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search state, abbr (e.g. FL), or statute..."
                className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0c2921]"
              />
            </div>
            <div className="md:col-span-4">
              <label htmlFor="hoa-filter" className="sr-only">Filter jurisdictions</label>
              <select
                id="hoa-filter"
                value={filter}
                onChange={(e) => setFilter(e.target.value as FilterMode)}
                className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-[#0c2921]"
              >
                <option value="all">All 51 Jurisdictions</option>
                <option value="capped">Hard Statutory Dollar Cap Enacted (7)</option>
                <option value="indep">Independent Hearing Committee Required (2)</option>
                <option value="certmail">Certified Mail Mandated (5)</option>
                <option value="ev">EV Right-to-Charge Protected (17)</option>
                <option value="nolates">Late Fees on Fines Prohibited (11)</option>
              </select>
            </div>
            <div className="md:col-span-3">
              <label htmlFor="hoa-sort" className="sr-only">Sort jurisdictions</label>
              <select
                id="hoa-sort"
                value={sort}
                onChange={(e) => setSort(e.target.value as SortMode)}
                className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-[#0c2921]"
              >
                <option value="notice-desc">Sort: Longest Notice Window</option>
                <option value="cure-desc">Sort: Longest Cure Window</option>
                <option value="cap-asc">Sort: Strictest Dollar Cap First</option>
                <option value="name-asc">Sort: State A–Z</option>
              </select>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-[#09221c] text-white text-[11px] font-mono uppercase tracking-wider">
                <th scope="col" className="px-4 py-3">Jurisdiction</th>
                <th scope="col" className="px-4 py-3">Per-Violation / Max Cap</th>
                <th scope="col" className="px-4 py-3">Notice / Cure</th>
                <th scope="col" className="px-4 py-3">Indep. Panel</th>
                <th scope="col" className="px-4 py-3">Cert. Mail</th>
                <th scope="col" className="px-4 py-3">Solar / EV</th>
                <th scope="col" className="px-4 py-3">Primary Statute</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 tabular-nums">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-8 text-center text-slate-500">
                    No jurisdictions match the current filter criteria.
                  </td>
                </tr>
              ) : (
                filtered.map((s) => (
                  <tr key={s.abbr} className="hover:bg-slate-50 transition-colors">
                    <td className="px-4 py-3 font-bold text-[#0c2921] whitespace-nowrap">
                      <Link href={`/states/${s.slug}/`} className="hover:underline">
                        {s.name} ({s.abbr})
                      </Link>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap font-semibold text-slate-900">
                      {s.perViolationCapUsd !== null
                        ? `$${s.perViolationCapUsd}${s.continuingFineCapUsd ? ` / $${s.continuingFineCapUsd} max` : ''}`
                        : 'No hard cap'}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap font-mono text-slate-800">
                      {s.mandatoryNoticeDays}d / {s.mandatoryCureDays}d
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      {s.independentCommitteeRequired ? (
                        <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 text-xs font-semibold">Yes</span>
                      ) : (
                        <span className="text-slate-400 text-xs">No</span>
                      )}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      {s.certifiedMailRequired ? (
                        <span className="px-2 py-0.5 rounded bg-amber-50 text-amber-800 text-xs font-semibold">Required</span>
                      ) : (
                        <span className="text-slate-400 text-xs">No</span>
                      )}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-xs text-slate-700">
                      {s.solarOverrideProtected ? 'Solar' : '—'} / {s.evOverrideProtected ? 'EV' : '—'}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-slate-600">{s.primaryStatute}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
