'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';

type DisputeType =
  | 'Violation Fine'
  | 'Special Assessment'
  | 'AC / Heat Pump / Solar / EV Ban'
  | 'Lien / Legal Fee Threat';

type StateCode = 'CA' | 'FL' | 'TX' | 'MN' | 'GA' | 'Other';
type HearingNotice = 'notice_yes' | 'notice_no';
type DollarSeverity = 'under_100' | '100_500' | 'over_5pct';

const DISPUTE_OPTIONS: { id: DisputeType; tag: string; desc: string }[] = [
  {
    id: 'Violation Fine',
    tag: 'Fine & Due Process',
    desc: 'Single or daily accruing rule-violation fines, parking/trash/aesthetic citations, or retroactive penalties.'
  },
  {
    id: 'Special Assessment',
    tag: 'Budget & Reserve Vote',
    desc: 'Unbudgeted capital assessments, emergency reserve hikes, or structural repair levies.'
  },
  {
    id: 'AC / Heat Pump / Solar / EV Ban',
    tag: 'Statutory Preemption',
    desc: 'Architectural (ARC) denial of heat pumps, high-efficiency AC condensers, rooftop solar, or EV chargers.'
  },
  {
    id: 'Lien / Legal Fee Threat',
    tag: 'Collection & Waterfall',
    desc: 'Pre-lien demand letters, attorney fee markups, or improper payment-waterfall allocation.'
  }
];

const STATE_OPTIONS: { id: StateCode; label: string; highlight: string }[] = [
  { id: 'CA', label: 'California (CA)', highlight: 'Cal. Civ. Code §§ 5605, 5850, 5855' },
  { id: 'FL', label: 'Florida (FL)', highlight: 'Fla. Stat. § 720.305 & FL SB 4-D' },
  { id: 'TX', label: 'Texas (TX)', highlight: 'Tex. Prop. Code §§ 209.006, 209.0063' },
  { id: 'MN', label: 'Minnesota (MN)', highlight: 'MN HF 1268 / SF 1750 ($100 Cap)' },
  { id: 'GA', label: 'Georgia (GA)', highlight: 'Ga. Code §§ 44-3-223, 44-3-232' },
  { id: 'Other', label: 'Other U.S. State', highlight: 'State HOA Due Process & FCC OTARD' }
];

const NOTICE_OPTIONS: { id: HearingNotice; label: string; desc: string }[] = [
  {
    id: 'notice_no',
    label: 'No advance hearing / retroactive fine',
    desc: 'Fine or sanction was posted without a 14–21+ day written hearing invitation or cure window.'
  },
  {
    id: 'notice_yes',
    label: 'Yes, 14–21+ days advance notice',
    desc: 'Written notice was delivered at least 14–21 days before the board hearing or enforcement date.'
  }
];

const SEVERITY_OPTIONS: { id: DollarSeverity; label: string; desc: string }[] = [
  {
    id: 'under_100',
    label: 'Under $100',
    desc: 'Initial citation, minor administrative fee, or single-occurrence fine under $100.'
  },
  {
    id: '100_500',
    label: '$100–$500',
    desc: 'Exceeds the $100 statutory fine cap in states like MN (HF 1268) and CA (Civ. Code § 5850).'
  },
  {
    id: 'over_5pct',
    label: '>5% of HOA annual gross budget',
    desc: 'High-dollar special assessment or cumulative demand exceeding the 5% homeowner-vote threshold.'
  }
];

