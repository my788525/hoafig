import type { Metadata } from 'next';
import Link from 'next/link';
import ReserveStudyClient from './ReserveStudyClient';
import StatutoryAuditStamp from '@/components/StatutoryAuditStamp';
import {
  JsonLd,
  webApplicationJsonLd,
  articleJsonLd,
  breadcrumbJsonLd,
  faqJsonLd,
  MARCUS_DELGADO_PERSON,
  ELENA_VANCE_PERSON,
} from '@/components/JsonLd';

export const metadata: Metadata = {
  title: 'HOA Reserve Study Calculator (2026–2027) | HOAFig',
  description:
    'Calculate HOA Reserve Study Percent Funded using the CAI formula. Compare your balance against 70%/30% risk tiers, 2026–2027 NJ & FL reserve mandates, and 3-year special assessment gaps.',
  alternates: { canonical: '/calculators/hoa-reserve-study-calculator/' },
};

const FAQS = [
  {
    q: 'What is a healthy HOA reserve study percent funded ratio?',
    a: 'Under Community Associations Institute (CAI) National Reserve Study Standards, 70%–100%+ is considered Strong (low risk of special assessments), 30%–69% is Fair (moderate risk), and below 30% is Weak/Critical (high risk of special assessments and deferred maintenance).',
  },
  {
    q: 'How is Fully Funded Balance (FFB) calculated?',
    a: 'FFB = Current Replacement Cost × (Effective Age ÷ Useful Life). Percent Funded equals your Current Reserve Balance divided by the sum of all components’ Fully Funded Balances, multiplied by 100.',
  },
  {
    q: 'What changed in New Jersey and Florida HOA reserve laws for 2026–2027?',
    a: 'New Jersey S2760 (P.L. 2023, c. 214) requires periodic structural inspections and reserve studies aligned with CAI standards for covered associations, while Florida Stat. § 718.112 and § 720.303 enforce Structural Integrity Reserve Studies (SIRS) and limit waiving structural reserves.',
  },
  {
    q: 'Does this calculator replace an engineer’s reserve study?',
    a: 'No. This model applies standard CAI arithmetic to your inputs for planning and board review. It does not substitute for an on-site inspection by a licensed Professional Engineer (PE) or CAI-credentialed Reserve Specialist (RS).',
  },
];

