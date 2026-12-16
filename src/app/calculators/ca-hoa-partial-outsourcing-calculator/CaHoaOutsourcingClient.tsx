'use client';

import React, { useMemo, useState } from 'react';
import {
  calculateCaHoaOutsourcing,
  DAVIS_STIRLING_BASELINE_CHECKLIST,
  DEFAULT_FULL_SERVICE_PER_UNIT
} from '@/lib/caHoaOutsourcing';

function formatUsd(value: number, decimals = 0): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  }).format(value);
}

export default function CaHoaOutsourcingClient() {
  const [totalUnits, setTotalUnits] = useState<number>(8);
  const [avgMonthlyDues, setAvgMonthlyDues] = useState<number>(450);
  const [selfManagedAccountingCost, setSelfManagedAccountingCost] = useState<number>(180);
  const [partialOutsourcingQuote, setPartialOutsourcingQuote] = useState<number>(480);
  const [fullServicePerUnitBenchmark, setFullServicePerUnitBenchmark] = useState<number>(
    DEFAULT_FULL_SERVICE_PER_UNIT
  );
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({});

  const result = useMemo(
    () =>
      calculateCaHoaOutsourcing({
        totalUnits,
        avgMonthlyDues,
        selfManagedAccountingCost,
        partialOutsourcingQuote,
        fullServicePerUnitBenchmark
      }),
    [
      totalUnits,
      avgMonthlyDues,
      selfManagedAccountingCost,
      partialOutsourcingQuote,
      fullServicePerUnitBenchmark
    ]
  );

  const toggleCheck = (id: string) => {
    setCheckedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const completedCount = DAVIS_STIRLING_BASELINE_CHECKLIST.filter((item) => checkedIds[item.id]).length;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Inputs */}
        <section className="lg:col-span-5 brief-card p-4 sm:p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-base sm:text-lg font-extrabold text-[#0f2747]">
              Association Inputs
            </h2>
            <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-600">
              CA Condo / HOA
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <label className="block space-y-1">
              <span className="text-xs font-semibold text-slate-700">Total Units</span>
              <input
                type="number"
                min={1}
                max={500}
                value={totalUnits}
                onChange={(e) => setTotalUnits(Number(e.target.value))}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-[#0f2747] focus:border-[#0f2747] focus:outline-none"
              />
            </label>

            <label className="block space-y-1">
              <span className="text-xs font-semibold text-slate-700">Avg Monthly Dues ($)</span>
              <input
                type="number"
                min={0}
                step={25}
                value={avgMonthlyDues}
                onChange={(e) => setAvgMonthlyDues(Number(e.target.value))}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-[#0f2747] focus:border-[#0f2747] focus:outline-none"
              />
            </label>
          </div>

          <label className="block space-y-1">
            <span className="text-xs font-semibold text-slate-700">
              Self-Managed Accounting / Bookkeeping ($/mo total)
            </span>
            <input
              type="number"
              min={0}
              step={20}
              value={selfManagedAccountingCost}
              onChange={(e) => setSelfManagedAccountingCost(Number(e.target.value))}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-[#0f2747] focus:border-[#0f2747] focus:outline-none"
            />
            <span className="block text-[11px] text-slate-500">
              CPA, bookkeeping software, tax prep, and bank fees.
            </span>
          </label>

          <label className="block space-y-1">
            <span className="text-xs font-semibold text-slate-700">
              Partial Operations Outsourcing Quote ($/mo total)
            </span>
            <input
              type="number"
              min={0}
              step={25}
              value={partialOutsourcingQuote}
              onChange={(e) => setPartialOutsourcingQuote(Number(e.target.value))}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-[#0f2747] focus:border-[#0f2747] focus:outline-none"
            />
            <span className="block text-[11px] text-slate-500">
              Vendor coordination, dues collection, and § 5500 financial packet prep.
            </span>
          </label>

          <label className="block space-y-1">
            <span className="text-xs font-semibold text-slate-700">
              Full-Service Management Benchmark ($/unit/mo)
            </span>
            <input
              type="number"
              min={0}
              step={5}
              value={fullServicePerUnitBenchmark}
              onChange={(e) => setFullServicePerUnitBenchmark(Number(e.target.value))}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-[#0f2747] focus:border-[#0f2747] focus:outline-none"
            />
            <span className="block text-[11px] text-slate-500">
              Typical CA small-HOA full-service minimum: $115–$165/unit/mo.
            </span>
          </label>
        </section>

        {/* Results */}
        <section className="lg:col-span-7 brief-card p-4 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-base sm:text-lg font-extrabold text-[#0f2747]">
              Per-Unit Cost &amp; Annual Savings
            </h2>
            <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
              Pool: {formatUsd(result.totalMonthlyDuesPool)}/mo
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
              <p className="text-[11px] font-bold uppercase tracking-wide text-slate-500">
                Self-Managed
              </p>
              <p className="text-xl font-extrabold text-[#0f2747] mt-0.5">
                {formatUsd(result.selfManagedPerUnitMonthly, 2)}
                <span className="text-xs font-semibold text-slate-500"> /unit/mo</span>
              </p>
              <p className="text-xs text-slate-600 mt-1">
                {formatUsd(result.annualCostSelfManaged)} / yr total
              </p>
            </div>

            <div className="rounded-xl border-2 border-[#0f2747] bg-[#0f2747]/5 p-3">
              <p className="text-[11px] font-bold uppercase tracking-wide text-[#0f2747]">
                Partial Outsourcing
              </p>
              <p className="text-xl font-extrabold text-[#0f2747] mt-0.5">
                {formatUsd(result.partialOutsourcingPerUnitMonthly, 2)}
                <span className="text-xs font-semibold text-slate-500"> /unit/mo</span>
              </p>
              <p className="text-xs text-slate-600 mt-1">
                {formatUsd(result.annualCostPartialOutsourcing)} / yr ({result.partialMgmtFeePctOfDues.toFixed(1)}% of dues)
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
              <p className="text-[11px] font-bold uppercase tracking-wide text-slate-500">
                Full-Service
              </p>
              <p className="text-xl font-extrabold text-[#0f2747] mt-0.5">
                {formatUsd(result.fullServicePerUnitMonthly, 2)}
                <span className="text-xs font-semibold text-slate-500"> /unit/mo</span>
              </p>
              <p className="text-xs text-slate-600 mt-1">
                {formatUsd(result.annualCostFullService)} / yr ({result.fullServiceFeePctOfDues.toFixed(1)}% of dues)
              </p>
            </div>
          </div>

          <div
            className={`rounded-xl p-4 border ${
              result.annualSavingsVsFullService >= 0
                ? 'bg-emerald-50 border-emerald-200'
                : 'bg-amber-50 border-amber-200'
            }`}
          >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-slate-600">
                  Annual Savings (Partial vs. Full-Service)
                </p>
                <p className="text-2xl font-extrabold text-[#0f2747]">
                  {formatUsd(result.annualSavingsVsFullService)} / year
                </p>
              </div>
              <div className="text-xs sm:text-right text-slate-700">
                <p className="font-semibold">
                  {formatUsd(result.monthlySavingsVsFullService)} / month saved
                </p>
                <p>
                  {formatUsd(result.monthlySavingsVsFullService / result.totalUnits, 2)} / unit / month
                </p>
              </div>
            </div>
          </div>

          {/* Davis-Stirling Baseline Checklist */}
          <div className="pt-2 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-extrabold text-[#0f2747]">
                Davis-Stirling Financial Compliance Baseline
              </h3>
              <span className="text-xs font-bold text-slate-600">
                {completedCount}/{DAVIS_STIRLING_BASELINE_CHECKLIST.length} verified
              </span>
            </div>

            <div className="space-y-2">
              {DAVIS_STIRLING_BASELINE_CHECKLIST.map((item) => {
                const checked = Boolean(checkedIds[item.id]);
                return (
                  <label
                    key={item.id}
                    className={`flex items-start gap-2.5 p-2.5 rounded-lg border cursor-pointer transition ${
                      checked
                        ? 'bg-emerald-50/60 border-emerald-200'
                        : 'bg-white border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleCheck(item.id)}
                      className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#0f2747]"
                    />
                    <div className="text-xs space-y-0.5">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="font-extrabold text-[#0f2747]">{item.statute}</span>
                        <span className="font-semibold text-slate-800">{item.title}</span>
                      </div>
                      <p className="text-slate-600 leading-snug">{item.ownerResponsibility}</p>
                      <p className="text-[11px] font-semibold text-slate-500">
                        Cadence: {item.cadence}
                      </p>
                    </div>
                  </label>
                );
              })}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