function getStatutoryCitations(state: StateCode, dispute: DisputeType, severity: DollarSeverity) {
  const citations: string[] = [];

  if (state === 'CA') {
    if (dispute === 'Special Assessment' || severity === 'over_5pct') {
      citations.push('Cal. Civ. Code § 5605 (prohibits special assessments >5% of budgeted gross expenses without a majority member vote)');
    }
    citations.push('Cal. Civ. Code § 5850 & § 5855 ($100 per-violation fine cap & mandatory 10–15 day written hearing notice)');
    if (dispute === 'AC / Heat Pump / Solar / EV Ban') {
      citations.push('Cal. Civ. Code §§ 714, 4745 (Solar Rights Act & EV charging station statutory override)');
    }
    if (dispute === 'Lien / Legal Fee Threat') {
      citations.push('Cal. Civ. Code §§ 5660, 5675 (30-day pre-lien notice & itemized ledger requirement)');
    }
  } else if (state === 'MN') {
    citations.push('MN HF 1268 / SF 1750 (eff. Jan 1, 2027 — $100 fine cap, 21-day advance rule-change notice, $20/5% late-fee cap)');
    citations.push('Minn. Stat. § 515B.3-102 (mandatory notice and opportunity to be heard before fining)');
  } else if (state === 'FL') {
    citations.push('Fla. Stat. § 720.305 (14-day written notice & approval by an independent 3-member fining committee)');
    if (dispute === 'Special Assessment' || severity === 'over_5pct') {
      citations.push('FL SB 4-D / Fla. Stat. § 718.112 (structural integrity reserve study & assessment disclosure mandates)');
    }
    if (dispute === 'AC / Heat Pump / Solar / EV Ban') {
      citations.push('Fla. Stat. § 163.04 (prohibits HOA bans on solar collectors and energy-saving devices)');
    }
  } else if (state === 'TX') {
    citations.push('Tex. Prop. Code § 209.006 (mandatory Certified Mail notice, cure period, and 30-day hearing right)');
    if (dispute === 'Lien / Legal Fee Threat') {
      citations.push('Tex. Prop. Code § 209.0063 & § 209.009 (strict payment waterfall; no foreclosure solely for fines)');
    }
    if (dispute === 'AC / Heat Pump / Solar / EV Ban') {
      citations.push('Tex. Prop. Code § 202.010 (protects solar energy devices from unreasonable ARC bans)');
    }
  } else if (state === 'GA') {
    citations.push('Ga. Code § 44-3-223 & § 44-3-106 (POAA / Condo Act notice and hearing compliance before fining)');
    if (dispute === 'Lien / Legal Fee Threat') {
      citations.push('Ga. Code § 44-3-232 (statutory lien notice and itemized assessment accounting)');
    }
  } else {
    citations.push('State Common-Interest / HOA Due-Process Statutes (written notice, cure window & hearing prerequisite)');
    if (dispute === 'AC / Heat Pump / Solar / EV Ban') {
      citations.push('Federal FCC OTARD (47 C.F.R. § 1.4000) & State Solar/Heat-Pump Access Statutes');
    }
    if (severity === 'over_5pct') {
      citations.push('Governing Declaration (CC&R) Special Assessment Cap & Member Ballot Thresholds');
    }
  }

  return citations;
}

