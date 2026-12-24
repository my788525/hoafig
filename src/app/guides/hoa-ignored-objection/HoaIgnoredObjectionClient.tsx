'use client';

import React, { useState, useMemo } from 'react';
import ToolPaywallDossier from '@/components/ToolPaywallDossier';

interface ChecklistItem {
  id: string;
  label: string;
  statute?: string;
  detail: string;
}

const STEP1_REGULATOR_ITEMS: ChecklistItem[] = [
  {
    id: 'fl-dbpr',
    label: 'Florida: File DBPR Division of Condominiums / HOA Complaint (Fla. Stat. § 720.303(5))',
    statute: 'FL § 720.303(5)',
    detail:
      'If your HOA fails to provide official records within 10 business days of a written certified request, statutory minimum damages are $50/calendar day up to 10 days ($500) plus attorney fees and DBPR regulatory intervention.'
  },
  {
    id: 'ca-davis-stirling',
    label: 'California: Serve Statutory Records Inspection & IDR/ADR Demand (Cal. Civ. Code §§ 5200–5240 & 5900)',
    statute: 'CA Civ. Code §§ 5200–5240',
    detail:
      'Associations must produce current-year financial/meeting records within 10 business days and prior-year records within 30 calendar days. Ignoring an Internal Dispute Resolution (IDR) request violates Civ. Code § 5910 and triggers up to $500 civil penalty per denial in Small Claims.'
  },
  {
    id: 'tx-prop-code',
    label: 'Texas: Escalate Under Tex. Prop. Code § 209.005 & § 209.0051 (Certified Records & Open-Meeting Rules)',
    statute: 'TX Prop. Code § 209.005',
    detail:
      'Texas POAs must respond to certified records requests within 10 business days (or send a written extension notice up to 15 additional business days). Unanswered § 209.007 hearing objections invalidate fine/enforcement charges.'
  },
  {
    id: 'mn-ombudsman',
    label: 'Minnesota / State Ombudsman: File with HOA Ombudsman or State Attorney General (MN HF 1268 / State Consumer Division)',
    statute: 'MN HF 1268 / State AG',
    detail:
      'States with dedicated HOA Ombudsmen (NV, VA, CO, MN, FL) or active AG Consumer Divisions require management companies to respond formally to administrative inquiries, often forcing immediate fine reversals or records production.'
  }
];

const STEP3_BINDER_ITEMS: ChecklistItem[] = [
  {
    id: 'hoa-ccr-bylaws',
    label: 'Recorded CC&Rs, Bylaws & Fine/Records Policy Pages',
    detail:
      'Print only the relevant enforcement, fining-committee, and records-access sections—highlight any missing fine schedule or unrecorded rule amendment.'
  },
  {
    id: 'hoa-cert-mail',
    label: 'USPS Certified Mail Receipts & Tracking Logs (Objection + Records Request)',
    detail:
      'Attach the green return-receipt card or USPS.com tracking history proving the exact date the Board or CAM received your written objection and records demand.'
  },
  {
    id: 'hoa-timeline',
    label: '10-Day / 14-Day Statutory Clock & Silence Chronology',
    detail:
      'One-page timeline showing: Violation/Fine Notice Date -> Timely Written Objection Sent -> Statutory Records Deadline -> Board Failure to Hold Hearing or Produce Records.'
  },
  {
    id: 'hoa-ledger',
    label: 'Association Account Ledger & Unlawful Late-Fee / Interest Breakdown',
    detail:
      'Highlight any contested fines, compounded late fees, or collection fees posted before a lawful hearing or while your objection was pending.'
  },
  {
    id: 'hoa-selective',
    label: 'Timestamped Selective-Enforcement Photo Log (Neighbor Comparables)',
    detail:
      'If disputing an ARC or architectural fine, include 5–10 dated photos of identical un-fined conditions in the same subdivision.'
  },
  {
    id: 'hoa-recall-petition',
    label: 'Board Recall / Special Meeting Petition & Quorum Tally (If Pursuing Recall)',
    detail:
      'Documented proof of ignored homeowner objections and withheld financial records is the #1 catalyst for gathering the 10%–51% member signatures required for a special recall meeting.'
  }
];

interface StatePreset {
  id: 'FL' | 'CA' | 'TX' | 'OTHER';
  label: string;
  dailyPenalty: number;
  maxPenaltyDays: number;
  basePenalty: number;
  filingFee: number;
}

