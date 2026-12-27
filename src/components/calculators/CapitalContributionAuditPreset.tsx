"use client";

import React, { useMemo, useState } from "react";

const PRESETS = [
  {
    label: "PA Condo Resale ($4,000 Capital Fee)",
    feeAmount: 4000,
    salePrice: 400000,
    authorizedInCcr: false,
    ownerVoteHeld: false,
    chargedToSeller: true,
  },
  {
    label: "Authorized 2-Month Working Capital",
    feeAmount: 900,
    salePrice: 450000,
    authorizedInCcr: true,
    ownerVoteHeld: true,
    chargedToSeller: false,
  },
  {
    label: "High Transfer Fee (1% of Sale Price)",
    feeAmount: 5500,
    salePrice: 550000,
    authorizedInCcr: false,
    ownerVoteHeld: false,
    chargedToSeller: true,
  },
];

export default function CapitalContributionAuditPreset() {
  const [feeAmount, setFeeAmount] = useState(4000);
  const [salePrice, setSalePrice] = useState(400000);
  const [authorizedInCcr, setAuthorizedInCcr] = useState(false);
  const [ownerVoteHeld, setOwnerVoteHeld] = useState(false);
  const [chargedToSeller, setChargedToSeller] = useState(true);

  const audit = useMemo(() => {
    const netProceedsPct = salePrice > 0 ? (feeAmount / salePrice) * 100 : 0;
    let riskScore = 0;
    const flags: string[] = [];

    if (!authorizedInCcr) {
      riskScore += 45;
      flags.push("Not explicitly authorized in recorded CC&Rs / Declaration.");
    }
    if (!ownerVoteHeld) {
      riskScore += 30;
      flags.push("Imposed by board resolution without documented owner vote.");
    }
    if (chargedToSeller) {
      riskScore += 15;
      flags.push("Charged to exiting seller instead of incoming buyer working capital.");
    }
    if (netProceedsPct >= 0.75) {
      riskScore += 10;
      flags.push("Fee equals or exceeds 0.75% of sale price — check state resale fee caps.");
    }

    const level =
      riskScore >= 60 ? "High Ultra Vires Risk" : riskScore >= 30 ? "Moderate Review Needed" : "Likely Enforceable";

    return {
      netProceedsPct: netProceedsPct.toFixed(2),
      riskScore: Math.min(100, riskScore),
      level,
      flags,
    };
  }, [authorizedInCcr, chargedToSeller, feeAmount, ownerVoteHeld, salePrice]);

  return (
    <section className="brief-card p-6 sm:p-8 space-y-6">
      <div className="space-y-1.5">
        <div className="inline-flex items-center gap-2 rounded-full bg-indigo-50 border border-indigo-200 px-3 py-1 text-[11px] font-bold text-indigo-800 uppercase tracking-wide">
          Scenario Preset · Transfer &amp; Capital Contribution Fee
        </div>
        <h2 className="text-xl font-extrabold text-[#0f2747]">
          Capital Contribution &amp; Resale Transfer Fee Audit
        </h2>
        <p className="text-xs sm:text-sm text-slate-600">
          Test whether a board-imposed capital contribution or resale transfer fee charged at closing is authorized under your recorded CC&amp;Rs and state condominium law (e.g., 68 Pa.C.S. § 3302 / FHFA private transfer fee rules).
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {PRESETS.map((p) => (
          <button
            key={p.label}
            type="button"
            onClick={() => {
              setFeeAmount(p.feeAmount);
              setSalePrice(p.salePrice);
              setAuthorizedInCcr(p.authorizedInCcr);
              setOwnerVoteHeld(p.ownerVoteHeld);
              setChargedToSeller(p.chargedToSeller);
            }}
            className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs font-semibold text-[#0f2747] transition"
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <label className="space-y-1 text-xs font-semibold text-slate-700">
          <span>Capital / Transfer Fee Charged ($)</span>
          <input
            type="number"
            min={0}
            value={feeAmount}
            onChange={(e) => setFeeAmount(Number(e.target.value) || 0)}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-[#0f2747]"
          />
        </label>
        <label className="space-y-1 text-xs font-semibold text-slate-700">
          <span>Home Sale Price ($)</span>
          <input
            type="number"
            min={0}
            value={salePrice}
            onChange={(e) => setSalePrice(Number(e.target.value) || 0)}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-[#0f2747]"
          />
        </label>
        <div className="flex flex-col justify-center gap-2 text-xs text-slate-700">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={authorizedInCcr}
              onChange={(e) => setAuthorizedInCcr(e.target.checked)}
            />
            Authorized in recorded CC&amp;Rs
          </label>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={ownerVoteHeld}
              onChange={(e) => setOwnerVoteHeld(e.target.checked)}
            />
            Approved by owner vote
          </label>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={chargedToSeller}
              onChange={(e) => setChargedToSeller(e.target.checked)}
            />
            Charged to seller at closing
          </label>
        </div>
      </div>

      <div className="grid sm:grid-cols-3 gap-3">
        <div className="rounded-xl bg-slate-50 border border-slate-200 p-4">
          <div className="text-[11px] font-semibold text-slate-500 uppercase">Sale Proceeds Impact</div>
          <div className="text-xl font-extrabold text-[#0f2747] mt-1">{audit.netProceedsPct}%</div>
          <div className="text-[11px] text-slate-500 mt-0.5">${feeAmount.toLocaleString()} of ${salePrice.toLocaleString()}</div>
        </div>
        <div className="rounded-xl bg-slate-50 border border-slate-200 p-4">
          <div className="text-[11px] font-semibold text-slate-500 uppercase">Risk Score</div>
          <div className="text-xl font-extrabold text-[#0f2747] mt-1">{audit.riskScore} / 100</div>
          <div className="text-[11px] text-slate-500 mt-0.5">Higher = weaker board authority</div>
        </div>
        <div className="rounded-xl bg-[#0f2747] text-white p-4">
          <div className="text-[11px] font-semibold text-slate-300 uppercase">Audit Rating</div>
          <div className="text-sm font-bold mt-1">{audit.level}</div>
          <div className="text-[11px] text-slate-300 mt-0.5">{audit.flags.length} flag(s) detected</div>
        </div>
      </div>

      {audit.flags.length > 0 && (
        <ul className="list-disc pl-5 text-xs text-slate-700 space-y-1 bg-amber-50 border border-amber-200 rounded-lg p-3">
          {audit.flags.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
      )}
    </section>
  );
}