export default function HoaEnforceabilityWizard() {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [dispute, setDispute] = useState<DisputeType>('Violation Fine');
  const [stateCode, setStateCode] = useState<StateCode>('CA');
  const [notice, setNotice] = useState<HearingNotice>('notice_no');
  const [severity, setSeverity] = useState<DollarSeverity>('100_500');
  const [copied, setCopied] = useState(false);

  const verdict = useMemo(() => {
    let score = 25;
    if (notice === 'notice_no') score += 40;
    else score += 10;

    if (dispute === 'AC / Heat Pump / Solar / EV Ban') score += 25;
    else if (dispute === 'Lien / Legal Fee Threat') score += 20;
    else score += 15;

    if (severity === 'over_5pct') score += 20;
    else if (severity === '100_500') score += 12;
    else score += 5;

    // Extra statutory cap boost for MN/CA fines >= $100
    if ((stateCode === 'MN' || stateCode === 'CA') && dispute === 'Violation Fine' && severity !== 'under_100') {
      score += 8;
    }

    const defenseScore = Math.min(98, score);
    const citations = getStatutoryCitations(stateCode, dispute, severity);

    const tierLabel =
      defenseScore >= 75
        ? 'Likely Unenforceable / High Procedural Defect'
        : defenseScore >= 55
          ? 'Strong Statutory Challenge — Demand Cure & Records'
          : 'Moderate Defense — Audit Committee & CC&R Authority';

    const severityLabel = SEVERITY_OPTIONS.find((s) => s.id === severity)?.label || '';
    const noticeLabel = NOTICE_OPTIONS.find((n) => n.id === notice)?.label || '';

    const summaryText = [
      'HOA FINE & SPECIAL ASSESSMENT ENFORCEABILITY VERDICT',
      `Dispute Type: ${dispute}`,
      `Jurisdiction: ${stateCode}`,
      `Written Hearing Notice: ${noticeLabel}`,
      `Dollar Severity: ${severityLabel}`,
      `Statutory Defense Score: ${defenseScore}/100 (${tierLabel})`,
      'Key Citations:',
      ...citations.map((c) => `- ${c}`)
    ].join('\n');

    return { defenseScore, tierLabel, citations, summaryText, severityLabel, noticeLabel };
  }, [dispute, stateCode, notice, severity]);

  const handleCopy = () => {
    navigator.clipboard?.writeText(verdict.summaryText).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const stepLabels = [
    { num: 1, title: 'Dispute Type' },
    { num: 2, title: 'State & Notice' },
    { num: 3, title: 'Dollar Severity' },
    { num: 4, title: 'Enforceability Verdict' }
  ] as const;

  return (
    <section
      id="enforceability-wizard"
      className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden no-print"
    >
      {/* Top Progress Header */}
      <div className="bg-[#0c2921] text-white px-5 py-4 sm:px-7 sm:py-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-widest text-[#e2c275] font-bold">
              4-STEP INTERACTIVE STATUTORY AUDIT
            </div>
            <h2 className="text-lg sm:text-xl font-extrabold tracking-tight">
              HOA Fine &amp; Special Assessment Enforceability Wizard
            </h2>
          </div>
          <span className="text-xs font-mono px-3 py-1 rounded-full bg-white/10 border border-white/15 text-emerald-100">
            Step {step} of 4
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {stepLabels.map((item) => {
            const isCurrent = step === item.num;
            const isDone = step > item.num;
            return (
              <button
                key={item.num}
                type="button"
                onClick={() => setStep(item.num)}
                className={`text-left px-3 py-2 rounded-lg border text-xs transition cursor-pointer ${
                  isCurrent
                    ? 'bg-[#c8a24a] text-[#09221c] border-[#e2c275] font-extrabold'
                    : isDone
                      ? 'bg-emerald-900/60 text-emerald-100 border-emerald-500/40 font-semibold hover:bg-emerald-900'
                      : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
                }`}
              >
                <span className="font-mono mr-1.5">{isDone ? '✓' : `${item.num}.`}</span>
                {item.title}
              </button>
            );
          })}
        </div>
      </div>

      {/* Step Body */}
      <div className="p-5 sm:p-7 space-y-6">
        {step === 1 && (
          <div className="space-y-4">
            <div>
              <h3 className="text-base sm:text-lg font-extrabold text-[#0c2921]">
                Step 1: What type of HOA enforcement or charge are you facing?
              </h3>
              <p className="text-xs sm:text-sm text-slate-600">
                Select the primary dispute category to match state fine caps, voting thresholds, and federal preemption rules.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {DISPUTE_OPTIONS.map((opt) => {
                const selected = dispute === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setDispute(opt.id)}
                    className={`text-left p-4 rounded-xl border-2 transition cursor-pointer space-y-1.5 ${
                      selected
                        ? 'border-[#0c2921] bg-emerald-50/60 shadow-xs'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-extrabold text-sm text-[#0c2921]">{opt.id}</span>
                      <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-[#c8a24a]/20 text-[#0c2921] font-bold">
                        {opt.tag}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">{opt.desc}</p>
                  </button>
                );
              })}
            </div>
            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="px-6 py-2.5 rounded-xl bg-[#0c2921] hover:bg-[#0f332a] text-white font-bold text-sm transition cursor-pointer"
              >
                Continue to State &amp; Notice →
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-5">
            <div>
              <h3 className="text-base sm:text-lg font-extrabold text-[#0c2921]">
                Step 2: Select your State &amp; Written Hearing Notice status
              </h3>
              <p className="text-xs sm:text-sm text-slate-600">
                Statutory fine caps and mandatory 14–21 day advance hearing windows vary sharply by state.
              </p>
            </div>

            <div className="space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-700">
                Property State
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {STATE_OPTIONS.map((st) => {
                  const selected = stateCode === st.id;
                  return (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => setStateCode(st.id)}
                      className={`text-left p-3 rounded-xl border-2 transition cursor-pointer ${
                        selected
                          ? 'border-[#0c2921] bg-emerald-50/60'
                          : 'border-slate-200 bg-white hover:border-slate-300'
                      }`}
                    >
                      <div className="font-extrabold text-sm text-[#0c2921]">{st.label}</div>
                      <div className="text-[11px] text-slate-500 mt-0.5">{st.highlight}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-700">
                Written Hearing Notice Received?
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {NOTICE_OPTIONS.map((opt) => {
                  const selected = notice === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setNotice(opt.id)}
                      className={`text-left p-4 rounded-xl border-2 transition cursor-pointer space-y-1 ${
                        selected
                          ? 'border-[#0c2921] bg-emerald-50/60'
                          : 'border-slate-200 bg-white hover:border-slate-300'
                      }`}
                    >
                      <div className="font-extrabold text-sm text-[#0c2921]">{opt.label}</div>
                      <p className="text-xs text-slate-600 leading-relaxed">{opt.desc}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="px-4 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-sm transition cursor-pointer"
              >
                ← Back
              </button>
              <button
                type="button"
                onClick={() => setStep(3)}
                className="px-6 py-2.5 rounded-xl bg-[#0c2921] hover:bg-[#0f332a] text-white font-bold text-sm transition cursor-pointer"
              >
                Continue to Dollar Severity →
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <div>
              <h3 className="text-base sm:text-lg font-extrabold text-[#0c2921]">
                Step 3: What is the dollar severity of the fine or assessment?
              </h3>
              <p className="text-xs sm:text-sm text-slate-600">
                Amounts over $100 trigger statutory fine-cap defenses in CA &amp; MN; amounts exceeding 5% of gross budget trigger mandatory member votes.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {SEVERITY_OPTIONS.map((opt) => {
                const selected = severity === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSeverity(opt.id)}
                    className={`text-left p-4 rounded-xl border-2 transition cursor-pointer space-y-1.5 ${
                      selected
                        ? 'border-[#0c2921] bg-emerald-50/60'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <div className="font-extrabold text-sm text-[#0c2921]">{opt.label}</div>
                    <p className="text-xs text-slate-600 leading-relaxed">{opt.desc}</p>
                  </button>
                );
              })}
            </div>
            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="px-4 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-sm transition cursor-pointer"
              >
                ← Back
              </button>
              <button
                type="button"
                onClick={() => setStep(4)}
                className="px-6 py-2.5 rounded-xl bg-[#c8a24a] hover:bg-[#e2c275] text-[#09221c] font-extrabold text-sm transition cursor-pointer shadow-sm"
              >
                Generate Enforceability Verdict →
              </button>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-5">
            <div className="rounded-2xl bg-[#09221c] text-white border border-[#c8a24a]/50 p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
                <div className="space-y-1">
                  <div className="text-[11px] font-mono uppercase tracking-widest text-[#e2c275] font-bold">
                    STEP 4 · ENFORCEABILITY VERDICT
                  </div>
                  <h3 className="text-xl sm:text-2xl font-extrabold">{verdict.tierLabel}</h3>
                  <div className="text-xs text-emerald-100/80">
                    {dispute} · {stateCode} · {verdict.severityLabel}
                  </div>
                </div>
                <div className="bg-[#c8a24a]/20 border border-[#c8a24a]/60 rounded-xl px-4 py-2.5 text-center shrink-0">
                  <div className="text-[10px] font-mono uppercase text-[#e2c275]">
                    Statutory Defense Score
                  </div>
                  <div className="text-3xl font-black text-white tabular-nums">
                    {verdict.defenseScore}
                    <span className="text-sm font-semibold text-emerald-200">/100</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="text-xs font-bold uppercase tracking-wider text-[#e2c275]">
                  Applicable Statutory Defenses &amp; Citations
                </div>
                <ul className="space-y-1.5 text-xs sm:text-sm text-emerald-50">
                  {verdict.citations.map((cite) => (
                    <li key={cite} className="flex items-start gap-2">
                      <span className="text-[#e2c275] font-bold mt-0.5">§</span>
                      <span>{cite}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl bg-black/35 border border-white/10 p-3.5 text-xs text-slate-200 leading-relaxed">
                <strong className="text-white">Recommended Next Action:</strong>{' '}
                {notice === 'notice_no'
                  ? 'Serve a Certified Mail Statutory Cure & Hearing Demand asserting procedural voidness for missing advance notice, and request the 24-month violation/committee log.'
                  : 'Demand written verification of fining committee independence, itemized ledger compliance, and statutory cap adherence before any payment.'}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#cure-demand-dossier"
                  className="px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-[#09221c] font-extrabold text-xs sm:text-sm transition shadow-md"
                >
                  Unlock Tailored Cure Demand Kit →
                </a>
                <Link
                  href="/toolkits/"
                  className="px-4 py-3 rounded-xl bg-[#c8a24a] hover:bg-[#e2c275] text-[#09221c] font-extrabold text-xs sm:text-sm transition"
                >
                  Browse All .DOCX Toolkits →
                </Link>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="px-4 py-3 rounded-xl border border-white/20 bg-white/10 hover:bg-white/15 text-white font-bold text-xs cursor-pointer transition"
                >
                  {copied ? '✓ Copied Verdict' : 'Copy Verdict Summary'}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={() => setStep(3)}
                className="px-4 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-xs transition cursor-pointer"
              >
                ← Adjust Severity
              </button>
              <button
                type="button"
                onClick={() => setStep(1)}
                className="text-xs font-semibold text-slate-600 hover:text-[#0c2921] underline cursor-pointer"
              >
                Start New Audit
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
