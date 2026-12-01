'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function InlineHoaMiniCalc({
  relatedHref,
  relatedLabel,
}: {
  relatedHref: string;
  relatedLabel: string;
}) {
  const [fine, setFine] = useState(500);
  const [days, setDays] = useState(14);

  const cureWindow = Math.max(0, 30 - days);
  const lateFeeRisk = Math.round(fine * (days > 21 ? 0.25 : 0.1));
  const totalExposure = fine + lateFeeRisk;

  return (
    <div className="my-6 rounded-2xl border border-slate-300 border-l-4 border-l-[#0f2747] bg-slate-50 p-5 sm:p-6 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <span className="text-[11px] font-bold uppercase tracking-wider text-[#0f2747]">
          Quick Interactive Check · Estimate Your HOA Fine Exposure
        </span>
        <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
          Instant · No Signup
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        <div>
          <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
            <label htmlFor="hoa-mini-fine">Demanded Fine / Assessment</label>
            <span className="font-mono text-[#0f2747]">${fine.toLocaleString()}</span>
          </div>
          <input
            id="hoa-mini-fine"
            type="range"
            min={100}
            max={5000}
            step={50}
            value={fine}
            onChange={(e) => setFine(Number(e.target.value))}
            className="w-full accent-[#0f2747] cursor-pointer"
          />
        </div>
        <div>
          <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
            <label htmlFor="hoa-mini-days">Days Since Notice Sent</label>
            <span className="font-mono text-[#0f2747]">{days} days</span>
          </div>
          <input
            id="hoa-mini-days"
            type="range"
            min={1}
            max={45}
            step={1}
            value={days}
            onChange={(e) => setDays(Number(e.target.value))}
            className="w-full accent-[#0f2747] cursor-pointer"
          />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 rounded-xl bg-white border border-slate-200 p-3 text-center mb-4">
        <div>
          <div className="text-[11px] text-slate-500">Est. Total Exposure</div>
          <div className="text-base font-extrabold text-[#0f2747]">${totalExposure.toLocaleString()}</div>
        </div>
        <div>
          <div className="text-[11px] text-slate-500">Typical 30-Day Cure</div>
          <div className="text-base font-extrabold text-emerald-700">{cureWindow} days left</div>
        </div>
        <div>
          <div className="text-[11px] text-slate-500">Penalty Buffer</div>
          <div className="text-base font-extrabold text-amber-700">${lateFeeRisk.toLocaleString()}</div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
        <Link
          href={relatedHref}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#0f2747] hover:bg-[#1a3b68] px-4 py-2 font-bold text-white no-underline transition"
        >
          {relatedLabel} &rarr;
        </Link>
        <a href="#defense-kit" className="font-semibold text-[#0f2747] underline hover:text-emerald-700">
          Get editable dispute brief below &darr;
        </a>
      </div>
    </div>
  );
}
