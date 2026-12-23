'use client';

import { useMemo, useState } from 'react';

interface Preset {
  id: string;
  label: string;
  subtitle: string;
  homeValue: number;
  downPaymentPct: number;
  conformingRate: number;
  portfolioRate: number;
  loanTermYears: number;
  specialAssessment: number;
  reserveAllocPct: number;
  hoaMonthlyDues: number;
  unitCount: number;
  flags: Record<string, boolean>;
}

const RISK_ITEMS = [
  {
    id: 'reserves',
    label: 'Annual reserve allocation below 10% of operating budget',
    detail: 'Fannie Mae, Freddie Mac, and FHA generally require at least 10% annual reserve funding (unless a recent reserve study justifies a lower rate).'
  },
  {
    id: 'criticalRepairs',
    label: 'Unaddressed critical structural or deferred maintenance repairs',
    detail: 'Projects with unresolved life-safety, structural, balcony, roof, or building-code citations are ineligible for conventional sale.'
  },
  {
    id: 'delinquency',
    label: 'Over 15% of units are 60+ days delinquent on HOA dues',
    detail: 'Exceeding the 15% delinquency threshold triggers automatic warrantability rejection across standard agency guidelines.'
  },
  {
    id: 'litigation',
    label: 'Active structural, defect, or safety litigation involving the HOA',
    detail: 'Lawsuits alleging structural defects or seeking damages beyond insurance limits typically freeze conventional financing.'
  },
  {
    id: 'investor',
    label: 'Single entity owns >20% of units (or >2 units in small buildings)',
    detail: 'High ownership concentration creates default risk and fails Fannie Mae / Freddie Mac diversification caps.'
  },
  {
    id: 'commercial',
    label: 'Commercial/non-residential space exceeds 35% of total area',
    detail: 'Mixed-use buildings above 35% commercial floor area require non-QM or portfolio financing.'
  }
];

const PRESETS: Preset[] = [
  {
    id: 'underfunded',
    label: 'Underfunded Reserves (<10%)',
    subtitle: 'National baseline',
    homeValue: 425000,
    downPaymentPct: 20,
    conformingRate: 6.5,
    portfolioRate: 7.95,
    loanTermYears: 30,
    specialAssessment: 18500,
    reserveAllocPct: 4.5,
    hoaMonthlyDues: 500,
    unitCount: 48,
    flags: {
      reserves: true,
      criticalRepairs: false,
      delinquency: false,
      litigation: false,
      investor: false,
      commercial: false
    }
  },
  {
    id: 'florida-sirs',
    label: 'Florida SIRS Milestone',
    subtitle: 'Typical coastal case',
    homeValue: 485000,
    downPaymentPct: 25,
    conformingRate: 6.6,
    portfolioRate: 8.45,
    loanTermYears: 30,
    specialAssessment: 42000,
    reserveAllocPct: 2.0,
    hoaMonthlyDues: 780,
    unitCount: 80,
    flags: {
      reserves: true,
      criticalRepairs: true,
      delinquency: false,
      litigation: false,
      investor: false,
      commercial: false
    }
  },
  {
    id: 'litigation',
    label: 'Litigation + Delinquency',
    subtitle: 'High-severity freeze',
    homeValue: 360000,
    downPaymentPct: 20,
    conformingRate: 6.5,
    portfolioRate: 9.1,
    loanTermYears: 30,
    specialAssessment: 26000,
    reserveAllocPct: 3.0,
    hoaMonthlyDues: 620,
    unitCount: 36,
    flags: {
      reserves: true,
      criticalRepairs: false,
      delinquency: true,
      litigation: true,
      investor: false,
      commercial: false
    }
  }
];

function monthlyPI(principal: number, annualRatePct: number, years: number): number {
  if (principal <= 0 || years <= 0) return 0;
  const n = years * 12;
  const r = annualRatePct / 100 / 12;
  if (r <= 0) return principal / n;
  return (principal * (r * Math.pow(1 + r, n))) / (Math.pow(1 + r, n) - 1);
}

function fmtUsd(value: number, decimals = 0): string {
  const safe = Number.isFinite(value) ? value : 0;
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  }).format(safe);
}

