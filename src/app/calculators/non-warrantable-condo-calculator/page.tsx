import type { Metadata } from 'next';
import Link from 'next/link';
import NonWarrantableCondoClient from './NonWarrantableCondoClient';
import StatutoryAuditStamp from '@/components/StatutoryAuditStamp';
import {
  JsonLd,
  webApplicationJsonLd,
  articleJsonLd,
  breadcrumbJsonLd,
  faqJsonLd
} from '@/components/JsonLd';

export const metadata: Metadata = {
  title: 'Non-Warrantable Condo Calculator (2026) | Loan & Resale Cost',
  description:
    'Estimate 2026 non-warrantable condo portfolio loan rate penalties, 10% HOA reserve gaps, special assessment share, and cash-buyer resale discounts using FHFA & Fannie Mae guidelines.',
  alternates: { canonical: '/calculators/non-warrantable-condo-calculator/' }
};

const EDITORIAL_TEAM = {
  '@type': 'Organization' as const,
  name: 'HOAFig Editorial & Data Team',
  url: 'https://hoafig.com/about/'
};

const OFFICIAL_SOURCES = [
  {
    label: 'FHFA — Federal Housing Finance Agency (Enterprise Condo & Reserve Oversight)',
    url: 'https://www.fhfa.gov/',
    tag: 'Federal FHFA (.gov)'
  },
  {
    label: 'Fannie Mae Selling Guide B4-2.1 — Condo Project Eligibility & 10% Reserve Requirement',
    url: 'https://selling-guide.fanniemae.com/',
    tag: 'Fannie Mae'
  },
  {
    label: 'Freddie Mac Single-Family Seller/Servicer Guide — Condominium Project Requirements',
    url: 'https://guide.freddiemac.com/',
    tag: 'Freddie Mac'
  },
  {
    label: 'HUD / FHA Handbook 4000.1 — Condominium Project Approval & 10% Reserve Standard',
    url: 'https://www.hud.gov/program_offices/housing/sfh/hcc',
    tag: 'Federal HUD (.gov)'
  },
  {
    label: 'Florida Legislature — Fla. Stat. § 718.112 (SIRS Structural Reserve Mandate Case Study)',
    url: 'https://www.leg.state.fl.us/statutes/',
    tag: 'FL Statute (.gov)'
  }
];

const FAQS = [
  {
    q: 'What makes a condo non-warrantable under 2026 Fannie Mae and Freddie Mac rules?',
    a: 'A condo project becomes non-warrantable when it fails one or more agency guidelines—most commonly budgeting less than 10% of annual assessments to reserves (without a justifying reserve study), having unresolved critical structural or deferred maintenance repairs, >15% unit delinquency (60+ days), active structural litigation, >35% commercial space, or high single-entity ownership concentration.'
  },
  {
    q: 'How much higher are non-warrantable condo mortgage rates?',
    a: 'Portfolio and non-QM condo loans typically carry a rate premium of about 1.25% to 2.50% above conforming 30-year fixed rates, alongside stricter down-payment requirements (often 20%–30%) and higher reserve cash requirements.'
  },
  {
    q: 'Why do non-warrantable condos sell at a discount to cash buyers?',
    a: 'When conventional buyers cannot secure Fannie Mae, Freddie Mac, or FHA financing, the buyer pool shrinks to all-cash investors and portfolio borrowers. Those buyers factor in higher borrowing costs, potential special assessments, and resale illiquidity—frequently negotiating 10% to 25%+ below comparable warrantable units.'
  },
  {
    q: 'Is Florida the only state affected by non-warrantable condo rules?',
    a: 'No. Fannie Mae, Freddie Mac, and FHA guidelines apply nationwide across all 50 states. Florida is a high-visibility case study because post-Surfside legislation (Fla. Stat. § 718.112) mandated Structural Integrity Reserve Studies (SIRS) and barred waiving structural reserves, surfacing underfunded buildings faster.'
  }
];

