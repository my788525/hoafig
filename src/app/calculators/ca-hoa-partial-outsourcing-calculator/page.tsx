import type { Metadata } from 'next';
import Link from 'next/link';
import CaHoaOutsourcingClient from './CaHoaOutsourcingClient';
import { JsonLd, webApplicationJsonLd, breadcrumbJsonLd, faqJsonLd } from '@/components/JsonLd';

export const metadata: Metadata = {
  title: 'California Small HOA Partial Outsourcing vs. Full-Service Calculator (2026)',
  description:
    'Compare self-managed accounting, partial operations outsourcing, and full-service management costs for small California condo HOAs under Davis-Stirling Civil Code §§ 5300, 5500, and 5550.',
  alternates: { canonical: '/calculators/ca-hoa-partial-outsourcing-calculator/' }
};

const FAQS = [
  {
    q: 'Can an 8-unit California condo HOA legally remain self-managed while outsourcing only accounting and vendor coordination?',
    a: 'Yes. The Davis-Stirling Common Interest Development Act does not require a small HOA to hire a full-service management company. Volunteer boards may outsource bookkeeping, dues collection, or vendor dispatch while retaining governance, provided the board still satisfies statutory duties under Cal. Civ. Code §§ 5300, 5500, and 5550.'
  },
  {
    q: 'What does California Civil Code § 5500 require even when an HOA uses partial outsourcing?',
    a: 'Under Cal. Civ. Code § 5500, the board must review the association’s operating and reserve bank statements, reconciliations, and income/expense ledgers at least quarterly. Outsourcing bookkeeping does not eliminate the board’s duty to sign off on those reconciliations.'
  },
  {
    q: 'How much does partial operations outsourcing typically save compared to full-service management?',
    a: 'For an 8-unit California condo association, full-service management minimums often run $115 to $165 per unit per month ($920–$1,320/month total). Partial financial and vendor-management outsourcing typically costs $45 to $75 per unit per month, saving roughly $5,000 to $8,500 annually.'
  },
  {
    q: 'Does partial outsourcing cover the triennial reserve study under Cal. Civ. Code § 5550?',
    a: 'Usually no. A § 5550 reserve study and visual inspection must be performed by a qualified reserve specialist or engineer every three years, with annual updates. Partial operations vendors typically coordinate the bid rather than authoring the study.'
  }
];

const ARTICLE_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'California Small HOA Partial Outsourcing vs. Full-Service Cost Calculator & Davis-Stirling Guide',
  description:
    'Cost comparison calculator and Davis-Stirling financial compliance baseline for small self-managed California condo HOAs evaluating partial operations outsourcing.',
  datePublished: '2026-12-16',
  dateModified: '2026-12-21',
  author: {
    '@type': 'Organization',
    name: 'HOAFig Community Governance & Statutory Research Board',
    url: 'https://hoafig.com/editorial-policy/'
  },
  publisher: {
    '@type': 'Organization',
    name: 'HOAFig',
    url: 'https://hoafig.com'
  },
  mainEntityOfPage: 'https://hoafig.com/calculators/ca-hoa-partial-outsourcing-calculator/'
};