export default function NonWarrantableCondoClient() {
  const initial = PRESETS[0];
  const [activePreset, setActivePreset] = useState(initial.id);
  const [homeValue, setHomeValue] = useState(initial.homeValue);
  const [downPaymentPct, setDownPaymentPct] = useState(initial.downPaymentPct);
  const [conformingRate, setConformingRate] = useState(initial.conformingRate);
  const [portfolioRate, setPortfolioRate] = useState(initial.portfolioRate);
  const [loanTermYears, setLoanTermYears] = useState(initial.loanTermYears);
  const [specialAssessment, setSpecialAssessment] = useState(initial.specialAssessment);
  const [reserveAllocPct, setReserveAllocPct] = useState(initial.reserveAllocPct);
  const [hoaMonthlyDues, setHoaMonthlyDues] = useState(initial.hoaMonthlyDues);
  const [flags, setFlags] = useState<Record<string, boolean>>(initial.flags);
  const [copied, setCopied] = useState(false);

  const applyPreset = (preset: Preset) => {
    setActivePreset(preset.id);
    setHomeValue(preset.homeValue);
    setDownPaymentPct(preset.downPaymentPct);
    setConformingRate(preset.conformingRate);
    setPortfolioRate(preset.portfolioRate);
    setLoanTermYears(preset.loanTermYears);
    setSpecialAssessment(preset.specialAssessment);
    setReserveAllocPct(preset.reserveAllocPct);
    setHoaMonthlyDues(preset.hoaMonthlyDues);
    setFlags(preset.flags);
  };

  const toggleFlag = (id: string) => {
    setFlags((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const results = useMemo(() => {
    const safeHome = Math.max(0, homeValue || 0);
    const safeDownPct = Math.min(95, Math.max(0, downPaymentPct || 0));
    const downPayment = (safeHome * safeDownPct) / 100;
    const loanAmount = Math.max(0, safeHome - downPayment);
    const term = Math.max(5, Math.min(40, loanTermYears || 30));

    const confMonthly = monthlyPI(loanAmount, Math.max(0, conformingRate || 0), term);
    const portMonthly = monthlyPI(loanAmount, Math.max(0, portfolioRate || 0), term);
    const monthlyDiff = portMonthly - confMonthly;
    const annualDiff = monthlyDiff * 12;
    const lifetimeDiff = monthlyDiff * term * 12;

    const reserveGapPct = Math.max(0, 10 - (reserveAllocPct || 0));
    const monthlyReserveGapPerUnit = (Math.max(0, hoaMonthlyDues || 0) * reserveGapPct) / 100;
    const annualReserveGapPerUnit = monthlyReserveGapPerUnit * 12;

    const assess = Math.max(0, specialAssessment || 0);
    const assess60Mo = assess / 60;

    const activeFlagCount = Object.values(flags).filter(Boolean).length;
    const severePenalty = (flags.litigation ? 0.04 : 0) + (flags.criticalRepairs ? 0.04 : 0) + (flags.delinquency ? 0.03 : 0);
    const baseLowPct = Math.min(0.22, 0.08 + activeFlagCount * 0.015 + severePenalty * 0.5);
    const baseHighPct = Math.min(0.32, baseLowPct + 0.08 + severePenalty * 0.4);

    const resaleDiscountLow = safeHome * baseLowPct;
    const resaleDiscountHigh = safeHome * baseHighPct;
    const cashBuyerLow = safeHome - resaleDiscountHigh;
    const cashBuyerHigh = safeHome - resaleDiscountLow;

    const riskLabel =
      activeFlagCount >= 3 || flags.litigation || flags.criticalRepairs
        ? 'High Risk — Likely Non-Warrantable'
        : activeFlagCount >= 1 || reserveAllocPct < 10
        ? 'Elevated Risk — Underwriting Review Needed'
        : 'Low Risk — Appears Warrantable';

    return {
      downPayment,
      loanAmount,
      confMonthly,
      portMonthly,
      monthlyDiff,
      annualDiff,
      lifetimeDiff,
      reserveGapPct,
      monthlyReserveGapPerUnit,
      annualReserveGapPerUnit,
      assess,
      assess60Mo,
      activeFlagCount,
      baseLowPct,
      baseHighPct,
      resaleDiscountLow,
      resaleDiscountHigh,
      cashBuyerLow,
      cashBuyerHigh,
      riskLabel
    };
  }, [
    homeValue,
    downPaymentPct,
    conformingRate,
    portfolioRate,
    loanTermYears,
    specialAssessment,
    reserveAllocPct,
    hoaMonthlyDues,
    flags
  ]);

  const handleCopySummary = async () => {
    const summary = [
      'Non-Warrantable Condo Exposure Summary (HOAFig)',
      `Property Value: ${fmtUsd(homeValue)} | Down Payment: ${downPaymentPct}% (${fmtUsd(results.downPayment)})`,
      `Loan Amount: ${fmtUsd(results.loanAmount)} (${loanTermYears}-yr term)`,
      `Conforming P&I (${conformingRate.toFixed(2)}%): ${fmtUsd(results.confMonthly, 2)}/mo`,
      `Portfolio/Non-QM P&I (${portfolioRate.toFixed(2)}%): ${fmtUsd(results.portMonthly, 2)}/mo`,
      `Monthly Rate Penalty: ${fmtUsd(results.monthlyDiff, 2)}/mo (${fmtUsd(results.annualDiff, 0)}/yr)`,
      `Reserve Allocation: ${reserveAllocPct.toFixed(1)}% vs 10% benchmark (Gap: ${fmtUsd(results.monthlyReserveGapPerUnit, 2)}/mo)`,
      `Per-Unit Special Assessment: ${fmtUsd(results.assess)} (${fmtUsd(results.assess60Mo, 2)}/mo over 60 mos)`,
      `Est. Cash-Buyer Discount Range: ${(results.baseLowPct * 100).toFixed(0)}%–${(results.baseHighPct * 100).toFixed(0)}% (${fmtUsd(results.resaleDiscountLow)}–${fmtUsd(results.resaleDiscountHigh)})`,
      `Status: ${results.riskLabel} (${results.activeFlagCount} risk flags selected)`,
      'Source: https://hoafig.com/calculators/non-warrantable-condo-calculator/ (Estimates only — not legal or underwriting advice)'
    ].join('\n');

    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className="space-y-6">
      {/* Preset Bar */}
      <div className="flex flex-wrap gap-2.5">
        {PRESETS.map((preset) => {
          const isActive = activePreset === preset.id;
          return (
            <button
              key={preset.id}
              type="button"
              onClick={() => applyPreset(preset)}
              className={`rounded-xl px-4 py-2.5 text-left transition border cursor-pointer ${
                isActive
                  ? 'bg-[#0f2747] text-white border-[#0f2747] shadow-sm'
                  : 'bg-white text-slate-800 border-slate-200 hover:border-[#0f2747]/50'
              }`}
            >
              <div className="text-xs sm:text-sm font-extrabold leading-tight">{preset.label}</div>
              <div className={`text-[11px] mt-0.5 ${isActive ? 'text-emerald-200' : 'text-slate-500'}`}>
                {preset.subtitle}
              </div>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Inputs */}
        <div className="lg:col-span-5 brief-card p-5 sm:p-6 space-y-5">
          <div>
            <h2 className="text-lg font-extrabold text-[#0f2747]">Condo &amp; Loan Inputs</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Runs locally in your browser. Adjust any figure to compare conforming vs. portfolio costs.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="space-y-1">
              <span className="text-xs font-bold text-slate-700">Unit Valuation ($)</span>
              <input
                type="number"
                min={50000}
                step={5000}
                value={homeValue}
                onChange={(e) => setHomeValue(Number(e.target.value))}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-900 focus:border-[#0f2747] focus:outline-none"
              />
            </label>
            <label className="space-y-1">
              <span className="text-xs font-bold text-slate-700">Down Payment (%)</span>
              <input
                type="number"
                min={0}
                max={95}
                step={1}
                value={downPaymentPct}
                onChange={(e) => setDownPaymentPct(Number(e.target.value))}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-900 focus:border-[#0f2747] focus:outline-none"
              />
            </label>
            <label className="space-y-1">
              <span className="text-xs font-bold text-slate-700">Conforming Rate (%)</span>
              <input
                type="number"
                min={0}
                max={15}
                step={0.05}
                value={conformingRate}
                onChange={(e) => setConformingRate(Number(e.target.value))}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-900 focus:border-[#0f2747] focus:outline-none"
              />
            </label>
            <label className="space-y-1">
              <span className="text-xs font-bold text-slate-700">Portfolio / Non-QM Rate (%)</span>
              <input
                type="number"
                min={0}
                max={20}
                step={0.05}
                value={portfolioRate}
                onChange={(e) => setPortfolioRate(Number(e.target.value))}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-900 focus:border-[#0f2747] focus:outline-none"
              />
            </label>
            <label className="space-y-1">
              <span className="text-xs font-bold text-slate-700">Loan Term (Years)</span>
              <select
                value={loanTermYears}
                onChange={(e) => setLoanTermYears(Number(e.target.value))}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-900 bg-white focus:border-[#0f2747] focus:outline-none"
              >
                <option value={15}>15 Years</option>
                <option value={20}>20 Years</option>
                <option value={30}>30 Years</option>
              </select>
            </label>
            <label className="space-y-1">
              <span className="text-xs font-bold text-slate-700">Monthly HOA Dues ($)</span>
              <input
                type="number"
                min={0}
                step={25}
                value={hoaMonthlyDues}
                onChange={(e) => setHoaMonthlyDues(Number(e.target.value))}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-900 focus:border-[#0f2747] focus:outline-none"
              />
            </label>
            <label className="space-y-1">
              <span className="text-xs font-bold text-slate-700">Per-Unit Special Assessment ($)</span>
              <input
                type="number"
                min={0}
                step={500}
                value={specialAssessment}
                onChange={(e) => setSpecialAssessment(Number(e.target.value))}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-900 focus:border-[#0f2747] focus:outline-none"
              />
            </label>
            <label className="space-y-1">
              <span className="text-xs font-bold text-slate-700">HOA Reserve Allocation (%)</span>
              <input
                type="number"
                min={0}
                max={40}
                step={0.5}
                value={reserveAllocPct}
                onChange={(e) => setReserveAllocPct(Number(e.target.value))}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-900 focus:border-[#0f2747] focus:outline-none"
              />
            </label>
          </div>

          <div className="pt-2 border-t border-slate-200 space-y-2.5">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-600">
              Warrantability Risk Checklist
            </h3>
            {RISK_ITEMS.map((item) => (
              <label key={item.id} className="flex items-start gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={Boolean(flags[item.id])}
                  onChange={() => toggleFlag(item.id)}
                  className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#0f2747] focus:ring-[#0f2747]"
                />
                <span className="text-xs text-slate-700 leading-snug">
                  <strong className="text-slate-900">{item.label}</strong>
                  <span className="block text-slate-500 mt-0.5">{item.detail}</span>
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Outputs */}
        <div className="lg:col-span-7 space-y-5">
          <div className="rounded-2xl border border-[#0f2747]/15 bg-[#0c2921] text-white p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-block px-3 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider bg-[#c8a24a]/20 text-[#e2c275] border border-[#c8a24a]/40">
                {results.riskLabel}
              </span>
              <button
                type="button"
                onClick={handleCopySummary}
                className="rounded-lg bg-white/10 hover:bg-white/20 px-3 py-1.5 text-xs font-bold text-white transition cursor-pointer"
              >
                {copied ? 'Copied Summary' : 'Copy Summary'}
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
              <div className="rounded-xl bg-white/10 p-3.5">
                <div className="text-[11px] font-semibold text-emerald-200">Monthly Loan Penalty</div>
                <div className="text-2xl font-extrabold mt-1">
                  {results.monthlyDiff >= 0 ? '+' : ''}
                  {fmtUsd(results.monthlyDiff, 0)}
                  <span className="text-xs font-semibold text-emerald-200">/mo</span>
                </div>
                <div className="text-[11px] text-slate-300 mt-0.5">
                  {fmtUsd(results.annualDiff, 0)}/yr higher P&amp;I
                </div>
              </div>
              <div className="rounded-xl bg-white/10 p-3.5">
                <div className="text-[11px] font-semibold text-emerald-200">Est. Cash-Buyer Discount</div>
                <div className="text-2xl font-extrabold mt-1">
                  {(results.baseLowPct * 100).toFixed(0)}%–{(results.baseHighPct * 100).toFixed(0)}%
                </div>
                <div className="text-[11px] text-slate-300 mt-0.5">
                  {fmtUsd(results.resaleDiscountLow)}–{fmtUsd(results.resaleDiscountHigh)} off value
                </div>
              </div>
              <div className="rounded-xl bg-white/10 p-3.5">
                <div className="text-[11px] font-semibold text-emerald-200">Special Assessment Share</div>
                <div className="text-2xl font-extrabold mt-1">{fmtUsd(results.assess)}</div>
                <div className="text-[11px] text-slate-300 mt-0.5">
                  {fmtUsd(results.assess60Mo, 0)}/mo over 60 mos
                </div>
              </div>
            </div>
          </div>

          <div className="brief-card p-5 sm:p-6 space-y-4">
            <h3 className="text-base font-extrabold text-[#0f2747]">
              Side-by-Side Monthly Cost &amp; Financing Breakdown
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-xs uppercase tracking-wider text-slate-500">
                    <th className="py-2 pr-4 font-bold">Metric</th>
                    <th className="py-2 px-3 font-bold">Conforming</th>
                    <th className="py-2 pl-3 font-bold">Portfolio / Non-QM</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  <tr>
                    <td className="py-2.5 pr-4 font-semibold">Loan Principal ({100 - downPaymentPct}% LTV)</td>
                    <td className="py-2.5 px-3">{fmtUsd(results.loanAmount)}</td>
                    <td className="py-2.5 pl-3">{fmtUsd(results.loanAmount)}</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-4 font-semibold">Interest Rate</td>
                    <td className="py-2.5 px-3">{conformingRate.toFixed(2)}%</td>
                    <td className="py-2.5 pl-3 font-bold text-amber-700">{portfolioRate.toFixed(2)}%</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-4 font-semibold">Monthly P&amp;I Payment</td>
                    <td className="py-2.5 px-3 font-bold text-[#059669]">{fmtUsd(results.confMonthly, 2)}</td>
                    <td className="py-2.5 pl-3 font-bold text-amber-700">{fmtUsd(results.portMonthly, 2)}</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-4 font-semibold">Total {loanTermYears}-Yr Interest Cost Diff.</td>
                    <td className="py-2.5 px-3">Baseline</td>
                    <td className="py-2.5 pl-3 font-bold text-red-700">
                      {results.lifetimeDiff >= 0 ? '+' : ''}
                      {fmtUsd(results.lifetimeDiff, 0)}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-4 font-semibold">Reserve Gap to 10% Standard</td>
                    <td className="py-2.5 px-3">10.0% target</td>
                    <td className="py-2.5 pl-3">
                      {results.reserveGapPct > 0 ? (
                        <span className="font-semibold text-amber-700">
                          -{results.reserveGapPct.toFixed(1)}% ({fmtUsd(results.monthlyReserveGapPerUnit, 2)}/mo shortfall)
                        </span>
                      ) : (
                        <span className="font-semibold text-[#059669]">Meets 10% benchmark</span>
                      )}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 text-xs text-slate-600 leading-relaxed">
              <strong className="text-[#0f2747]">Estimated All-Cash Resale Range:</strong>{' '}
              {fmtUsd(results.cashBuyerLow)} to {fmtUsd(results.cashBuyerHigh)} (based on {results.activeFlagCount}{' '}
              active warrantability flags). When conventional buyers cannot close, sellers often must rely on cash
              buyers or portfolio borrowers who price in higher financing rates and special assessment risk.
            </div>
          </div>

          <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 text-xs text-amber-950 leading-relaxed">
            <strong>Important Boundary:</strong> This calculator provides educational financial modeling based on
            published FHFA, Fannie Mae, Freddie Mac, and HUD/FHA condo guidelines. It does not constitute legal
            advice, a formal appraisal, or a mortgage underwriting commitment. Always verify project eligibility with a
            licensed lender and HOA governing documents.
          </div>
        </div>
      </div>
    </section>
  );
}