export default function ReserveStudyCalculatorPage() {
  return (
    <div className="container-exec py-10 space-y-8">
      <JsonLd
        data={[
          webApplicationJsonLd({
            name: 'HOA Reserve Study Percent Funded Calculator',
            description: 'Calculate HOA reserve percent-funded ratios, CAI risk tiers, and 3-year special assessment shortfalls.',
            url: '/calculators/hoa-reserve-study-calculator/',
            datePublished: '2026-12-26',
            dateModified: '2026-12-26',
            author: MARCUS_DELGADO_PERSON,
            reviewedBy: ELENA_VANCE_PERSON,
            citation: [
              'https://www.caionline.org/LearningCenter/Reserves/Pages/default.aspx',
              'https://www.hud.gov/program_offices/housing/sfh/hcc',
              'https://www.njleg.state.nj.us/bill-search/2022/S2760',
              'https://www.leg.state.fl.us/statutes/',
            ],
          }),
          articleJsonLd({
            headline: 'HOA Reserve Study Percent Funded Calculator (2026–2027)',
            description: 'CAI Percent Funded formula, 70%/30% risk tiers, and 2026–2027 state mandatory reserve rules.',
            url: '/calculators/hoa-reserve-study-calculator/',
            datePublished: '2026-12-26',
            dateModified: '2026-12-26',
            author: MARCUS_DELGADO_PERSON,
            reviewedBy: ELENA_VANCE_PERSON,
          }),
          breadcrumbJsonLd([
            { name: 'Home', url: '/' },
            { name: 'Calculators', url: '/calculators/' },
            { name: 'Reserve Study Percent Funded Calculator', url: '/calculators/hoa-reserve-study-calculator/' },
          ]),
          faqJsonLd(FAQS),
        ]}
      />

      <div className="space-y-3">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
          <Link href="/" className="hover:text-[#0f2747]">Home</Link>
          <span>/</span>
          <Link href="/calculators/" className="hover:text-[#0f2747]">Calculators</Link>
          <span>/</span>
          <span className="text-[#0f2747]">Reserve Study Percent Funded</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0f2747] tracking-tight">
          HOA Reserve Study Percent Funded Calculator (2026–2027)
        </h1>
        <p className="text-sm sm:text-base text-slate-700 bg-[#0f2747]/5 border-l-4 border-[#9a7622] px-4 py-3 rounded-r max-w-4xl">
          <strong>Direct Answer:</strong> Most healthy U.S. HOAs target <strong>70%–100% funded</strong> reserves under CAI National Reserve Study Standards. Between 30% and 69% indicates moderate assessment risk, while anything <strong>below 30%</strong> is weak and frequently triggers emergency special assessments or FHA/Fannie Mae condo lending restrictions.
        </p>
      </div>

      <StatutoryAuditStamp />

      <ReserveStudyClient />

      <section className="brief-card p-6 sm:p-8 space-y-5">
        <h2 className="text-xl sm:text-2xl font-extrabold text-[#0f2747]">
          2026–2027 State Reserve Mandates &amp; CAI Benchmarks
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="border-b-2 border-[#0f2747]/15 text-[#0f2747] font-extrabold">
                <th className="py-2.5 pr-4">Standard / Jurisdiction</th>
                <th className="py-2.5 pr-4">Core Requirement</th>
                <th className="py-2.5">Impact on Homeowners</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-slate-700">
              <tr>
                <td className="py-3 pr-4 font-bold text-[#0f2747]">CAI National Reserve Standards</td>
                <td className="py-3 pr-4">70%+ Strong / 30%–69% Fair / &lt;30% Weak</td>
                <td className="py-3">Benchmark used by boards, lenders, and Reserve Specialists nationwide.</td>
              </tr>
              <tr>
                <td className="py-3 pr-4 font-bold text-[#0f2747]">New Jersey (S2760 / P.L. 2023, c. 214)</td>
                <td className="py-3 pr-4">Structural inspections + CAI-compliant reserve study</td>
                <td className="py-3">Covered condos/co-ops must fund capital repairs on a formal schedule.</td>
              </tr>
              <tr>
                <td className="py-3 pr-4 font-bold text-[#0f2747]">Florida (Stat. § 718.112 / § 720.303)</td>
                <td className="py-3 pr-4">Mandatory SIRS for structural items</td>
                <td className="py-3">Limits member votes to waive or reduce structural reserve funding.</td>
              </tr>
              <tr>
                <td className="py-3 pr-4 font-bold text-[#0f2747]">FHA / HUD Handbook 4000.1</td>
                <td className="py-3 pr-4">Minimum 10% annual budget allocation to reserves</td>
                <td className="py-3">Underfunded associations risk losing FHA condo project approval.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="brief-card p-6 sm:p-8 space-y-4">
        <h2 className="text-xl font-extrabold text-[#0f2747]">Worked Scenario: 40-Unit Mid-Rise Condo Association</h2>
        <p className="text-sm text-slate-700">
          Suppose a 40-unit condominium association holds <strong>$145,000</strong> in reserves and contributes <strong>$36,000/year</strong>. Its four major components have a combined Fully Funded Balance (FFB) of <strong>$426,667</strong> (roof $201,600, siding $120,000, elevator $135,000, paving $51,000), yielding a <strong>34.0% Percent Funded</strong> ratio — barely above the CAI critical line. With a $150,000 elevator project due in 2 years, the association faces tight liquidity if any unexpected envelope repair hits.
        </p>
        <div className="grid sm:grid-cols-2 gap-4 pt-2 text-xs sm:text-sm">
          <div className="rounded-lg border border-red-200 bg-red-50/70 p-4">
            <div className="font-bold text-red-900 mb-1">Common Myth</div>
            <p className="text-red-800">“Keeping monthly dues flat for 10 years saves owners money.”</p>
          </div>
          <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-4">
            <div className="font-bold text-emerald-900 mb-1">Official Standard</div>
            <p className="text-emerald-800">Deferred funding pushes capital costs onto future owners via lump-sum special assessments and reduces property resale eligibility.</p>
          </div>
        </div>
      </section>

      <section className="brief-card p-6 sm:p-8 space-y-4">
        <h2 className="text-xl font-extrabold text-[#0f2747]">Reserve Funded Ratio Tiers (&lt;30% / 30–70% / &gt;70%)</h2>
        <p className="text-sm text-slate-700 leading-relaxed">
          Community Associations Institute (CAI) standards group reserve health into three practical tiers so owners can quickly judge special assessment risk before buying or voting on an annual budget.
        </p>
        <div className="grid sm:grid-cols-3 gap-3 text-xs sm:text-sm">
          <div className="rounded-lg border border-red-200 bg-red-50/70 p-4 space-y-1">
            <div className="font-bold text-red-900">0% – 29% · Weak / Critical</div>
            <p className="text-red-800">High likelihood of lump-sum special assessments, deferred structural repairs, and stricter Fannie Mae/Freddie Mac condo lending reviews.</p>
          </div>
          <div className="rounded-lg border border-amber-200 bg-amber-50/70 p-4 space-y-1">
            <div className="font-bold text-amber-900">30% – 69% · Fair</div>
            <p className="text-amber-800">Moderate risk. Routine roof or elevator projects may fit if monthly contributions rise steadily, though unexpected failures can still trigger an assessment.</p>
          </div>
          <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-4 space-y-1">
            <div className="font-bold text-emerald-900">70% – 100%+ · Strong</div>
            <p className="text-emerald-800">Healthy liquidity matching accrued depreciation. Associations typically fund scheduled replacements without emergency borrowing or special assessments.</p>
          </div>
        </div>
        <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-4">
          <div className="space-y-1">
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-800">HOAFig Statutory Defense Toolkit (.XLSX + .DOCX)</p>
            <h3 className="text-base font-bold text-[#0f2747]">Audit Reserves, Fines &amp; Special Assessments</h3>
            <p className="text-xs text-slate-600">Download editable statutory dispute letters and the reserve audit workbook. Backed by a <strong>30-day money-back guarantee</strong>.</p>
          </div>
          <a
            href="https://www.creem.io/product/prod_76cs15Pf8zdFgwZ1CpZYrw?src=hoafig_reserve_study"
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 rounded-xl bg-[#059669] hover:bg-[#047857] px-5 py-2.5 text-xs font-bold text-white no-underline whitespace-nowrap"
          >
            Download Toolkit →
          </a>
        </div>
      </section>

      <section className="brief-card p-6 sm:p-8 space-y-4">
        <h2 className="text-xl font-extrabold text-[#0f2747]">How to Read Your Funded Ratio &amp; Buyer Escrow Checklist</h2>
        <p className="text-sm text-slate-700 leading-relaxed">
          Reserve specialists group percent-funded ratios into three practical bands. Below <strong>30%</strong> (weak), the association faces a high risk of special assessments or deferred structural repairs when roofs, elevators, or parking decks reach end of life. Between <strong>30% and 70%</strong> (fair), routine replacements are generally covered, but back-to-back emergencies can force a steep dues hike. Above <strong>70%</strong> (strong), cash reserves cushion inflation shocks and keep monthly assessments predictable.
        </p>
        <ul className="list-disc pl-5 text-sm text-slate-700 space-y-1.5">
          <li><strong>Verify the study date:</strong> Ask escrow for the latest full reserve study and confirm the remaining useful life (RUL) table was updated within the past 3 years.</li>
          <li><strong>Check bank balances vs. baseline:</strong> Compare the stated ending reserve balance against actual audited bank statements, not just budgeted transfers.</li>
          <li><strong>Watch pending litigation &amp; insurance deductibles:</strong> A single high-deductible storm or structural claim can wipe out 10%–20% of reserves overnight.</li>
          <li><strong>Confirm state funding rules:</strong> States like Florida and California impose stricter structural reserve (SIRS) and disclosure requirements for multi-story buildings.</li>
        </ul>
      </section>

      <section className="brief-card p-6 sm:p-8 space-y-4">
        <h2 className="text-xl font-extrabold text-[#0f2747]">When to Consult a Licensed Professional</h2>
        <ul className="list-disc pl-5 text-sm text-slate-700 space-y-1.5">
          <li>Reserve funding drops below <strong>30%</strong> or major structural items are due within 3 years.</li>
          <li>The board proposes a special assessment exceeding your state’s member-vote threshold (e.g., 5% in CA).</li>
          <li>Prepare your most recent reserve study, annual budget, bank statements, and recorded CC&amp;Rs before engaging a Reserve Specialist (RS), PE, or HOA attorney.</li>
        </ul>
      </section>

      <section className="brief-card p-6 sm:p-8 space-y-4">
        <h2 className="text-xl font-extrabold text-[#0f2747]">Frequently Asked Questions</h2>
        <div className="divide-y divide-slate-200">
          {FAQS.map((f) => (
            <div key={f.q} className="py-3">
              <h3 className="font-bold text-[#0f2747] text-sm sm:text-base">{f.q}</h3>
              <p className="text-slate-600 text-xs sm:text-sm mt-1">{f.a}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
