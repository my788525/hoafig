'use client';

import React, { useState } from 'react';

interface ScriptItem {
  id: string;
  tag: string;
  title: string;
  statute: string;
  body: string;
}

const SCRIPTS: ScriptItem[] = [
  {
    id: 'fine-cap-21day',
    tag: 'Script 1 · Fine Cap & Notice Defect',
    title: 'Statutory $100 Fine Cap & 21-Day Rule-Change Rebuttal',
    statute: 'MN HF 1268 / SF 1750 · CA Civ. Code § 5850 · TX Prop. Code § 209.006',
    body: `Subject: Formal Statutory Objection & Demand to Vacate Non-Compliant HOA Fine — [Property Address / Account #]

Dear Board of Directors and Community Association Manager,

I am in receipt of the violation/fine notice dated [Date] assessing $[Amount] for [Alleged Violation]. Please take formal notice that this assessment is procedurally and statutorily unenforceable under [State Statute: e.g., Minnesota HF 1268 / SF 1750 | Cal. Civ. Code §§ 5850, 5855 | Tex. Prop. Code § 209.006 | Fla. Stat. § 720.305]:

1. Statutory Fine Cap Exceeded: Under [MN HF 1268 / CA Civ. Code § 5850], non-health/safety rule violation fines are strictly capped at $100 per violation. A demand of $[Amount] is ultra vires and void as to any excess.
2. Mandatory Notice & Hearing Defect: The Association failed to provide the required [21-day advance rule-change notice / certified mail cure notice / 14-day independent fining committee hearing] prior to posting the charge to my ledger.
3. Payment Designation: Enclosed/submitted separately is my regular monthly assessment payment. Pursuant to [Tex. Prop. Code § 209.0063 / Cal. Civ. Code § 5655], you are directed to apply all regular assessment payments strictly to regular dues first and not to contested fines or legal fees.

Demand: Please remove the $[Amount] fine and any associated late fees or interest from my ledger within 10 business days and confirm in writing, or provide a formal hearing date before an independent committee with full records production.

Sincerely,
[Homeowner Name] | [Unit/Lot #] | Sent via Certified Mail & Email`
  },
  {
    id: 'special-assessment-5pct',
    tag: 'Script 2 · Special Assessment Vote Audit',
    title: '5% Special Assessment Vote-Cap & Reserve Audit Demand',
    statute: 'CA Civ. Code § 5605 · FL SB 4-D (§ 718.112) · NY / State Governing Docs',
    body: `Subject: Statutory Records Demand & Objection to Unvoted Special Assessment ($[Amount]) — [Property Address]

Dear Board of Directors and Treasurer,

On [Date], the Association issued a special assessment demand of $[Amount] per unit, due [Due Date], representing approximately [X]% of the Association's adopted annual gross budget.

Pursuant to [Cal. Civ. Code § 5605(b) / Governing Declaration Section X / State Statutory Inspection Rights], please produce the following official records within 10 business days:
1. The adopted current-year annual gross operating budget and exact percentage calculation showing whether this special assessment exceeds the 5% non-emergency threshold requiring a majority homeowner vote.
2. All board meeting minutes, reserve study updates (including any FL SB 4-D Structural Integrity Reserve Study or engineer-certified emergency findings), and competitive vendor bids supporting the $[Amount] levy.
3. Written confirmation of available installment/payment-plan options prior to any late-fee accrual or lien filing.

Until the Association demonstrates either a valid homeowner ballot tally or statutory emergency certification, I reserve all rights to challenge the assessment and request an immediate Internal Dispute Resolution (IDR) conference.

Sincerely,
[Homeowner Name] | [Unit/Lot #] | Sent via Certified Mail & Email`
  },
  {
    id: 'arc-solar-ac-preemption',
    tag: 'Script 3 · AC / Heat Pump / Solar / EV Preemption',
    title: 'ARC Denial Override: Statutory Solar, Heat Pump, AC & EV Demand',
    statute: 'CA Civ. Code §§ 714, 4745, 4750 · FL § 163.04 · TX § 202.010',
    body: `Subject: Statutory Preemption Notice Regarding ARC Denial of [Heat Pump / AC Condenser / Solar / EV Charger] — [Property Address]

Dear Architectural Review Committee (ARC) and Board of Directors,

On [Date], the ARC denied or imposed prohibitive conditions on my application to install a [high-efficiency heat pump / AC condenser / rooftop solar array / Level 2 EV charger].

Please be advised that under [Cal. Civ. Code §§ 714, 4745, 4750 / Fla. Stat. § 163.04 / Tex. Prop. Code § 202.010], any CC&R provision or ARC guideline that effectively prohibits or unreasonably restricts the installation of [solar energy systems / EV charging stations / energy-efficient heat pumps]—or increases the installation cost by more than statutory thresholds (e.g., $1,000 / 10% efficiency loss)—is void and unenforceable as a matter of state public policy.

I have attached the licensed contractor's specifications confirming that the proposed placement is the least-intrusive code-compliant location. Please issue written ARC approval within 14 days (or within the statutory 45/60-day deem-approved window) so we can avoid formal regulatory/small-claims enforcement and statutory attorney-fee shifting.

Sincerely,
[Homeowner Name] | [Unit/Lot #] | Sent via Certified Mail & Email`
  }
];

export default function RebuttalScriptsClient() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2200);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <div className="space-y-5">
      {SCRIPTS.map((s) => (
        <div key={s.id} className="brief-card overflow-hidden">
          <div className="px-5 py-3.5 bg-[#0c2921] text-white flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="text-[11px] font-mono uppercase tracking-wider text-[#e2c275] font-bold">
                {s.tag}
              </div>
              <h3 className="text-sm sm:text-base font-extrabold mt-0.5">{s.title}</h3>
              <div className="text-[11px] font-mono text-emerald-200/80 mt-0.5">{s.statute}</div>
            </div>
            <button
              type="button"
              onClick={() => handleCopy(s.id, s.body)}
              className="px-4 py-2 rounded-lg bg-[#c8a24a] hover:bg-[#e2c275] text-[#091a32] text-xs font-extrabold transition cursor-pointer"
            >
              {copiedId === s.id ? 'Copied to Clipboard ✓' : 'Copy Certified-Mail Script'}
            </button>
          </div>
          <pre className="p-5 text-xs text-slate-800 bg-slate-50/70 whitespace-pre-wrap font-mono leading-relaxed overflow-x-auto">
            {s.body}
          </pre>
        </div>
      ))}
    </div>
  );
}