const STATE_PRESETS: StatePreset[] = [
  { id: 'FL', label: 'Florida (§ 720.303(5) $50/day)', dailyPenalty: 50, maxPenaltyDays: 10, basePenalty: 0, filingFee: 85 },
  { id: 'CA', label: 'California (Civ. Code § 5235 $500/denial)', dailyPenalty: 0, maxPenaltyDays: 0, basePenalty: 500, filingFee: 75 },
  { id: 'TX', label: 'Texas (§ 209.005 + Filing Costs)', dailyPenalty: 0, maxPenaltyDays: 0, basePenalty: 0, filingFee: 54 },
  { id: 'OTHER', label: 'Other State (Custom Statutory / Fee)', dailyPenalty: 25, maxPenaltyDays: 10, basePenalty: 0, filingFee: 75 }
];

export default function HoaIgnoredObjectionClient() {
  const [regulatorChecked, setRegulatorChecked] = useState<Record<string, boolean>>({
    'fl-dbpr': true
  });
  const [binderChecked, setBinderChecked] = useState<Record<string, boolean>>({
    'hoa-ccr-bylaws': true,
    'hoa-cert-mail': true
  });

  // Step 2 Estimator State
  const [presetId, setPresetId] = useState<'FL' | 'CA' | 'TX' | 'OTHER'>('FL');
  const [contestedFines, setContestedFines] = useState<number>(1250);
  const [daysDelayed, setDaysDelayed] = useState<number>(14);
  const [dailyPenaltyRate, setDailyPenaltyRate] = useState<number>(50);
  const [maxPenaltyDays, setMaxPenaltyDays] = useState<number>(10);
  const [fixedStatutoryPenalty, setFixedStatutoryPenalty] = useState<number>(0);
  const [courtFilingFee, setCourtFilingFee] = useState<number>(85);

  // Limited Common Element (Window / Exterior) Repair & Lawsuit ROI State (e.g., WA RCW 64.90)
  const [lceRepairQuote, setLceRepairQuote] = useState<number>(30000);
  const [lceSmallClaimsCap, setLceSmallClaimsCap] = useState<number>(10000);
  const [lceEstLegalFee, setLceEstLegalFee] = useState<number>(18000);
  const [lceClauseType, setLceClauseType] = useState<'hoa_maintains' | 'ambiguous' | 'owner_maintains'>('ambiguous');

  const applyPreset = (p: StatePreset) => {
    setPresetId(p.id);
    setDailyPenaltyRate(p.dailyPenalty);
    setMaxPenaltyDays(p.maxPenaltyDays);
    setFixedStatutoryPenalty(p.basePenalty);
    setCourtFilingFee(p.filingFee);
  };

  const calc = useMemo(() => {
    const safeFines = Math.max(0, Number.isFinite(contestedFines) ? contestedFines : 0);
    const safeDays = Math.max(0, Number.isFinite(daysDelayed) ? daysDelayed : 0);
    const safeRate = Math.max(0, Number.isFinite(dailyPenaltyRate) ? dailyPenaltyRate : 0);
    const safeMaxDays = Math.max(0, Number.isFinite(maxPenaltyDays) ? maxPenaltyDays : 0);
    const safeFixed = Math.max(0, Number.isFinite(fixedStatutoryPenalty) ? fixedStatutoryPenalty : 0);
    const safeFee = Math.max(0, Number.isFinite(courtFilingFee) ? courtFilingFee : 0);

    const billableDays = safeMaxDays > 0 ? Math.min(safeDays, safeMaxDays) : safeDays;
    const accruedDailyPenalty = billableDays * safeRate;
    const totalStatutoryPenalty = accruedDailyPenalty + safeFixed;
    const totalClaimable = safeFines + totalStatutoryPenalty + safeFee;

    return {
      safeFines,
      billableDays,
      accruedDailyPenalty,
      safeFixed,
      totalStatutoryPenalty,
      safeFee,
      totalClaimable
    };
  }, [contestedFines, daysDelayed, dailyPenaltyRate, maxPenaltyDays, fixedStatutoryPenalty, courtFilingFee]);

  const fmt = (n: number) => `$${n.toLocaleString('en-US')}`;

  const toggleRegulator = (id: string) => {
    setRegulatorChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleBinder = (id: string) => {
    setBinderChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const regulatorDoneCount = STEP1_REGULATOR_ITEMS.filter((i) => regulatorChecked[i.id]).length;
  const binderDoneCount = STEP3_BINDER_ITEMS.filter((i) => binderChecked[i.id]).length;

  return (
    <div className="space-y-8">
      {/* Step 1: State Ombudsman / Regulator Pressure Checklist */}
      <section
        id="step-1-ombudsman"
        className="brief-card p-6 sm:p-8 space-y-5 scroll-mt-20"
      >
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-slate-100 pb-4">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-widest text-[#c8a24a] font-bold">
              STEP 1 OF 3 · STATUTORY REGULATOR LEVERAGE
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0c2921] mt-1">
              State Ombudsman &amp; Regulator Pressure Checklist
            </h2>
          </div>
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-slate-100 text-[#0c2921] text-xs font-mono font-bold self-start sm:self-center">
            {regulatorDoneCount} / {STEP1_REGULATOR_ITEMS.length} Completed
          </span>
        </div>

        <div className="bg-amber-50/80 border-l-4 border-[#c8a24a] rounded-r-xl p-4 text-xs sm:text-sm text-slate-800 leading-relaxed">
          <strong className="text-[#0c2921]">Why HOA Boards &amp; Management Companies Respond to Statutory Records Penalties:</strong>{' '}
          Most HOA boards ignore informal emails because there is zero personal or corporate penalty for silence. Once you serve a formal statutory records request and copy your state HOA Ombudsman, DBPR, or Attorney General, daily statutory penalties (such as Florida&apos;s $50/day under § 720.303(5)) and mandatory fee-shifting statutes turn board silence into an immediate balance-sheet liability.
        </div>

        <div className="space-y-3">
          {STEP1_REGULATOR_ITEMS.map((item) => {
            const checked = !!regulatorChecked[item.id];
            return (
              <label
                key={item.id}
                className={`flex items-start gap-3.5 p-4 rounded-xl border transition cursor-pointer ${
                  checked
                    ? 'bg-emerald-50/50 border-[#059669]/40'
                    : 'bg-slate-50/60 border-slate-200 hover:border-[#0c2921]/40'
                }`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleRegulator(item.id)}
                  className="mt-1 h-4 w-4 rounded border-slate-300 text-[#059669] focus:ring-[#059669] shrink-0"
                />
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-bold text-[#0c2921]">{item.label}</span>
                    <span className="px-2 py-0.5 rounded bg-slate-200/80 text-[#0c2921] font-mono text-[10px] font-bold">
                      {item.statute}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.detail}</p>
                </div>
              </label>
            );
          })}
        </div>
      </section>

      {/* Step 2: Statutory Records Penalty & Small Claims Recovery Estimator */}
      <section
        id="step-2-estimator"
        className="brief-card p-6 sm:p-8 space-y-6 scroll-mt-20"
      >
        <div className="border-b border-slate-100 pb-4">
          <div className="text-[11px] font-mono uppercase tracking-widest text-[#059669] font-bold">
            STEP 2 OF 3 · QUANTIFY STATUTORY RECOVERY
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#0c2921] mt-1">
            Statutory Records Penalty &amp; Small Claims Recovery Estimator
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            Estimate your total Small Claims or pre-suit IDR/ADR demand—combining reversed unlawful fines/fees, statutory records-withholding penalties, and recoverable court filing fees.
          </p>
        </div>

        {/* State Presets */}
        <div className="flex flex-wrap gap-2">
          {STATE_PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => applyPreset(p)}
              className={`px-3 py-1.5 rounded-full text-xs font-bold border transition cursor-pointer ${
                presetId === p.id
                  ? 'bg-[#0c2921] text-white border-[#0c2921]'
                  : 'bg-white text-[#0c2921] border-slate-300 hover:border-[#0c2921]'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          {/* Inputs */}
          <div className="space-y-4">
            <div>
              <label htmlFor="hoa-contested-fines" className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                Contested Fines, Late Fees &amp; Assessments ($)
              </label>
              <input
                id="hoa-contested-fines"
                type="number"
                min={0}
                step={25}
                value={contestedFines}
                onChange={(e) => setContestedFines(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-bold text-[#0c2921] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#0c2921]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="hoa-days-delayed" className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                  Days Records Withheld Past Deadline
                </label>
                <input
                  id="hoa-days-delayed"
                  type="number"
                  min={0}
                  step={1}
                  value={daysDelayed}
                  onChange={(e) => setDaysDelayed(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-bold text-[#0c2921] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#0c2921]"
                />
              </div>
              <div>
                <label htmlFor="hoa-daily-rate" className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                  Daily Statutory Penalty ($/day)
                </label>
                <input
                  id="hoa-daily-rate"
                  type="number"
                  min={0}
                  step={5}
                  value={dailyPenaltyRate}
                  onChange={(e) => setDailyPenaltyRate(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-bold text-[#0c2921] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#0c2921]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="hoa-fixed-penalty" className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                  Fixed Civil Penalty (e.g. CA $500)
                </label>
                <input
                  id="hoa-fixed-penalty"
                  type="number"
                  min={0}
                  step={50}
                  value={fixedStatutoryPenalty}
                  onChange={(e) => setFixedStatutoryPenalty(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-bold text-[#0c2921] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#0c2921]"
                />
              </div>
              <div>
                <label htmlFor="hoa-filing-fee" className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                  Small Claims Filing Fee ($)
                </label>
                <input
                  id="hoa-filing-fee"
                  type="number"
                  min={0}
                  step={5}
                  value={courtFilingFee}
                  onChange={(e) => setCourtFilingFee(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-bold text-[#0c2921] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#0c2921]"
                />
              </div>
            </div>
          </div>

          {/* Output Card */}
          <div className="bg-[#0c2921] text-white rounded-2xl p-6 space-y-4">
            <div className="text-[11px] font-mono uppercase tracking-widest text-[#e2c275] font-bold">
              ESTIMATED STATUTORY &amp; SMALL CLAIMS RECOVERY
            </div>
            <div className="text-3xl sm:text-4xl font-extrabold tabular-nums">
              {fmt(calc.totalClaimable)}
            </div>

            <div className="space-y-2 pt-2 border-t border-white/15 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-300">Contested Fines / Assessments Reversed</span>
                <span className="font-bold tabular-nums">{fmt(calc.safeFines)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-300">
                  Daily Records Penalty ({calc.billableDays} days × {fmt(dailyPenaltyRate)}/day)
                </span>
                <span className="font-bold text-[#e2c275] tabular-nums">+{fmt(calc.accruedDailyPenalty)}</span>
              </div>
              {calc.safeFixed > 0 && (
                <div className="flex justify-between">
                  <span className="text-slate-300">Fixed Statutory Civil Penalty</span>
                  <span className="font-bold text-[#e2c275] tabular-nums">+{fmt(calc.safeFixed)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-slate-300">Recoverable Court Filing Fee</span>
                <span className="font-bold tabular-nums">+{fmt(calc.safeFee)}</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-white/15 text-sm font-extrabold">
                <span>Total Claimable / Settlement Leverage</span>
                <span className="text-emerald-400 tabular-nums">{fmt(calc.totalClaimable)}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mid-Page VIP Dossier Offer */}
      <ToolPaywallDossier
        badge="STEP-2 HOA ESCALATION & RECORDS KIT"
        title="HOA Ignored Objection, Records Penalty & ADR Escalation Pack (2026)"
        desc="Unlock the editable .DOCX FL DBPR/CA IDR & Records Penalty Demand templates, Statutory Records Penalty & Small Claims Ledger, and Board Recall & Exhibit Index."
        price="$14.90"
        pid="pdt_0Nt8gu0rziWwWK1XbF3Sc"
        features={[
          '00_START_HERE_HOA_OMBUDSMAN_&_ADR_PLAYBOOK.pdf',
          '01_FL_DBPR_CA_IDR_&_Records_Penalty_Demand.docx',
          '02_Statutory_Records_Penalty_&_Small_Claims_Ledger.xlsx',
          '03_Board_Recall_&_Small_Claims_Exhibit_Index.txt'
        ]}
        dynamicAmount={fmt(calc.totalClaimable)}
        docType="Step-2 HOA Escalation & Statutory Records Dossier"
        storageKey="hoa_ignored_objection"
        sampleLines={[
          { label: 'Jurisdiction Preset', value: presetId },
          { label: 'Contested Fines & Fees', value: fmt(calc.safeFines) },
          { label: 'Statutory Records Penalty', value: fmt(calc.totalStatutoryPenalty) },
          { label: 'Total Claimable Recovery', value: fmt(calc.totalClaimable) }
        ]}
      />

      {/* Step 3: Board Recall / Small Claims Evidence Binder Checklist */}
      <section
        id="step-3-binder"
        className="brief-card p-6 sm:p-8 space-y-5 scroll-mt-20"
      >
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-slate-100 pb-4">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-widest text-[#0c2921] font-bold">
              STEP 3 OF 3 · RECALL OR COURT EXECUTION
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0c2921] mt-1">
              Board Recall &amp; Small Claims Evidence Binder Checklist
            </h2>
          </div>
          <div className="flex items-center gap-2 no-print">
            <span className="px-3 py-1 rounded-full bg-slate-100 text-[#0c2921] text-xs font-mono font-bold">
              {binderDoneCount} / {STEP3_BINDER_ITEMS.length} Packed
            </span>
            <button
              type="button"
              onClick={() => window.print()}
              className="px-4 py-2 rounded-xl bg-[#059669] hover:bg-emerald-700 text-white text-xs font-bold transition cursor-pointer"
            >
              Print Evidence Binder Checklist
            </button>
          </div>
        </div>

        <p className="text-xs sm:text-sm text-slate-600">
          Whether you are filing in Small Claims Court, demanding mandatory IDR/ADR mediation, or organizing a homeowner Board Recall petition, assemble these six tabbed exhibits before serving your final notice.
        </p>

        <div className="space-y-3">
          {STEP3_BINDER_ITEMS.map((item, idx) => {
            const checked = !!binderChecked[item.id];
            return (
              <label
                key={item.id}
                className={`flex items-start gap-3.5 p-4 rounded-xl border transition cursor-pointer ${
                  checked
                    ? 'bg-emerald-50/50 border-[#059669]/40'
                    : 'bg-slate-50/60 border-slate-200 hover:border-[#0c2921]/40'
                }`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleBinder(item.id)}
                  className="mt-1 h-4 w-4 rounded border-slate-300 text-[#059669] focus:ring-[#059669] shrink-0"
                />
                <div className="space-y-1">
                  <div className="text-sm font-bold text-[#0c2921]">
                    Tab {idx + 1}: {item.label}
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.detail}</p>
                </div>
              </label>
            );
          })}
        </div>
      </section>

      {/* Limited Common Element (Window / Exterior) Responsibility & Lawsuit ROI Calculator */}
      <section className="mt-8 rounded-2xl border border-emerald-200 bg-white p-6 shadow-sm space-y-5">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-emerald-800 border border-emerald-200">
            Limited Common Element · Lawsuit ROI Audit
          </div>
          <h2 className="text-xl font-bold text-[#0c2921]">
            Window / Exterior Repair Responsibility &amp; Litigation ROI Estimator
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            Compare repair cost against estimated attorney fees and state small-claims caps before suing your HOA (includes the Washington State RCW 64.90 $30,000 window replacement scenario).
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <label className="space-y-1">
            <span className="text-xs font-semibold text-slate-700">Repair / Window Quote ($)</span>
            <input
              type="number"
              min={0}
              value={lceRepairQuote}
              onChange={(e) => setLceRepairQuote(Math.max(0, Number(e.target.value) || 0))}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </label>
          <label className="space-y-1">
            <span className="text-xs font-semibold text-slate-700">State Small Claims Cap ($)</span>
            <input
              type="number"
              min={0}
              value={lceSmallClaimsCap}
              onChange={(e) => setLceSmallClaimsCap(Math.max(0, Number(e.target.value) || 0))}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </label>
          <label className="space-y-1">
            <span className="text-xs font-semibold text-slate-700">Est. Litigation Legal Fee ($)</span>
            <input
              type="number"
              min={0}
              value={lceEstLegalFee}
              onChange={(e) => setLceEstLegalFee(Math.max(0, Number(e.target.value) || 0))}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </label>
          <label className="space-y-1">
            <span className="text-xs font-semibold text-slate-700">CC&amp;R Maintenance Clause</span>
            <select
              value={lceClauseType}
              onChange={(e) => setLceClauseType(e.target.value as 'hoa_maintains' | 'ambiguous' | 'owner_maintains')}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white"
            >
              <option value="hoa_maintains">HOA Maintains Exterior/Windows</option>
              <option value="ambiguous">Ambiguous / Silent (RCW 64.90 Default)</option>
              <option value="owner_maintains">Unit Owner Maintains</option>
            </select>
          </label>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 rounded-xl bg-slate-50 border border-slate-200 p-4 text-sm">
          <div>
            <div className="text-xs text-slate-500">Exceeds Small Claims?</div>
            <div className="font-bold text-[#0c2921] mt-0.5">
              {lceRepairQuote > lceSmallClaimsCap ? `Yes (+$${(lceRepairQuote - lceSmallClaimsCap).toLocaleString()} over cap)` : 'No (Small Claims Eligible)'}
            </div>
          </div>
          <div>
            <div className="text-xs text-slate-500">Net Litigation Recovery (If Won, No Fee-Shift)</div>
            <div className={`font-bold mt-0.5 ${lceRepairQuote - lceEstLegalFee > 0 ? 'text-emerald-700' : 'text-rose-700'}`}>
              ${(lceRepairQuote - lceEstLegalFee).toLocaleString()}
            </div>
          </div>
          <div>
            <div className="text-xs text-slate-500">Recommended Dispute Path</div>
            <div className="font-bold text-[#0c2921] mt-0.5">
              {lceClauseType === 'owner_maintains'
                ? 'Audit Special Assessment / Negotiate Split'
                : lceRepairQuote - lceEstLegalFee < 15000
                ? 'Mediation / Arbitration First (Avoid High Fee Risk)'
                : 'Formal Demand + Fee-Shifting Statute Review'}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
