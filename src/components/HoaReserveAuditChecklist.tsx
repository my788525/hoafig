'use client';

import { useState } from 'react';

interface CheckItem {
  id: string;
  dimension: 'Reserve Shortfall & Funds' | 'Voting & Notice Compliance' | 'Statutory Records Inspection';
  label: string;
  detail: string;
}

const CHECKLIST_ITEMS: CheckItem[] = [
  {
    id: 'res_bank',
    dimension: 'Reserve Shortfall & Funds',
    label: 'Unexplained gap between last reserve study and current bank statement',
    detail: 'Compare ending reserve balance against the prior annual audit and latest bank statement.',
  },
  {
    id: 'res_transfer',
    dimension: 'Reserve Shortfall & Funds',
    label: 'Operating account transfers made without member approval',
    detail: 'Check whether reserve funds were moved to cover routine operating deficits or unbudgeted bills.',
  },
  {
    id: 'res_bids',
    dimension: 'Reserve Shortfall & Funds',
    label: 'No itemized contractor bids or scope attached to the assessment',
    detail: 'Verify written quotes, vendor licenses, and project timelines match the total dollar demand.',
  },
  {
    id: 'vote_notice',
    dimension: 'Voting & Notice Compliance',
    label: 'Advance written notice fell short of governing-document deadline',
    detail: 'Most state HOA statutes and CC&Rs require 14 to 30 days written notice before a special assessment vote.',
  },
  {
    id: 'vote_cap',
    dimension: 'Voting & Notice Compliance',
    label: 'Assessment exceeds board authority cap without a homeowner vote',
    detail: 'Review CC&Rs/bylaws for annual caps (commonly 5%–20% of budget) requiring owner approval.',
  },
  {
    id: 'vote_emergency',
    dimension: 'Voting & Notice Compliance',
    label: 'Emergency exception cited without documented safety or court order',
    detail: 'Board emergency assessments generally require a documented hazard, insurance mandate, or statutory trigger.',
  },
  {
    id: 'rec_10day',
    dimension: 'Statutory Records Inspection',
    label: 'Board delayed or refused official records inspection past 10 business days',
    detail: 'Many states (e.g., Fla. Stat. § 720.303(5)) require access to official financial records within 10 business days of written request.',
  },
  {
    id: 'rec_ledger',
    dimension: 'Statutory Records Inspection',
    label: 'General ledger, check register, or vendor invoices omitted from packet',
    detail: 'Summary budgets alone are not enough; request itemized disbursements and reconciled bank statements.',
  },
];

export default function HoaReserveAuditChecklist() {
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [associationName, setAssociationName] = useState('');
  const [homeownerName, setHomeownerName] = useState('');
  const [copied, setCopied] = useState(false);

  const toggle = (id: string) => {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const flaggedItems = CHECKLIST_ITEMS.filter((item) => checked[item.id]);
  const dimensions = ['Reserve Shortfall & Funds', 'Voting & Notice Compliance', 'Statutory Records Inspection'] as const;

  const generateLetter = () => {
    const assoc = associationName.trim() || '[Association Name]';
    const owner = homeownerName.trim() || '[Your Name / Unit Number]';
    const findings =
      flaggedItems.length > 0
        ? flaggedItems.map((i, idx) => `${idx + 1}. [${i.dimension}] ${i.label}`).join('\n')
        : '1. Complete general ledger, reserve bank statements, and special assessment authorization records.';
    return [
      `WRITTEN DEMAND FOR OFFICIAL HOA FINANCIAL RECORDS`,
      `To: Board of Directors / Property Management, ${assoc}`,
      `From: ${owner}`,
      `Date: ${new Date().toISOString().slice(0, 10)}`,
      ``,
      `Pursuant to our governing documents and applicable state HOA records-inspection statutes (including the statutory 10-business-day inspection window where applicable), I formally request inspection and copies of the following official records regarding the pending or recent special assessment and reserve fund shortfall:`,
      ``,
      findings,
      ``,
      `Please provide reconciled bank statements for all reserve and operating accounts (past 24 months), the itemized check register/general ledger, approved meeting minutes authorizing any special assessment or reserve transfer, and all supporting contractor bids.`,
      ``,
      `Please confirm an inspection date or electronic delivery schedule in writing within the statutory response period.`,
      ``,
      `Sincerely,`,
      owner,
    ].join('\n');
  };

  const handleCopy = () => {
    navigator.clipboard?.writeText(generateLetter()).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900">
              Interactive 3-Dimension Audit Checklist
            </h2>
            <p className="text-sm text-slate-600 mt-0.5">
              Check every red flag that applies to your HOA assessment notice ({flaggedItems.length} of {CHECKLIST_ITEMS.length} flagged).
            </p>
          </div>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 tabular-nums">
            {flaggedItems.length} Flagged
          </span>
        </div>

        <div className="space-y-5">
          {dimensions.map((dim) => (
            <div key={dim} className="space-y-2.5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">{dim}</h3>
              <div className="space-y-2">
                {CHECKLIST_ITEMS.filter((i) => i.dimension === dim).map((item) => (
                  <label
                    key={item.id}
                    className={`flex items-start gap-3 rounded-xl border p-3.5 cursor-pointer transition-colors ${
                      checked[item.id]
                        ? 'border-amber-400 bg-amber-50/60'
                        : 'border-slate-200 bg-slate-50/40 hover:bg-slate-50'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={Boolean(checked[item.id])}
                      onChange={() => toggle(item.id)}
                      className="mt-1 h-4 w-4 rounded border-slate-300 text-slate-900"
                    />
                    <div className="space-y-0.5">
                      <div className="text-sm font-semibold text-slate-900">{item.label}</div>
                      <div className="text-xs text-slate-600">{item.detail}</div>
                    </div>
                  </label>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Generated HOA Financial Records Request Letter
            </h2>
            <p className="text-xs text-slate-600">
              Customize your names below, then copy or print to send by certified mail or email with delivery receipt.
            </p>
          </div>
          <div className="flex gap-2 print:hidden">
            <button
              type="button"
              onClick={handleCopy}
              className="rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800 transition-colors"
            >
              {copied ? 'Letter Copied' : 'Copy Letter'}
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-100 transition-colors"
            >
              Print
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 print:hidden">
          <input
            type="text"
            value={associationName}
            onChange={(e) => setAssociationName(e.target.value)}
            placeholder="Association Name (optional)"
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
          />
          <input
            type="text"
            value={homeownerName}
            onChange={(e) => setHomeownerName(e.target.value)}
            placeholder="Your Name / Unit # (optional)"
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
          />
        </div>

        <pre className="whitespace-pre-wrap rounded-xl border border-slate-200 bg-white p-4 text-xs text-slate-800 leading-relaxed font-mono overflow-x-auto">
          {generateLetter()}
        </pre>
      </div>
    </div>
  );
}
