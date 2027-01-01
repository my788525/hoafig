'use client';

import { useEffect, useRef, useState } from 'react';

// Creem Checkout URLs — Unified 2027 Compliance Workbook ($14)
export const CREEM_TIER1_URL =
  'https://mail.lianu.com/api/creem/checkout?pid=prod_76cs15Pf8zdFgwZ1CpZYrw&src=hoafig_tier1_letter&redirect_url=https%3A%2F%2Fhoafig.com%2Ftoolkits%2F%3Fstatus%3Dsuccess';
export const CREEM_TIER2_URL =
  'https://mail.lianu.com/api/creem/checkout?pid=prod_76cs15Pf8zdFgwZ1CpZYrw&src=hoafig_tier2_packet&redirect_url=https%3A%2F%2Fhoafig.com%2Ftoolkits%2F%3Fstatus%3Dsuccess';

interface VipConversionModuleProps {
  stateAbbr: string;
  stateName: string;
  statuteCitation: string;
  billedFine: number;
  capExcess: number;
  defectsChecked?: string[];
  noticeDays?: number;
}

function trackVipEvent(eventName: string, payload: Record<string, unknown>) {
  try {
    const w = window as unknown as {
      matrixAnalytics?: { track?: (name: string, data?: Record<string, unknown>) => void };
      _m?: { track?: (name: string, data?: Record<string, unknown>) => void };
    };
    if (w.matrixAnalytics?.track) {
      w.matrixAnalytics.track(eventName, payload);
    } else if (w._m?.track) {
      w._m.track(eventName, payload);
    }
  } catch {
    // Safe no-op if analytics helper is absent
  }
}

