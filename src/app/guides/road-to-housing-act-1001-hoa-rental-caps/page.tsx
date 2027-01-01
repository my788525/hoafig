import type { Metadata } from 'next';
import Link from 'next/link';
import { JsonLd, articleJsonLd, breadcrumbJsonLd, faqJsonLd } from '@/components/JsonLd';
import { CiteThisPage } from '@/components/CiteThisPage';
import InvestorCapSelfCheck from './InvestorCapSelfCheck';

const URL = 'https://hoafig.com/guides/road-to-housing-act-1001-hoa-rental-caps/';

export const metadata: Metadata = {
  title: 'ROAD to Housing Act Section 1001 & HOA Rental Caps (Proposed Rule) | HOAFig',
  description:
    'Objective review of the U.S. Treasury Section 1001 proposed rule framework on large institutional single-family home purchases and what it may mean for HOA rental caps, investor caps, and owner-occupancy governance.',
  alternates: { canonical: '/guides/road-to-housing-act-1001-hoa-rental-caps/' },
};

const FAQS = [
  {
    q: 'Is the ROAD to Housing Act Section 1001 institutional investor restriction currently in effect?',
    a: 'No. As of January 2027, the U.S. Treasury framework under Section 1001 of the ROAD to Housing Act is a proposed rule pending final rulemaking. It is not a blanket, fully effective ban, and final eligibility definitions or thresholds remain subject to the official rulemaking process.',
  },
  {
    q: 'Does Section 1001 automatically rewrite an HOA’s CC&Rs or rental cap?',
    a: 'No. Federal rulemaking addressing institutional bulk purchases operates separately from private HOA covenants. Associations must still follow their recorded CC&Rs, governing amendment procedures, and applicable state HOA statutes when adopting or enforcing a rental or investor cap.',
  },
  {
    q: 'Why do HOA boards watch owner-occupancy ratios alongside investor-cap proposals?',
    a: 'High investor concentration can affect community governance quorum, FHA/Fannie Mae/Freddie Mac warrantability reviews for condominiums, and property insurance underwriting. Boards track leasing shares independently of federal investor rulemaking.',
  },
];

