'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';

interface ComponentItem {
  id: string;
  name: string;
  replacementCost: number;
  usefulLife: number;
  remainingLife: number;
}

const DEFAULT_COMPONENTS: ComponentItem[] = [
  { id: 'roof', name: 'Roof & Flashing System', replacementCost: 240000, usefulLife: 25, remainingLife: 4 },
  { id: 'siding', name: 'Exterior Siding & Envelope', replacementCost: 180000, usefulLife: 30, remainingLife: 10 },
  { id: 'elevator', name: 'Elevator / Mechanicals', replacementCost: 150000, usefulLife: 20, remainingLife: 2 },
  { id: 'paving', name: 'Asphalt Paving & Drainage', replacementCost: 85000, usefulLife: 15, remainingLife: 6 },
];

export default function ReserveStudyClient() {
  const [activeTab, setActiveTab] = useState<'study' | 'escrow'>('study');
  const [balance, setBalance] = useState(145000);
  const [units, setUnits] = useState(40);
  const [annualContribution, setAnnualContribution] = useState(36000);
  const [items, setItems] = useState<ComponentItem[]>(DEFAULT_COMPONENTS);
  // Escrow buyer reserve deficit check inputs
  const [escrowFundedPct, setEscrowFundedPct] = useState(28);
  const [escrowUnits, setEscrowUnits] = useState(48);
  const [escrowRoofCost, setEscrowRoofCost] = useState(650000);
  const [escrowYearsLeft, setEscrowYearsLeft] = useState(4);
  const [escrowAnnualBudget, setEscrowAnnualBudget] = useState(360000);

  const updateItem = (id: string, field: keyof ComponentItem, value: number | string) => {
    setItems((prev) =>
      prev.map((it) => (it.id === id ? { ...it, [field]: typeof it[field] === 'number' ? Math.max(0, Number(value) || 0) : value } : it))
    );
  };

  const applyPreset = (preset: 'nj' | 'fl' | 'healthy') => {
    if (preset === 'nj') {
      setBalance(145000);
      setUnits(40);
      setAnnualContribution(36000);
      setItems(DEFAULT_COMPONENTS);
    } else if (preset === 'fl') {
      setBalance(90000);
      setUnits(32);
      setAnnualContribution(48000);
      setItems([
        { id: 'roof', name: 'Roof & Waterproofing (SIRS)', replacementCost: 310000, usefulLife: 25, remainingLife: 2 },
        { id: 'siding', name: 'Structural / Concrete Restoration', replacementCost: 280000, usefulLife: 35, remainingLife: 3 },
        { id: 'elevator', name: 'Plumbing & Electrical Panels', replacementCost: 160000, usefulLife: 30, remainingLife: 9 },
        { id: 'paving', name: 'Fireproofing & Life-Safety', replacementCost: 75000, usefulLife: 20, remainingLife: 5 },
      ]);
    } else {
      setBalance(420000);
      setUnits(40);
      setAnnualContribution(72000);
      setItems([
        { id: 'roof', name: 'Roof & Flashing System', replacementCost: 240000, usefulLife: 25, remainingLife: 12 },
        { id: 'siding', name: 'Exterior Siding & Envelope', replacementCost: 180000, usefulLife: 30, remainingLife: 15 },
        { id: 'elevator', name: 'Elevator / Mechanicals', replacementCost: 150000, usefulLife: 20, remainingLife: 10 },
        { id: 'paving', name: 'Asphalt Paving & Drainage', replacementCost: 85000, usefulLife: 15, remainingLife: 7 },
      ]);
    }
  };

  const calc = useMemo(() => {
    const rows = items.map((it) => {
      const life = Math.max(1, it.usefulLife);
      const rem = Math.min(life, Math.max(0, it.remainingLife));
      const effectiveAge = life - rem;
      const fullyFundedBalance = it.replacementCost * (effectiveAge / life);
      const dueIn3Years = rem <= 3 ? it.replacementCost : 0;
      return { ...it, effectiveAge, fullyFundedBalance, dueIn3Years };
    });
    const totalFFB = rows.reduce((s, r) => s + r.fullyFundedBalance, 0);
    const percentFunded = totalFFB > 0 ? (balance / totalFFB) * 100 : 100;
    const due3Yr = rows.reduce((s, r) => s + r.dueIn3Years, 0);
    const projectedBalance3Yr = balance + annualContribution * 3;
    const shortfall3Yr = Math.max(0, due3Yr - projectedBalance3Yr);
    const perUnitShortfall = units > 0 ? shortfall3Yr / units : 0;

    let riskLabel = 'Strong (70%–100%+)';
    let riskBadge = 'bg-emerald-100 text-emerald-800 border-emerald-200';
    let riskNote = 'Low near-term special assessment risk under CAI National Reserve Study Standards.';
    if (percentFunded < 30) {
      riskLabel = 'Weak / Critical (<30%)';
      riskBadge = 'bg-red-100 text-red-800 border-red-200';
      riskNote = 'High risk of lump-sum special assessments, delayed maintenance, and FHA/Fannie Mae condo warrantability issues.';
    } else if (percentFunded < 70) {
      riskLabel = 'Fair (30%–69%)';
      riskBadge = 'bg-amber-100 text-amber-800 border-amber-200';
      riskNote = 'Moderate risk. Associations in this band typically need phased reserve contribution increases to avoid sudden assessments.';
    }

    return { rows, totalFFB, percentFunded, due3Yr, projectedBalance3Yr, shortfall3Yr, perUnitShortfall, riskLabel, riskBadge, riskNote };
  }, [balance, units, annualContribution, items]);

  const escrowCalc = useMemo(() => {
    const safeUnits = Math.max(1, escrowUnits);
    const safeYears = Math.max(1, escrowYearsLeft);
    const safePct = Math.min(100, Math.max(0, escrowFundedPct));
    const unfundedRatio = (100 - safePct) / 100;
    const totalDeficit = escrowRoofCost * unfundedRatio;
    const perUnitCatchUp = totalDeficit / safeUnits;
    const annualPerUnitSave = perUnitCatchUp / safeYears;
    const fannieMinAnnualReserve = escrowAnnualBudget * 0.1;
    const nonWarrantableRisk =
      safePct < 30 && safeYears <= 5
        ? 'High (Likely Non-Warrantable / Deferred Maintenance Review)'
        : safePct < 50
        ? 'Moderate (Lender Questionnaire Scrutiny)'
        : 'Low (Meets Typical Reserve Benchmark)';
    const riskColor =
      safePct < 30 && safeYears <= 5
        ? 'bg-red-100 text-red-800 border-red-200'
        : safePct < 50
        ? 'bg-amber-100 text-amber-800 border-amber-200'
        : 'bg-emerald-100 text-emerald-800 border-emerald-200';
    return { totalDeficit, perUnitCatchUp, annualPerUnitSave, fannieMinAnnualReserve, nonWarrantableRisk, riskColor };
  }, [escrowFundedPct, escrowUnits, escrowRoofCost, escrowYearsLeft, escrowAnnualBudget]);

  const fmt = (n: number) => `$${Math.round(n).toLocaleString('en-US')}`;

  return (
    <section className="brief-card p-5 sm:p-8 space-y-6">
      <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-3">
        <button
          type="button"
          onClick={() => setActiveTab('study')}
          className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-extrabold transition cursor-pointer ${
            activeTab === 'study'
              ? 'bg-[#0f2747] text-white'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          Reserve Percent Funded
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('escrow')}
          className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-extrabold transition cursor-pointer ${
            activeTab === 'escrow'
              ? 'bg-[#0f2747] text-white'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          Buyer Escrow Deficit Check
        </button>
      </div>

      {activeTab === 'escrow' ? (
        <div className="space-y-5">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#9a7622]">
              Under-Escrow Due Diligence · Fannie Mae Form 1076
            </div>
            <h2 className="text-lg sm:text-xl font-extrabold text-[#0f2747]">
              Escrow Reserve Deficit &amp; Non-Warrantable Loan Risk Check
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Estimate potential per-unit catch-up exposure and conventional loan warrantability risk before waiving HOA contingencies.
              This tool models financial exposure only and is not investment or legal advice.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <label className="space-y-1">
              <span className="text-xs font-bold text-slate-700">Reserve Funded Ratio (%)</span>
              <input type="number" min={0} max={100} value={escrowFundedPct} onChange={(e) => setEscrowFundedPct(Math.min(100, Math.max(0, Number(e.target.value) || 0)))} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-[#0f2747]" />
            </label>
            <label className="space-y-1">
              <span className="text-xs font-bold text-slate-700">Total Units in Association</span>
              <input type="number" min={1} value={escrowUnits} onChange={(e) => setEscrowUnits(Math.max(1, Number(e.target.value) || 1))} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-[#0f2747]" />
            </label>
            <label className="space-y-1">
              <span className="text-xs font-bold text-slate-700">Roof / Exterior Project Cost ($)</span>
              <input type="number" min={0} value={escrowRoofCost} onChange={(e) => setEscrowRoofCost(Math.max(0, Number(e.target.value) || 0))} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-[#0f2747]" />
            </label>
            <label className="space-y-1">
              <span className="text-xs font-bold text-slate-700">Years Until Major Repair</span>
              <input type="number" min={1} value={escrowYearsLeft} onChange={(e) => setEscrowYearsLeft(Math.max(1, Number(e.target.value) || 1))} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-[#0f2747]" />
            </label>
            <label className="space-y-1">
              <span className="text-xs font-bold text-slate-700">Annual Operating Budget ($)</span>
              <input type="number" min={0} value={escrowAnnualBudget} onChange={(e) => setEscrowAnnualBudget(Math.max(0, Number(e.target.value) || 0))} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-[#0f2747]" />
            </label>
          </div>
          <div className="grid sm:grid-cols-3 gap-4 pt-2">
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-1">
              <div className="text-xs font-bold text-slate-500">Est. Buyer Catch-Up Share</div>
              <div className="text-2xl sm:text-3xl font-extrabold text-[#0f2747]">{fmt(escrowCalc.perUnitCatchUp)}</div>
              <div className="text-xs text-slate-600">Total deficit: {fmt(escrowCalc.totalDeficit)}</div>
            </div>
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-1">
              <div className="text-xs font-bold text-slate-500">Required Reserve Catch-Up / Yr</div>
              <div className="text-2xl font-extrabold text-[#0f2747]">{fmt(escrowCalc.annualPerUnitSave)}/unit</div>
              <div className="text-xs text-slate-600">10% Fannie Mae benchmark: {fmt(escrowCalc.fannieMinAnnualReserve)}/yr HOA-wide</div>
            </div>
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-1">
              <div className="text-xs font-bold text-slate-500">Conventional Loan Risk</div>
              <span className={`inline-block px-2 py-1 rounded text-[11px] font-bold border ${escrowCalc.riskColor}`}>
                {escrowCalc.nonWarrantableRisk}
              </span>
              <div className="text-xs text-slate-600">Verify Fannie Mae Selling Guide B4-2.1-03</div>
            </div>
          </div>
          <p className="text-xs text-slate-600 bg-slate-50 border-l-4 border-[#0f2747] px-4 py-2.5 rounded-r">
            <strong>Escrow Checklist:</strong> Request the latest reserve study, 24 months of board minutes, and the completed condo questionnaire (Form 1076) before removing contingencies. Under Fannie Mae rules, associations must budget at least 10% of annual income to replacement reserves unless a current reserve study supports a lower figure.
          </p>
        </div>
      ) : (
        <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-wider text-[#9a7622]">
            CAI Formula Interactive Model
          </div>
          <h2 className="text-lg sm:text-xl font-extrabold text-[#0f2747]">
            Reserve Percent Funded &amp; 3-Year Shortfall Calculator
          </h2>
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={() => applyPreset('nj')} className="px-3 py-1.5 rounded-lg text-xs font-bold border border-slate-300 hover:bg-slate-50 text-[#0f2747]">
            NJ Condo Baseline
          </button>
          <button type="button" onClick={() => applyPreset('fl')} className="px-3 py-1.5 rounded-lg text-xs font-bold border border-slate-300 hover:bg-slate-50 text-[#0f2747]">
            FL SIRS Underfunded
          </button>
          <button type="button" onClick={() => applyPreset('healthy')} className="px-3 py-1.5 rounded-lg text-xs font-bold border border-emerald-300 bg-emerald-50 hover:bg-emerald-100 text-emerald-900">
            70%+ Healthy Target
          </button>
        </div>
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        <label className="space-y-1">
          <span className="text-xs font-bold text-slate-700">Current Reserve Balance ($)</span>
          <input type="number" value={balance} onChange={(e) => setBalance(Math.max(0, Number(e.target.value) || 0))} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-[#0f2747]" />
        </label>
        <label className="space-y-1">
          <span className="text-xs font-bold text-slate-700">Annual Reserve Contribution ($)</span>
          <input type="number" value={annualContribution} onChange={(e) => setAnnualContribution(Math.max(0, Number(e.target.value) || 0))} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-[#0f2747]" />
        </label>
        <label className="space-y-1">
          <span className="text-xs font-bold text-slate-700">Total Units in Association</span>
          <input type="number" value={units} min={1} onChange={(e) => setUnits(Math.max(1, Number(e.target.value) || 1))} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-[#0f2747]" />
        </label>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs sm:text-sm">
          <thead>
            <tr className="border-b-2 border-[#0f2747]/15 text-[#0f2747] font-extrabold">
              <th className="py-2 pr-3">Major Component</th>
              <th className="py-2 pr-3">Replacement Cost ($)</th>
              <th className="py-2 pr-3">Useful Life (yrs)</th>
              <th className="py-2 pr-3">Remaining Life (yrs)</th>
              <th className="py-2 text-right">Fully Funded Balance</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {calc.rows.map((r) => (
              <tr key={r.id}>
                <td className="py-2.5 pr-3 font-semibold text-[#0f2747]">{r.name}</td>
                <td className="py-2.5 pr-3">
                  <input type="number" value={r.replacementCost} onChange={(e) => updateItem(r.id, 'replacementCost', Number(e.target.value))} className="w-28 rounded border border-slate-300 px-2 py-1 text-xs font-semibold" />
                </td>
                <td className="py-2.5 pr-3">
                  <input type="number" value={r.usefulLife} onChange={(e) => updateItem(r.id, 'usefulLife', Number(e.target.value))} className="w-16 rounded border border-slate-300 px-2 py-1 text-xs font-semibold" />
                </td>
                <td className="py-2.5 pr-3">
                  <input type="number" value={r.remainingLife} onChange={(e) => updateItem(r.id, 'remainingLife', Number(e.target.value))} className="w-16 rounded border border-slate-300 px-2 py-1 text-xs font-semibold" />
                </td>
                <td className="py-2.5 text-right font-mono font-bold text-[#0f2747]">{fmt(r.fullyFundedBalance)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid sm:grid-cols-3 gap-4 pt-2">
        <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-1">
          <div className="text-xs font-bold text-slate-500">Percent Funded (CAI)</div>
          <div className="text-3xl font-extrabold text-[#0f2747]">{calc.percentFunded.toFixed(1)}%</div>
          <span className={`inline-block px-2 py-0.5 rounded text-[11px] font-bold border ${calc.riskBadge}`}>
            {calc.riskLabel}
          </span>
        </div>
        <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-1">
          <div className="text-xs font-bold text-slate-500">Total Fully Funded Balance (FFB)</div>
          <div className="text-2xl font-extrabold text-[#0f2747]">{fmt(calc.totalFFB)}</div>
          <div className="text-xs text-slate-600">Current gap: {fmt(Math.max(0, calc.totalFFB - balance))}</div>
        </div>
        <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-1">
          <div className="text-xs font-bold text-slate-500">3-Year Special Assessment Warning</div>
          <div className={`text-2xl font-extrabold ${calc.shortfall3Yr > 0 ? 'text-red-700' : 'text-emerald-700'}`}>
            {calc.shortfall3Yr > 0 ? fmt(calc.shortfall3Yr) : '$0 Deficit'}
          </div>
          <div className="text-xs text-slate-600">
            {calc.shortfall3Yr > 0 ? `Est. ${fmt(calc.perUnitShortfall)} per unit` : 'Projected reserves cover 3-yr projects'}
          </div>
        </div>
      </div>

      <p className="text-xs text-slate-600 bg-slate-50 border-l-4 border-[#0f2747] px-4 py-2.5 rounded-r">
        <strong>Assessment:</strong> {calc.riskNote} Next step: if your reserve ratio is under 30%, compare your exposure in our{' '}
        <Link href="/calculators/special-assessment-calculator/" className="text-[#0f2747] font-bold underline">
          HOA Special Assessment Calculator
        </Link>{' '}
        or check condo lending risk in the{' '}
        <Link href="/calculators/non-warrantable-condo-calculator/" className="text-[#0f2747] font-bold underline">
          Non-Warrantable Condo Checker
        </Link>.
      </p>
        </>
      )}
    </section>
  );
}