export default function VipConversionModule({
  stateAbbr,
  stateName,
  statuteCitation,
  billedFine,
  capExcess,
  defectsChecked = [
    'Written Notice & Cure Period Audit',
    'Impartial Board Hearing Opportunity',
    'Statutory Fine Cap Compliance',
  ],
  noticeDays = 14,
}: VipConversionModuleProps) {
  const previewRef = useRef<HTMLDivElement | null>(null);
  const [viewedTracked, setViewedTracked] = useState(false);

  const fmt = (n: number) =>
    new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(n);

  const [todayStr, setTodayStr] = useState('');
  useEffect(() => {
    try {
      sessionStorage.setItem(
        'matrix_pro_prefill',
        JSON.stringify({
          state: stateAbbr,
          stateName,
          amount: String(billedFine || 0),
          calc: `${stateName} HOA Fine & Hearing Defense`,
          ts: Date.now(),
        })
      );
    } catch {}
  }, [stateAbbr, stateName, billedFine]);
  useEffect(() => {
    setTodayStr(
      new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      })
    );
  }, []);

  useEffect(() => {
    const el = previewRef.current;
    if (!el || viewedTracked || typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          trackVipEvent('vip_preview_viewed', {
            site: 'hoafig.com',
            state: stateAbbr,
            amount: billedFine,
          });
          setViewedTracked(true);
          obs.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [stateAbbr, billedFine, viewedTracked]);

  const downloadIcsReminder = () => {
    trackVipEvent('vip_free_checklist_clicked', {
      site: 'hoafig.com',
      state: stateAbbr,
      action: 'ics_reminder',
    });
    const target = new Date();
    target.setDate(target.getDate() + Math.max(1, noticeDays));
    const ymd = target.toISOString().slice(0, 10).replace(/-/g, '');
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//HOAFig//Hearing Notice Deadline Reminder//EN',
      'BEGIN:VEVENT',
      `UID:hoafig-${stateAbbr}-${ymd}@hoafig.com`,
      `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').slice(0, 15)}Z`,
      `DTSTART;VALUE=DATE:${ymd}`,
      `SUMMARY:${stateName} HOA Hearing Notice & Fine Dispute Deadline (${statuteCitation})`,
      `DESCRIPTION:Submit your written HOA fine dispute & request for board hearing records for your ${fmt(billedFine)} fine. Return to https://hoafig.com/ to generate your Hearing Defense Packet.`,
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${stateAbbr.toLowerCase()}-hoa-hearing-deadline.ics`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handlePrintChecklist = () => {
    trackVipEvent('vip_free_checklist_clicked', {
      site: 'hoafig.com',
      state: stateAbbr,
      action: 'print_checklist',
    });
    if (typeof window !== 'undefined') {
      window.print();
    }
  };

  return (
    <section
      ref={previewRef}
      aria-label="Submission-Ready HOA Hearing Defense Packet"
      className="space-y-4 mt-4 text-left"
    >
      {/* [C1] DYNAMIC FROSTED-GLASS PRE-FILLED PAGE-1 PREVIEW */}
      <div className="bg-white rounded-2xl border-2 border-slate-300 shadow-md overflow-hidden text-slate-900">
        <div className="bg-slate-900 text-white px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-amber-400" />
            <span className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
              Page 1 Preview · Auto-Populated From Your Audit
            </span>
          </div>
          <span className="text-[11px] font-semibold bg-amber-500/20 border border-amber-400/40 text-amber-200 px-2.5 py-0.5 rounded-full">
            Verified 2026 State Statute · Unlike Generic AI Drafts
          </span>
        </div>

        <div className="p-5 font-serif space-y-3">
          {/* Top ~30% Razor-Sharp */}
          <div className="border-b border-slate-200 pb-2.5 flex flex-wrap justify-between gap-2 text-xs text-slate-600 font-sans">
            <div>
              <strong className="text-slate-900">VIA USPS CERTIFIED MAIL · BOARD HEARING REQUEST</strong>
              <div>Date: {todayStr} · Jurisdiction: {stateName} ({statuteCitation})</div>
            </div>
            <div className="text-right">
              <div>Billed Fine: <strong>{fmt(billedFine)}</strong></div>
              <div>Statutory Cap Excess: <strong className="text-rose-700">{fmt(capExcess)}</strong></div>
            </div>
          </div>

          <div className="text-xs font-sans font-bold uppercase tracking-wide text-slate-800 bg-slate-100 px-3 py-2 rounded-lg border border-slate-200">
            RE: Formal Dispute of HOA Fine ({fmt(billedFine)}) &amp; Demand for Statutory Due-Process Hearing
          </div>

          <p className="text-sm leading-relaxed text-slate-800">
            <strong>Dear Board of Directors &amp; Association Manager,</strong> Pursuant to <strong>{statuteCitation}</strong>, I formally contest the <strong>{fmt(billedFine)}</strong> assessment{capExcess > 0 ? ` (which exceeds the applicable statutory cap by ${fmt(capExcess)})` : ''} and request an impartial board hearing. Fatal procedural defects identified: <strong>{defectsChecked.join(' · ')}</strong>.
          </p>

          {/* Bottom ~70% Frosted-Glass */}
          <div className="relative pt-1">
            <div
              className="select-none pointer-events-none space-y-2.5 text-sm leading-relaxed text-slate-700 p-3 rounded-xl bg-slate-50/70"
              style={{ filter: 'blur(5px)' }}
            >
              <p>
                <strong>2. MANDATORY DUE-PROCESS &amp; NOTICE DEFECTS:</strong> Under {stateName} law, fines cannot be levied without proper written notice, a statutory cure window, and an opportunity to be heard before an impartial panel.
              </p>
              <p>
                <strong>3. DEMAND FOR FINE LEDGER &amp; SELECTIVE ENFORCEMENT RECORDS:</strong> Please produce the complete fine ledger, board meeting minutes, and comparable enforcement records prior to the scheduled hearing.
              </p>
              <div className="pt-2 font-mono text-xs border-t border-slate-200">
                Respectfully submitted, [Homeowner Name] · Lot/Unit #[Unit]
              </div>
            </div>

            <div className="mt-2.5 text-center">
              <span className="inline-block text-[11px] font-sans font-semibold text-amber-900 bg-amber-50 border border-amber-200 rounded-full px-3 py-1">
                Built around 2026 state HOA due-process &amp; fine-cap statutes (written notice, cure period, impartial hearing) — ready to hand to your board.
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* [C2] 2-TIER ANCHOR PRICING CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm flex flex-col justify-between space-y-3 text-slate-900">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                Tier 1 · Impulse Entry
              </span>
              <span className="text-lg font-black text-slate-900">$9</span>
            </div>
            <h3 className="text-base font-extrabold text-slate-900">
              Written Fine Dispute Letter
            </h3>
            <p className="text-xs text-slate-600">
              Submission-ready, pre-filled HOA fine &amp; procedural defect dispute letter for {stateName} (DOCX + PDF).
            </p>
            <ul className="text-xs text-slate-700 space-y-1 pt-1">
              <li>✓ Pre-filled HOA Fine &amp; Procedural Defect Dispute Letter (DOCX + PDF)</li>
              <li>✓ Statutory cap &amp; mandatory notice citations for {stateName}</li>
              <li>✓ Formal request for board hearing &amp; fine ledger records</li>
            </ul>
          </div>

          <a
            href={CREEM_TIER1_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-offer-action="buy"
            data-offer-tier="tier1"
            onClick={() =>
              trackVipEvent('vip_tier_clicked', {
                site: 'hoafig.com',
                tier: 'tier1',
                state: stateAbbr,
                amount: billedFine,
              })
            }
            className="w-full inline-flex items-center justify-center rounded-xl border-2 border-slate-900 bg-white hover:bg-slate-900 hover:text-white px-4 py-2.5 text-xs font-black text-slate-900 transition no-underline text-center"
          >
            Get {stateName} Dispute Letter ($9) →
          </a>
        </div>

        <div className="bg-slate-900 text-white rounded-2xl border-2 border-amber-400 p-4 shadow-lg flex flex-col justify-between space-y-3 relative">
          <div className="absolute -top-3 right-4 bg-amber-400 text-slate-950 text-[10px] font-black uppercase tracking-wider px-3 py-0.5 rounded-full shadow">
            MOST POPULAR
          </div>
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
                Tier 2 · Complete Action Dossier
              </span>
              <span className="text-lg font-black text-white">$24.99</span>
            </div>
            <h3 className="text-base font-extrabold text-white">
              Complete HOA Hearing Defense Packet
            </h3>
            <p className="text-xs text-slate-300">
              Attorney-style statutory reference kit &amp; board hearing binder for your {fmt(billedFine)} fine.
            </p>
            <ul className="text-xs text-slate-200 space-y-1 pt-1">
              <li>✓ Everything in Tier 1 (Pre-filled DOCX + PDF)</li>
              <li>✓ 5-Minute HOA Board Hearing Speaking Script (structured for board minutes)</li>
              <li>✓ CC&amp;R Selective Enforcement &amp; Records Inspection Request Letter</li>
              <li>✓ USPS Certified Mail &amp; Hearing Evidence Binder SOP</li>
            </ul>
          </div>

          <a
            href={CREEM_TIER2_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-offer-action="buy"
            data-offer-tier="tier2"
            onClick={() =>
              trackVipEvent('vip_tier_clicked', {
                site: 'hoafig.com',
                tier: 'tier2',
                state: stateAbbr,
                amount: billedFine,
              })
            }
            className="w-full inline-flex items-center justify-center rounded-xl bg-amber-400 hover:bg-amber-300 px-4 py-2.5 text-xs font-black text-slate-950 transition no-underline text-center shadow"
          >
            Get Your {stateName} HOA Hearing Defense Packet ($24.99) →
          </a>
        </div>
      </div>

      {/* [C3] NORTH AMERICAN CHECKOUT TRUST STRIP */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 text-[11px] font-semibold text-slate-700">
        <div>✓ Instant PDF + Editable DOCX Download</div>
        <div>✓ No Account or Subscription Required</div>
        <div>✓ Apple Pay · Google Pay · Major Cards (Creem)</div>
        <div>✓ 30-Day Money-Back Guarantee · support@hoafig.com</div>
      </div>

      {/* [C4] "NOT READY YET" RETENTION HOOK */}
      <div className="bg-white border border-slate-200 rounded-xl p-3.5 flex flex-wrap items-center justify-between gap-3 text-slate-900 print:border-slate-400">
        <div className="space-y-0.5">
          <div className="text-xs font-extrabold text-slate-900">
            Need time to gather CC&amp;Rs, violation notices, or photos first?
          </div>
          <div className="text-[11px] text-slate-600">
            Save a free {stateName} 6-point procedural defect checklist or add your hearing notice deadline.
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2 print:hidden">
          <button
            type="button"
            onClick={handlePrintChecklist}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-slate-50 hover:bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-800 transition cursor-pointer"
          >
            Print Free {stateName} 6-Point HOA Procedural Defect Checklist
          </button>
          <button
            type="button"
            onClick={downloadIcsReminder}
            className="inline-flex items-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50 hover:bg-amber-100 px-3 py-1.5 text-xs font-bold text-amber-900 transition cursor-pointer"
          >
            + Add Hearing Deadline (.ics)
          </button>
        </div>

        {/* Dual-Tier Frosted Preview + Trust Strip */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-white/80 backdrop-blur-md p-4 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <div className="text-xs font-extrabold uppercase tracking-wider text-slate-900">
                HOA Fine Dispute &amp; Compliance Workbook (2027) — $14
              </div>
              <p className="text-xs text-slate-600 mt-1">
                One-time download: HOA_Fine_Dispute_Compliance_2027.xlsx with notice-window checks, cap formulas &amp; certified-mail templates.
              </p>
            </div>
            <a
              href={CREEM_TIER2_URL}
              data-offer-id="prod_76cs15Pf8zdFgwZ1CpZYrw"
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 inline-flex items-center justify-center rounded-lg bg-slate-900 px-4 py-2 text-xs font-bold text-white hover:bg-slate-800 transition"
            >
              Get Excel Workbook ($14) →
            </a>
          </div>
          <div className="mt-3 pt-2.5 border-t border-slate-200/80 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] font-medium text-slate-500">
            <span>✓ 100% Client-Side Privacy</span>
            <span>✓ Instant Printable PDF/DOCX</span>
            <span>✓ State Statute Citation Reference</span>
          </div>
        </div>
      </div>
    </section>
  );
}