export default function CaHoaPartialOutsourcingPage() {
  return (
    <div className="container-exec py-6 sm:py-10 space-y-6 sm:space-y-8">
      <JsonLd
        data={webApplicationJsonLd({
          name: 'California Small HOA Partial Outsourcing Cost Calculator',
          description:
            'Compare per-unit monthly management fees, annual savings, and Davis-Stirling financial compliance baselines for small California condo HOAs.',
          url: '/calculators/ca-hoa-partial-outsourcing-calculator/',
          citation: [
            'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=5300.',
            'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=5500.',
            'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=5550.'
          ]
        })}
      />
      <JsonLd data={ARTICLE_JSON_LD} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', url: '/' },
          { name: 'Calculators', url: '/calculators/' },
          {
            name: 'CA HOA Partial Outsourcing Calculator',
            url: '/calculators/ca-hoa-partial-outsourcing-calculator/'
          }
        ])}
      />
      <JsonLd data={faqJsonLd(FAQS)} />

      {/* Header */}
      <div className="space-y-2.5">
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-500">
          <Link href="/" className="hover:text-[#0f2747]">Home</Link>
          <span>/</span>
          <Link href="/calculators/" className="hover:text-[#0f2747]">Calculators</Link>
          <span>/</span>
          <span className="text-[#0f2747]">CA HOA Partial Outsourcing</span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#0f2747]/10 text-[#0f2747]">
            California Davis-Stirling Act
          </span>
          <span className="text-xs font-semibold text-slate-500">
            Updated: 2026-12-16
          </span>
        </div>

        <h1 className="text-2xl sm:text-4xl font-extrabold text-[#0f2747] tracking-tight leading-tight">
          California Small HOA Partial Outsourcing vs. Full-Service Calculator
        </h1>
      </div>

      {/* 40-60 Word Direct Answer Box */}
      <div className="brief-card p-4 sm:p-5 border-l-4 border-l-[#0f2747] bg-slate-50">
        <p className="text-xs font-extrabold uppercase tracking-wider text-[#0f2747] mb-1">
          Direct Answer
        </p>
        <p className="text-sm text-slate-800 leading-relaxed">
          Small California condo HOAs can legally remain self-governed while outsourcing bookkeeping, dues collection, and vendor dispatch for $45–$75 per unit monthly, saving $5,000–$8,500 annually versus full-service management. Volunteer boards must still complete quarterly financial reviews (Cal. Civ. Code § 5500), annual budget disclosures (§ 5300), and triennial reserve studies (§ 5550).
        </p>
      </div>

      {/* Interactive Calculator */}
      <CaHoaOutsourcingClient />

      {/* Worked Scenario */}
      <section className="brief-card p-4 sm:p-6 space-y-3">
        <h2 className="text-lg sm:text-xl font-extrabold text-[#0f2747]">
          Worked Scenario: 8-Unit California Condo Association
        </h2>
        <p className="text-sm text-slate-700 leading-relaxed">
          Consider an anonymous 8-unit coastal California condominium HOA with $450 average monthly dues ($3,600/month total pool). Volunteer board members spend 12+ hours monthly chasing vendor quotes and reconciling spreadsheets while paying $180/month ($22.50/unit) for basic tax and accounting software.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500">
                <th className="py-2 pr-3 font-bold">Operating Model</th>
                <th className="py-2 px-3 font-bold">Monthly Total</th>
                <th className="py-2 px-3 font-bold">Per-Unit / Mo</th>
                <th className="py-2 pl-3 font-bold">Annual Cost</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-800">
              <tr>
                <td className="py-2 pr-3 font-semibold">Self-Managed (Software + CPA)</td>
                <td className="py-2 px-3">$180</td>
                <td className="py-2 px-3">$22.50</td>
                <td className="py-2 pl-3">$2,160</td>
              </tr>
              <tr className="bg-[#0f2747]/5">
                <td className="py-2 pr-3 font-bold text-[#0f2747]">Partial Operations Outsourcing</td>
                <td className="py-2 px-3 font-bold">$480</td>
                <td className="py-2 px-3 font-bold">$60.00</td>
                <td className="py-2 pl-3 font-bold">$5,760</td>
              </tr>
              <tr>
                <td className="py-2 pr-3 font-semibold">Full-Service Management ($135/unit)</td>
                <td className="py-2 px-3">$1,080</td>
                <td className="py-2 px-3">$135.00</td>
                <td className="py-2 pl-3">$12,960</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-slate-600">
          By selecting partial operations outsourcing at $480/month, the 8-unit board eliminates day-to-day vendor and billing friction while saving <strong>$7,200 per year</strong> compared to a $1,080/month full-service contract.
        </p>
      </section>

      {/* Common Myths vs Official Rules */}
      <section className="brief-card p-4 sm:p-6 space-y-3">
        <h2 className="text-lg sm:text-xl font-extrabold text-[#0f2747]">
          Common Myths vs. Official Davis-Stirling Rules
        </h2>
        <div className="space-y-3 text-sm">
          <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 space-y-1">
            <p className="font-bold text-rose-700">
              Myth: &ldquo;Associations under 10 units are exempt from Davis-Stirling financial disclosures.&rdquo;
            </p>
            <p className="text-slate-700 text-xs sm:text-sm">
              <strong>Official Rule:</strong> California Civil Code §§ 5300, 5500, and 5550 apply to all common interest developments regardless of unit count. Small HOAs must still distribute annual budget reports, review quarterly bank reconciliations, and update reserve studies every three years.
            </p>
          </div>
          <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 space-y-1">
            <p className="font-bold text-rose-700">
              Myth: &ldquo;Hiring a partial bookkeeping vendor transfers legal compliance liability off the board.&rdquo;
            </p>
            <p className="text-slate-700 text-xs sm:text-sm">
              <strong>Official Rule:</strong> Under Cal. Civ. Code § 5500, the board itself must review current reconciliations and bank statements at least quarterly. Vendors can prepare the packet, but board members retain fiduciary oversight.
            </p>
          </div>
          <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 space-y-1">
            <p className="font-bold text-rose-700">
              Myth: &ldquo;Full-service management includes reserve studies and annual tax filings at no extra charge.&rdquo;
            </p>
            <p className="text-slate-700 text-xs sm:text-sm">
              <strong>Official Rule:</strong> Both partial and full-service management agreements typically exclude third-party CPA tax returns, § 5550 reserve studies, and legal counsel retainers, which are billed separately.
            </p>
          </div>
        </div>
      </section>

      {/* When to Consult a Licensed Professional & Preparation Checklist */}
      <section className="brief-card p-4 sm:p-6 space-y-3">
        <h2 className="text-lg sm:text-xl font-extrabold text-[#0f2747]">
          When to Consult a Licensed Professional &amp; Preparation Checklist
        </h2>
        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
          This calculator and compliance guide provide educational estimates only and do not constitute legal, tax, or accounting representation. Consult a California HOA-specialized CPA or Davis-Stirling legal counsel before signing a management contract, amending CC&amp;Rs, or levying a special assessment.
        </p>
        <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-slate-700">
          <li>Gather the last 12 months of operating and reserve bank statements plus current vendor contracts.</li>
          <li>Confirm your most recent Cal. Civ. Code § 5550 reserve study date and percent-funded ratio.</li>
          <li>Verify whether your CC&amp;Rs or bylaws require competitive bids above a specific dollar threshold.</li>
          <li>Request a written scope matrix from any partial-outsourcing vendor separating § 5300/§ 5500 packet prep from emergency after-hours dispatch.</li>
        </ul>
      </section>
    </div>
  );
}
