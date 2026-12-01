import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { STATUTES_BY_SLUG } from '@/data/hoa_statutes_2026';
import { JsonLd, breadcrumbJsonLd, faqJsonLd } from '@/components/JsonLd';
import TableExitCaptureStrip from '@/components/TableExitCaptureStrip';

const TOP_10_HOA_SLUGS = [
  'california',
  'florida',
  'texas',
  'arizona',
  'colorado',
  'north-carolina',
  'georgia',
  'virginia',
  'illinois',
  'washington'
];

export function generateStaticParams() {
  return TOP_10_HOA_SLUGS.map((state) => ({ state }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ state: string }>;
}): Promise<Metadata> {
  const { state } = await params;
  const s = STATUTES_BY_SLUG[state];
  if (!s) return {};
  return {
    title: `${s.name} HOA Fine Appeal & Hearing Rights (2026)`,
    description: `${s.name} (${s.abbr}) HOA fine appeal & hearing rights under ${s.primaryStatute}: ${s.mandatoryNoticeDays}-day notice, ${s.mandatoryCureDays}-day cure window, and statutory fine caps.`,
    alternates: { canonical: `/states/${s.slug}/fine-appeal/` }
  };
}

export default async function StateFineAppealPage({
  params,
}: {
  params: Promise<{ state: string }>;
}) {
  const { state } = await params;
  const s = STATUTES_BY_SLUG[state];
  if (!s || !TOP_10_HOA_SLUGS.includes(s.slug)) notFound();

  const ex1Proposed = s.perViolationCapUsd ?? 250;
  const ex2Uncapped = 1500; // 30 days * $50/day
  const ex2Cap =
    s.continuingFineCapUsd ??
    (s.dailyAccrualCapUsd ? s.dailyAccrualCapUsd * 30 : null) ??
    s.perViolationCapUsd;
  const ex2Savings = ex2Cap !== null ? Math.max(0, ex2Uncapped - ex2Cap) : null;

  const lateFeeAddon = s.lateFeesOnFinesAllowed === true ? 75 : 0;
  const interestAddon = s.interestOnFinesAllowed ? 30 : 0;
  const ex3Lawful = 300 + lateFeeAddon + interestAddon;
  const ex3Savings = 405 - ex3Lawful;

  const workedExamples = [
    {
      title: `Example 1: $${ex1Proposed.toLocaleString()} Fine Without ${s.mandatoryNoticeDays}-Day Notice`,
      scenario: `HOA levies a $${ex1Proposed.toLocaleString()} fine without providing the mandatory ${s.mandatoryNoticeDays}-day written notice and ${s.mandatoryCureDays}-day cure window.`,
      math: `$${ex1Proposed.toLocaleString()} billed → $0 lawful fine`,
      outcome: `100% voidable ($${ex1Proposed.toLocaleString()} saved) for violating ${s.primaryStatute} due-process notice rules.`
    },
    {
      title: 'Example 2: 30-Day Continuing Fine ($50/day = $1,500 Billed)',
      scenario: `Board bills $50/day for 30 days ($1,500 total) on an alleged continuing violation in ${s.name}.`,
      math: ex2Cap !== null
        ? `$1,500 billed vs. $${ex2Cap.toLocaleString()} statutory cap`
        : `$1,500 billed vs. governing-document & reasonableness limit`,
      outcome: ex2Savings !== null
        ? `Statutory cap reduces liability by $${ex2Savings.toLocaleString()} (max $${ex2Cap?.toLocaleString()}).`
        : `Challenge unratified daily accrual; demand hearing under ${s.primaryStatute}.`
    },
    {
      title: 'Example 3: $300 Base Fine + $75 Late Fee + $30 Interest ($405)',
      scenario: `Management adds $75 in late fees and $30 in interest onto a $300 fine ledger.`,
      math: `$405 billed vs. $${ex3Lawful.toLocaleString()} statutory maximum`,
      outcome: `$${ex3Savings.toLocaleString()} in unlawful add-ons removed (Late fees: ${s.lateFeesOnFinesAllowed === false ? 'Prohibited' : s.lateFeesOnFinesAllowed === 'restricted' ? 'Restricted' : 'Allowed'}; Interest: ${s.interestOnFinesAllowed ? 'Allowed' : 'Prohibited'}).`
    }
  ];

  const faqs = [
    {
      q: `How do I appeal an HOA fine in ${s.name}?`,
      a: `Under ${s.primaryStatute}, your HOA must provide at least ${s.mandatoryNoticeDays} days written notice and a ${s.mandatoryCureDays}-day cure window before imposing a monetary fine. ${s.hearingRight}`
    },
    {
      q: `What is the maximum HOA fine allowed in ${s.name}?`,
      a: s.capSummary
    },
    {
      q: `Can a ${s.name} HOA charge late fees or interest on unpaid fines?`,
      a: `Late fees on fines: ${s.lateFeesOnFinesAllowed === false ? 'Prohibited' : s.lateFeesOnFinesAllowed === 'restricted' ? 'Restricted' : 'Allowed if authorized'}. Interest on fines: ${s.interestOnFinesAllowed ? 'Allowed if authorized' : 'Prohibited'}. Payment priority: ${s.paymentPriorityRule}`
    }
  ];

  return (
    <div className="container-exec py-10 space-y-8">
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: 'Home', url: '/' },
            { name: '51 State Laws', url: '/states/' },
            { name: s.name, url: `/states/${s.slug}/` },
            { name: 'Fine Appeal & Hearing Rights', url: `/states/${s.slug}/fine-appeal/` }
          ]),
          faqJsonLd(faqs)
        ]}
      />

      <div className="space-y-3 border-b border-slate-200 pb-6">
        <div className="text-xs font-mono uppercase tracking-widest text-[#c8a24a] font-bold">
          {s.abbr} · {s.primaryStatute} · 2026 FINE APPEAL &amp; HEARING RIGHTS
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0c2921]">
          {s.name} ({s.abbr}) HOA Fine Appeal &amp; Board Hearing Rights (2026)
        </h1>
        <p className="text-sm text-slate-600 max-w-3xl leading-relaxed">
          {s.capSummary}
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            href="/calculators/hoa-fine-compliance/"
            className="px-4 py-2.5 rounded-xl bg-[#0c2921] hover:bg-[#0f332a] text-white text-xs font-bold transition"
          >
            Audit {s.abbr} Fine Compliance →
          </Link>
          <Link
            href="/toolkits/"
            className="px-4 py-2.5 rounded-xl bg-[#c8a24a] hover:bg-[#e2c275] text-[#09221c] text-xs font-extrabold transition"
          >
            Download Hearing Defense Toolkit →
          </Link>
          <Link
            href={`/states/${s.slug}/`}
            className="px-4 py-2.5 rounded-xl bg-white border border-slate-300 hover:border-[#0c2921] text-[#0c2921] text-xs font-bold transition"
          >
            Full {s.abbr} Statute Profile
          </Link>
        </div>
      </div>

      {/* 1. Key Takeaways */}
      <div className="brief-card p-6 space-y-3">
        <div className="text-xs font-mono uppercase tracking-widest text-[#c8a24a] font-bold">
          1. KEY TAKEAWAYS · {s.name} ({s.abbr})
        </div>
        <h2 className="text-xl font-extrabold text-[#0c2921]">
          {s.name} HOA Fine Appeal Key Takeaways
        </h2>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm text-slate-700 list-disc pl-5">
          <li><strong>Notice &amp; Cure:</strong> {s.mandatoryNoticeDays} days advance written notice and {s.mandatoryCureDays}-day cure window under <span className="font-mono">{s.primaryStatute}</span>.</li>
          <li><strong>Statutory Cap:</strong> {s.capSummary}</li>
          <li><strong>Hearing Mandate:</strong> {s.hearingRight}</li>
          <li><strong>Fee &amp; Interest Shield:</strong> Late fees {s.lateFeesOnFinesAllowed === false ? 'prohibited' : s.lateFeesOnFinesAllowed === 'restricted' ? 'restricted' : 'allowed'}; interest {s.interestOnFinesAllowed ? 'allowed' : 'prohibited'}.</li>
        </ul>
      </div>

      {/* 2. At-a-Glance Statutory Data Table */}
      <div className="brief-card overflow-hidden">
        <div className="bg-[#09221c] text-white px-5 py-3.5 flex items-center justify-between">
          <h2 className="text-sm font-extrabold uppercase tracking-wider">
            2. At-a-Glance Statutory Data: {s.name} ({s.abbr})
          </h2>
          <span className="text-xs font-mono text-[#e2c275]">{s.primaryStatute}</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm border-collapse">
            <tbody className="divide-y divide-slate-200">
              <tr>
                <th scope="row" className="px-5 py-3 font-bold text-[#0c2921] bg-slate-50 w-1/3">Mandatory Notice &amp; Cure</th>
                <td className="px-5 py-3 text-slate-800 font-semibold">{s.mandatoryNoticeDays} Days Notice / {s.mandatoryCureDays} Days Cure</td>
              </tr>
              <tr>
                <th scope="row" className="px-5 py-3 font-bold text-[#0c2921] bg-slate-50">Statutory Fine Cap</th>
                <td className="px-5 py-3 font-semibold text-[#059669]">{s.capSummary}</td>
              </tr>
              <tr>
                <th scope="row" className="px-5 py-3 font-bold text-[#0c2921] bg-slate-50">Hearing &amp; Committee Rule</th>
                <td className="px-5 py-3 text-slate-700">{s.hearingRight}</td>
              </tr>
              <tr>
                <th scope="row" className="px-5 py-3 font-bold text-[#0c2921] bg-slate-50">Late Fee &amp; Interest Rules</th>
                <td className="px-5 py-3 text-slate-700">
                  Late Fees: {s.lateFeesOnFinesAllowed === false ? 'Prohibited' : s.lateFeesOnFinesAllowed === 'restricted' ? 'Restricted' : 'Allowed'} · Interest: {s.interestOnFinesAllowed ? 'Allowed' : 'Prohibited'} · {s.paymentPriorityRule}
                </td>
              </tr>
              <tr>
                <th scope="row" className="px-5 py-3 font-bold text-[#0c2921] bg-slate-50">Primary Code &amp; Condo Act</th>
                <td className="px-5 py-3 font-mono text-xs text-slate-600">{s.primaryStatute} · {s.condoStatute}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Board Hearing Request Template */}
      <div className="brief-card p-6 space-y-4">
        <div className="flex flex-wrap justify-between items-center gap-2">
          <h2 className="text-lg font-extrabold text-[#0c2921]">
            {s.name} HOA Fine Appeal &amp; Hearing Request Template
          </h2>
          <span className="text-xs font-mono text-slate-500">Cite: {s.primaryStatute}</span>
        </div>
        <pre className="bg-slate-50 border border-slate-200 rounded-xl p-5 text-xs font-mono text-slate-800 whitespace-pre-wrap leading-relaxed">{`[Date]
VIA CERTIFIED MAIL & EMAIL TO BOARD / MANAGEMENT

[HOA Name & Board of Directors]
[Management Company Address]

Re: Statutory Request for Hearing & Fine Voidance – [Property Address / Lot #]
Statutory Authority: ${s.primaryStatute}

Dear Board of Directors,

I am in receipt of the violation/fine notice dated [Notice Date] alleging [Describe Violation] and assessing $[Fine Amount].

Pursuant to ${s.name} law (${s.primaryStatute}), I formally request a due-process hearing and demand that any monetary fine be suspended or voided on the following statutory grounds:
1. Notice & Cure Compliance: ${s.name} mandates ${s.mandatoryNoticeDays} days advance written notice and a ${s.mandatoryCureDays}-day cure window prior to fining.
2. Statutory Hearing Right: ${s.hearingRight}
3. Statutory Cap Compliance: ${s.capSummary}

Please confirm the hearing date in writing and provide all photographic evidence, inspection logs, and governing-document citations relied upon prior to the hearing.

Sincerely,
[Homeowner Name]`}</pre>
      </div>

      {/* 3. 3 Concrete Dollar Worked Examples */}
      <div className="space-y-4">
        <div>
          <div className="text-xs font-mono uppercase tracking-widest text-[#c8a24a] font-bold">
            3. WORKED STATUTORY CALCULATIONS · {s.abbr}
          </div>
          <h2 className="text-xl font-extrabold text-[#0c2921] mt-1">
            3 Concrete Dollar Worked Examples ({s.name})
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {workedExamples.map((ex) => (
            <div key={ex.title} className="brief-card p-5 space-y-2.5">
              <h3 className="text-sm font-extrabold text-[#0c2921]">{ex.title}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{ex.scenario}</p>
              <div className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 font-mono text-xs font-bold text-[#059669]">
                {ex.math}
              </div>
              <p className="text-xs font-semibold text-slate-800">{ex.outcome}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 4. Frequently Asked Questions */}
      <div className="space-y-4">
        <h2 className="text-xl font-extrabold text-[#0c2921]">4. Frequently Asked Questions ({s.name})</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {faqs.map((f) => (
            <div key={f.q} className="brief-card p-5 space-y-2">
              <h3 className="text-sm font-extrabold text-[#0c2921]">{f.q}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>
      </div>

      <TableExitCaptureStrip
        label={`Export this ${s.name} checklist / Email your HOA hearing guide →`}
        calculationType={`${s.abbr.toLowerCase()}_hoa_appeal_checklist`}
        summaryData={`${s.name} (${s.primaryStatute}): ${s.mandatoryNoticeDays}d notice / ${s.mandatoryCureDays}d cure, ${s.capSummary}`}
      />
    </div>
  );
}