export default function RoadToHousingSection1001Page() {
  return (
    <main className="container-exec py-10 max-w-4xl mx-auto space-y-8">
      <JsonLd
        data={[
          articleJsonLd({
            headline: 'ROAD to Housing Act Section 1001 & HOA Rental Caps (Proposed Rule)',
            description: metadata.description as string,
            url: URL,
            datePublished: '2027-01-01',
            dateModified: '2027-01-01',
          }),
          breadcrumbJsonLd([
            { name: 'Home', url: 'https://hoafig.com/' },
            { name: 'Guides', url: 'https://hoafig.com/guides/' },
            { name: 'ROAD to Housing Act Section 1001 & HOA Rental Caps', url: URL },
          ]),
          faqJsonLd(FAQS),
        ]}
      />

      <nav className="text-xs sm:text-sm text-slate-600">
        <Link href="/" className="hover:underline">Home</Link> /{' '}
        <Link href="/guides/" className="hover:underline">Guides</Link> /{' '}
        <span className="text-slate-900 font-medium">ROAD to Housing Act Section 1001</span>
      </nav>

      <header className="space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider bg-amber-100 text-amber-900 border border-amber-300">
          Proposed Rule / Pending Final Rulemaking
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-[#0f2747] leading-tight">
          Section 1001 of the ROAD to Housing Act &amp; HOA Rental Caps
        </h1>
        <p className="text-xs text-slate-500">
          Updated: January 1, 2027 · Status: Pending Final Rulemaking · Source: U.S. Department of the Treasury (treasury.gov)
        </p>
      </header>

      <div className="rounded-xl border-l-4 border-amber-500 bg-amber-50 p-4 sm:p-5 text-sm text-slate-800 leading-relaxed space-y-1.5">
        <p className="font-extrabold text-amber-950">Compliance Notice: Not a Final Ban</p>
        <p>
          The U.S. Treasury framework for Section 1001 of the ROAD to Housing Act is currently a{' '}
          <strong>Proposed Rule / Pending Final Rulemaking</strong>. Do not treat it as an enacted, nationwide prohibition on
          single-family rentals, and do not rely on unconfirmed unit-count thresholds until final regulations are published on{' '}
          <a
            href="https://home.treasury.gov/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#0f2747] font-semibold underline underline-offset-2"
          >
            treasury.gov
          </a>
          .
        </p>
      </div>

      <section className="space-y-3 text-sm sm:text-base text-slate-700 leading-relaxed">
        <h2 className="text-xl font-extrabold text-[#0f2747]">What the Proposed Framework Covers</h2>
        <p>
          Treasury&apos;s Section 1001 framework focuses on limiting bulk acquisitions of single-family homes by large
          institutional investors. Final definitions—such as which entities qualify as institutional investors, how exemptions
          operate, and exact reporting or holding standards—are determined through the federal rulemaking process rather than
          preliminary announcements.
        </p>
        <p>
          For homeowners and HOA boards, the immediate question is practical: whether federal scrutiny of institutional buyers
          changes local rental cap votes, existing leasing rules, or owner-occupancy benchmarks. In the short term, private HOA
          governance remains governed by recorded CC&amp;Rs and state property law.
        </p>
      </section>

      <section className="overflow-x-auto">
        <table className="w-full text-sm border border-slate-200 rounded-xl overflow-hidden bg-white">
          <thead className="bg-[#0f2747] text-white text-left">
            <tr>
              <th className="p-3 sm:p-4 font-bold">Governance Topic</th>
              <th className="p-3 sm:p-4 font-bold">Current Legal Authority</th>
              <th className="p-3 sm:p-4 font-bold">Potential Section 1001 Interaction</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 text-slate-700">
            <tr>
              <td className="p-3 sm:p-4 font-semibold text-slate-900">HOA Rental Cap / Investor Cap Votes</td>
              <td className="p-3 sm:p-4">Recorded CC&amp;Rs and state voting thresholds (often majority or supermajority).</td>
              <td className="p-3 sm:p-4">May raise owner interest in prospective caps, but does not waive amendment votes.</td>
            </tr>
            <tr className="bg-slate-50/60">
              <td className="p-3 sm:p-4 font-semibold text-slate-900">Existing Owner Grandfathering</td>
              <td className="p-3 sm:p-4">State HOA statutes (for example, protecting owners who bought before a cap passed).</td>
              <td className="p-3 sm:p-4">Unchanged unless final federal rule or state legislation says otherwise.</td>
            </tr>
            <tr>
              <td className="p-3 sm:p-4 font-semibold text-slate-900">Owner-Occupancy Ratios</td>
              <td className="p-3 sm:p-4">Association leasing logs, insurance underwriting, and lender project reviews.</td>
              <td className="p-3 sm:p-4">If bulk purchases slow once finalized, ratios may stabilize over time.</td>
            </tr>
          </tbody>
        </table>
      </section>

      <InvestorCapSelfCheck />

      <section className="space-y-3 text-sm sm:text-base text-slate-700 leading-relaxed">
        <h2 className="text-xl font-extrabold text-[#0f2747]">Practical Steps for Boards and Owners</h2>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong>Audit existing CC&amp;R definitions:</strong> Confirm whether your governing documents distinguish between
            individual landlords and entity-owned bulk rentals before proposing amendments.
          </li>
          <li>
            <strong>Verify state preemption:</strong> Several states restrict retroactive rental caps or require explicit
            exceptions for hardship and family transfers. Check your state code before scheduling a membership vote.
          </li>
          <li>
            <strong>Wait for the final rule text:</strong> Avoid citing draft summaries or unverified threshold numbers in
            official board notices, meeting minutes, or legal demand letters.
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-extrabold text-[#0f2747]">Frequently Asked Questions</h2>
        <div className="space-y-3">
          {FAQS.map((f) => (
            <details key={f.q} className="brief-card p-4">
              <summary className="font-bold text-slate-900 cursor-pointer text-sm sm:text-base">{f.q}</summary>
              <p className="text-sm text-slate-700 mt-2 leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <CiteThisPage
        siteName="HOAFig"
        pageTitle="ROAD to Housing Act Section 1001 & HOA Rental Caps (Proposed Rule)"
        canonicalUrl={URL}
        updatedDate="January 1, 2027"
        yearLabel="2027"
        sources={[
          {
            label: 'U.S. Department of the Treasury — Official Releases & Rulemaking',
            url: 'https://home.treasury.gov/',
          },
        ]}
      />
    </main>
  );
}
