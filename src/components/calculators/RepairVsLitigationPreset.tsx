"use client";

import React, { useMemo, useState } from "react";

type ElementType = "limited-common" | "common" | "unit-interior";

const PRESETS = [
  {
    label: "Exterior Window Leak ($30K Condo)",
    repairCost: 30000,
    attorneyFees: 18000,
    monthsToResolve: 14,
    winProbability: 55,
    specialAssessmentShare: 1500,
    elementType: "limited-common" as ElementType,
    stateNote: "WA RCW 64.90 / 64.34 style allocation",
  },
  {
    label: "Balcony Waterproofing ($45K)",
    repairCost: 45000,
    attorneyFees: 25000,
    monthsToResolve: 18,
    winProbability: 70,
    specialAssessmentShare: 2400,
    elementType: "common" as ElementType,
    stateNote: "Structural envelope generally association-maintained",
  },
  {
    label: "Interior Drywall / Plumbing ($12K)",
    repairCost: 12000,
    attorneyFees: 10000,
    monthsToResolve: 9,
    winProbability: 30,
    specialAssessmentShare: 400,
    elementType: "unit-interior" as ElementType,
    stateNote: "Drywall & fixtures inside boundary are typically owner-paid",
  },
];

export default function RepairVsLitigationPreset() {
  const [repairCost, setRepairCost] = useState(30000);
  const [attorneyFees, setAttorneyFees] = useState(18000);
  const [monthsToResolve, setMonthsToResolve] = useState(14);
  const [winProbability, setWinProbability] = useState(55);
  const [specialAssessmentShare, setSpecialAssessmentShare] = useState(1500);
  const [elementType, setElementType] = useState<ElementType>("limited-common");

  const result = useMemo(() => {
    const p = Math.min(100, Math.max(0, winProbability)) / 100;
    const loseProb = 1 - p;
    // Expected cost if suing: upfront legal fees + probability of losing (pay repair + share of HOA defense)
    const expectedLitigationCost = attorneyFees + loseProb * (repairCost + specialAssessmentShare);
    // Break-even win probability where expected litigation cost equals paying out-of-pocket
    const denom = Math.max(1, repairCost + specialAssessmentShare);
    const breakEvenWinPct = Math.min(100, Math.max(0, (attorneyFees / denom) * 100));
    const netSavingsBySuing = repairCost - expectedLitigationCost;
    const verdict =
      netSavingsBySuing > 2500
        ? "Litigate / Arbitrate Has Positive Expected Value"
        : netSavingsBySuing < -2500
        ? "Self-Pay + Negotiate Partial Credit Is Financially Safer"
        : "Near Break-Even — Demand Pre-Suit Mediation First";

    return {
      expectedLitigationCost: Math.round(expectedLitigationCost),
      breakEvenWinPct: Math.round(breakEvenWinPct),
      netSavingsBySuing: Math.round(netSavingsBySuing),
      verdict,
      losesBoth: Math.round(repairCost + attorneyFees + specialAssessmentShare),
    };
  }, [attorneyFees, repairCost, specialAssessmentShare, winProbability]);

  return (
    <section className="brief-card p-6 sm:p-8 space-y-6">
      <div className="space-y-1.5">
        <div className="inline-flex items-center gap-2 rounded-full bg-amber-50 border border-amber-200 px-3 py-1 text-[11px] font-bold text-amber-800 uppercase tracking-wide">
          Scenario Preset · Common vs. Unit Repair
        </div>
        <h2 className="text-xl font-extrabold text-[#0f2747]">
          Repair Out-of-Pocket vs. Sue HOA Break-Even Calculator
        </h2>
        <p className="text-xs sm:text-sm text-slate-600">
          Compare paying for exterior windows, balconies, or roof repairs yourself versus funding attorney fees and risking HOA defense pass-through assessments.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {PRESETS.map((preset) => (
          <button
            key={preset.label}
            type="button"
            onClick={() => {
              setRepairCost(preset.repairCost);
              setAttorneyFees(preset.attorneyFees);
              setMonthsToResolve(preset.monthsToResolve);
              setWinProbability(preset.winProbability);
              setSpecialAssessmentShare(preset.specialAssessmentShare);
              setElementType(preset.elementType);
            }}
            className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs font-semibold text-[#0f2747] transition"
          >
            {preset.label}
          </button>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <label className="space-y-1 text-xs font-semibold text-slate-700">
          <span>Repair Quote ($)</span>
          <input
            type="number"
            min={0}
            value={repairCost}
            onChange={(e) => setRepairCost(Number(e.target.value) || 0)}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-[#0f2747]"
          />
        </label>
        <label className="space-y-1 text-xs font-semibold text-slate-700">
          <span>Estimated Legal / Arbitration Fees ($)</span>
          <input
            type="number"
            min={0}
            value={attorneyFees}
            onChange={(e) => setAttorneyFees(Number(e.target.value) || 0)}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-[#0f2747]"
          />
        </label>
        <label className="space-y-1 text-xs font-semibold text-slate-700">
          <span>Estimated Timeline (Months)</span>
          <input
            type="number"
            min={1}
            max={60}
            value={monthsToResolve}
            onChange={(e) => setMonthsToResolve(Number(e.target.value) || 1)}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-[#0f2747]"
          />
        </label>
        <label className="space-y-1 text-xs font-semibold text-slate-700">
          <span>Win Probability (%)</span>
          <input
            type="number"
            min={0}
            max={100}
            value={winProbability}
            onChange={(e) => setWinProbability(Number(e.target.value) || 0)}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-[#0f2747]"
          />
        </label>
        <label className="space-y-1 text-xs font-semibold text-slate-700">
          <span>Your Share of HOA Defense Fee ($)</span>
          <input
            type="number"
            min={0}
            value={specialAssessmentShare}
            onChange={(e) => setSpecialAssessmentShare(Number(e.target.value) || 0)}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-[#0f2747]"
          />
        </label>
        <label className="space-y-1 text-xs font-semibold text-slate-700">
          <span>CC&amp;R Element Classification</span>
          <select
            value={elementType}
            onChange={(e) => setElementType(e.target.value as ElementType)}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-[#0f2747] bg-white"
          >
            <option value="limited-common">Limited Common Element (e.g., Windows / Balcony)</option>
            <option value="common">General Common Element (e.g., Roof / Siding)</option>
            <option value="unit-interior">Unit Interior / Owner Fixture</option>
          </select>
        </label>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
        <div className="rounded-xl bg-slate-50 border border-slate-200 p-4">
          <div className="text-[11px] font-semibold text-slate-500 uppercase">Expected Litigation Cost</div>
          <div className="text-xl font-extrabold text-[#0f2747] mt-1">
            ${result.expectedLitigationCost.toLocaleString()}
          </div>
          <div className="text-[11px] text-slate-500 mt-0.5">vs. ${repairCost.toLocaleString()} self-pay</div>
        </div>
        <div className="rounded-xl bg-slate-50 border border-slate-200 p-4">
          <div className="text-[11px] font-semibold text-slate-500 uppercase">Break-Even Win Rate</div>
          <div className="text-xl font-extrabold text-[#0f2747] mt-1">{result.breakEvenWinPct}%</div>
          <div className="text-[11px] text-slate-500 mt-0.5">Min odds to justify legal spend</div>
        </div>
        <div className="rounded-xl bg-slate-50 border border-slate-200 p-4">
          <div className="text-[11px] font-semibold text-slate-500 uppercase">Worst-Case Loss Exposure</div>
          <div className="text-xl font-extrabold text-rose-700 mt-1">
            ${result.losesBoth.toLocaleString()}
          </div>
          <div className="text-[11px] text-slate-500 mt-0.5">Repair + fees + defense share</div>
        </div>
        <div className="rounded-xl bg-[#0f2747] text-white p-4">
          <div className="text-[11px] font-semibold text-slate-300 uppercase">Estimated Decision</div>
          <div className="text-sm font-bold mt-1 leading-snug">{result.verdict}</div>
          <div className="text-[11px] text-slate-300 mt-1">
            Est. timeline: {monthsToResolve} mo ({result.netSavingsBySuing >= 0 ? "+" : ""}
            ${result.netSavingsBySuing.toLocaleString()} EV)
          </div>
        </div>
      </div>

      <div className="rounded-lg bg-slate-50 border border-slate-200 p-4 text-xs text-slate-600 space-y-1">
        <div className="font-bold text-[#0f2747]">Pre-Suit Mediation &amp; Documentation Checklist</div>
        <ul className="list-disc pl-5 space-y-1">
          <li>Pull the recorded Declaration/CC&amp;R Maintenance Matrix and any amendments defining exterior windows and doors.</li>
          <li>Request the association&apos;s master insurance policy declarations page and deductible allocation resolution.</li>
          <li>Send a written demand for Internal Dispute Resolution (IDR) or mediation before retaining litigation counsel.</li>
          <li>Confirm whether your state has a prevailing-party attorney-fee statute (e.g., WA RCW 64.90.585 or similar state condo acts).</li>
        </ul>
      </div>
    </section>
  );
}