export default function NonWarrantableCondoPage() {
  return (
    <div className="container-exec py-10 space-y-8">
      <JsonLd
        data={[
          webApplicationJsonLd({
            name: 'Non-Warrantable Condo Loan & Resale Discount Calculator',
            description:
              'Calculate monthly payment differences between conforming and portfolio loans, 10% reserve gaps, special assessment share, and estimated cash-buyer discounts.',
            url: '/calculators/non-warrantable-condo-calculator/',
            datePublished: '2026-12-23',
            dateModified: '2026-12-23',
            author: EDITORIAL_TEAM as never,
            citation: OFFICIAL_SOURCES.map((s) => s.url)
          }),
          articleJsonLd({
            headline: 'Non-Warrantable Condo Calculator (2026): Loan Penalty & Resale Discount',
            description:
              'Estimate the real financial cost when an HOA fails Fannie Mae, Freddie Mac, or FHA warrantability checks.',
            url: '/calculators/non-warrantable-condo-calculator/',
            datePublished: '2026-12-23',
            dateModified: '2026-12-23',
            author: EDITORIAL_TEAM as never
          }),
          breadcrumbJsonLd([
            { name: 'Home', url: '/' },
            { name: 'Calculators', url: '/calculators/' },
            { name: 'Non-Warrantable Condo Calculator', url: '/calculators/non-warrantable-condo-calculator/' }
          ]),
          faqJsonLd(FAQS)
        ]}
      />

      {/* Breadcrumb */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
          <Link href="/" className="hover:text-[#0f2747]">Home</Link>
          <span>/</span>
          <Link href="/calculators/" className="hover:text-[#0f2747]">Calculators</Link>
          <span>/</span>
          <span className="text-[#0f2747]">Non-Warrantable Condo Calculator</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0f2747] leading-tight">
          Non-Warrantable Condo Calculator (2026): Loan Penalty &amp; Resale Discount
        </h1>

        <p className="text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
          If a condo HOA fails Fannie Mae, Freddie Mac, or FHA warrantability rules—most often from underfunded reserves,
          deferred repairs, or pending special assessments—conventional mortgages dry up. Estimate your monthly portfolio
          loan penalty, 10% reserve shortfall, and realistic all-cash resale discount below.
        </p>

        {/* Honest Byline + Visible Updated Date */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-600 pt-1">
          <span>
            By <strong className="text-[#0f2747]">HOAFig Editorial &amp; Data Team</strong> (Independent research — not
            licensed attorneys or mortgage underwriters)
          </span>
          <span className="text-slate-300">|</span>
          <span>
            Updated: <strong className="text-[#0c2921]">Dec 23, 2026</strong>
          </span>
        </div>
      </div>

      <StatutoryAuditStamp />

      {/* Interactive Calculator (Above the fold on desktop / top of mobile) */}
      <NonWarrantableCondoClient />

      {/* Direct Answer + Comparison Table */}
      <section className="brief-card p-6 sm:p-8 space-y-5">
        <h2 className="text-xl font-extrabold text-[#0f2747]">
          2026 Warrantable vs. Non-Warrantable vs. All-Cash Resale Comparison
        </h2>
        <p className="text-sm text-slate-700 leading-relaxed">
          Nationwide agency standards require condo associations to budget at least <strong>10% of annual assessments</strong>{' '}
          toward reserves (or supply a recent, compliant reserve study) and address critical structural or safety repairs.
          Check your unit&apos;s per-unit capital call first with our{' '}
          <Link href="/calculators/special-assessment-calculator/" className="font-semibold text-[#0f2747] underline">
            Special Assessment &amp; Reserve Shortfall Calculator
          </Link>
          , or audit board fee notices using the{' '}
          <Link href="/calculators/hoa-fine-compliance/" className="font-semibold text-[#0f2747] underline">
            HOA Fine Compliance Checker
          </Link>
          .
        </p>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-wider text-slate-600">
                <th className="py-2.5 px-3 font-bold">Factor</th>
                <th className="py-2.5 px-3 font-bold">Warrantable Condo</th>
                <th className="py-2.5 px-3 font-bold">Non-Warrantable (Portfolio)</th>
                <th className="py-2.5 px-3 font-bold">All-Cash Buyer Market</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              <tr>
                <td className="py-2.5 px-3 font-semibold">Typical Down Payment</td>
                <td className="py-2.5 px-3">3%–20%</td>
                <td className="py-2.5 px-3">20%–30%</td>
                <td className="py-2.5 px-3">100% cash</td>
              </tr>
              <tr>
                <td className="py-2.5 px-3 font-semibold">Rate Spread vs. Conforming</td>
                <td className="py-2.5 px-3">Baseline (0%)</td>
                <td className="py-2.5 px-3">+1.25% to +2.50% typical</td>
                <td className="py-2.5 px-3">N/A (price discount instead)</td>
              </tr>
              <tr>
                <td className="py-2.5 px-3 font-semibold">Reserve Requirement</td>
                <td className="py-2.5 px-3">10% annual budget or study</td>
                <td className="py-2.5 px-3">Case-by-case lender exception</td>
                <td className="py-2.5 px-3">Buyer prices in shortfall</td>
              </tr>
              <tr>
                <td className="py-2.5 px-3 font-semibold">Resale Liquidity Impact</td>
                <td className="py-2.5 px-3">Full retail buyer pool</td>
                <td className="py-2.5 px-3">Narrowed pool (longer DOM)</td>
                <td className="py-2.5 px-3">Est. 10%–25%+ discount</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* FAQs */}
      <section className="brief-card p-6 sm:p-8 space-y-5">
        <h2 className="text-xl font-extrabold text-[#0f2747]">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {FAQS.map((item) => (
            <div key={item.q} className="border-b border-slate-100 pb-4 last:border-b-0 last:pb-0">
              <h3 className="text-sm sm:text-base font-extrabold text-[#0f2747]">{item.q}</h3>
              <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Official Sources */}
      <section className="brief-card p-6 sm:p-8 space-y-4">
        <h2 className="text-lg font-extrabold text-[#0f2747]">Official &amp; Regulatory Sources</h2>
        <ul className="space-y-2 text-sm">
          {OFFICIAL_SOURCES.map((src) => (
            <li key={src.url} className="flex flex-wrap items-baseline gap-2">
              <span className="inline-block px-2 py-0.5 rounded bg-slate-100 text-[11px] font-bold text-slate-600">
                {src.tag}
              </span>
              <a
                href={src.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#0f2747] hover:underline font-medium"
              >
                {src.label}
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
