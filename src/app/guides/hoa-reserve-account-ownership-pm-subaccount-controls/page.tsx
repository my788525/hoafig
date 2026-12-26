import type { Metadata } from 'next';
import Link from 'next/link';
import { JsonLd, articleJsonLd, breadcrumbJsonLd, faqJsonLd } from '@/components/JsonLd';
import { CiteThisPage } from '@/components/CiteThisPage';

export const metadata: Metadata = {
  title: 'HOA Reserve Account Ownership & Property Manager Sub-Account Controls (2026) | HOAFig',
  description:
    'Should an HOA move operating and reserve funds into a property manager sub-account? Review FDIC $250,000 pass-through limits, CAI fiduciary standards, and dual-signature controls.',
  alternates: { canonical: '/guides/hoa-reserve-account-ownership-pm-subaccount-controls/' },
};

const FAQS = [
  {
    q: 'Should an HOA move its reserve account into a property manager’s custodial sub-account?',
    a: 'Generally no. Best-practice fiduciary standards (including Community Associations Institute [CAI] guidelines and state statutes such as California Civil Code § 5380 and Florida § 720.303) require association operating and reserve funds to be held in segregated accounts titled directly in the HOA’s legal name and EIN—never commingled in a management company’s master operating account.',
  },
  {
    q: 'How does FDIC $250,000 insurance apply if a management company holds HOA funds?',
    a: 'Under FDIC 12 CFR § 330.14 pass-through rules, funds held by a custodian are only insured up to $250,000 per association per bank if the bank’s records explicitly reflect the fiduciary relationship and the HOA’s ownership interest. Commingled or improperly titled sub-accounts risk losing pass-through coverage.',
  },
  {
    q: 'What internal controls should an HOA board require for reserve transfers?',
    a: 'Require dual-signature board authorization for all reserve withdrawals (e.g., two board officers, or one officer plus treasurer), read-only online banking access for all directors, and monthly bank statements delivered directly from the bank to the board.',
  },
];

export default function HoaReserveAccountOwnershipPage() {
  const url = 'https://hoafig.com/guides/hoa-reserve-account-ownership-pm-subaccount-controls/';
  return (
    <main className="max-w-4xl mx-auto px-4 py-8">
      <JsonLd
        data={[
          articleJsonLd({
            headline: metadata.title as string,
            description: metadata.description as string,
            url,
            datePublished: '2026-12-18',
            dateModified: '2026-12-18',
          }),
          breadcrumbJsonLd([
            { name: 'Home', url: 'https://hoafig.com/' },
            { name: 'Guides', url: 'https://hoafig.com/guides/' },
            { name: 'HOA Reserve Account Ownership & PM Controls', url },
          ]),
          faqJsonLd(FAQS),
        ]}
      />

      <nav className="text-sm text-slate-600 mb-4">
        <Link href="/" className="hover:underline">Home</Link> / <Link href="/guides/" className="hover:underline">Guides</Link> / <span>HOA Reserve Account Ownership</span>
      </nav>

      <h1 className="text-3xl font-bold text-slate-900 mb-3">
        HOA Reserve Account Ownership &amp; Property Manager Sub-Account Controls (2026)
      </h1>
      <p className="text-xs text-slate-500 mb-4">
        Updated: December 18, 2026 · Sources: FDIC 12 CFR § 330.14, CAI Fiduciary Guidelines &amp; State HOA Statutes
      </p>

      <div className="bg-blue-50 border-l-4 border-blue-600 p-4 rounded-r mb-6">
        <p className="text-sm font-semibold text-blue-900 mb-1">Direct Answer</p>
        <p className="text-sm text-slate-800">
          An HOA board should <strong>never surrender direct legal title or EIN ownership</strong> of its operating or reserve accounts to a property management company’s sub-account. Keep accounts titled in the HOA’s name, enforce <strong>dual-signature board approval</strong> for reserve transfers, and verify <strong>FDIC $250,000</strong> pass-through coverage per bank.
        </p>
      </div>

      <section className="mb-8">
        <h2 className="text-xl font-bold text-slate-900 mb-3">Board Fiduciary Self-Audit Checklist</h2>
        <ul className="list-disc pl-5 space-y-2 text-sm text-slate-700">
          <li><strong>Account Titling &amp; EIN:</strong> Confirm every operating and reserve account is titled in the HOA’s exact legal corporate name and Federal EIN—not the management company’s EIN.</li>
          <li><strong>Segregated Reserves:</strong> Verify reserve funds are physically separated from operating cash (prohibited from commingling under state laws like CA Civ. Code § 5380 and FL § 720.303).</li>
          <li><strong>Dual-Signature Controls:</strong> Require two board officer signatures (e.g., President + Treasurer) for any reserve transfer or check above $1,000–$2,500.</li>
          <li><strong>Direct Bank Access:</strong> Maintain independent read-only online banking credentials for at least two board directors so statements are never filtered solely through the property manager.</li>
          <li><strong>Fidelity Bond / Crime Insurance:</strong> Confirm the HOA carries a fidelity bond covering 100% of reserve balances plus 3 months of operating assessments.</li>
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-bold text-slate-900 mb-3">Frequently Asked Questions</h2>
        <div className="space-y-3">
          {FAQS.map((f) => (
            <details key={f.q} className="border border-slate-200 rounded-lg p-3">
              <summary className="font-medium text-slate-900 cursor-pointer">{f.q}</summary>
              <p className="text-sm text-slate-700 mt-2">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <CiteThisPage
        siteName="HOAFig"
        pageTitle="HOA Reserve Account Ownership & Property Manager Sub-Account Controls"
        canonicalUrl={url}
        updatedDate="December 26, 2026"
        yearLabel="2026–2027"
        sources={[
          { label: 'eCFR — 12 CFR § 330.14 (FDIC Pass-Through Deposit Insurance)', url: 'https://www.ecfr.gov/current/title-12/chapter-III/subchapter-B/part-330/section-330.14' },
          { label: 'California Civil Code § 5380 — Managing Agent Trust Fund Handling', url: 'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=5380' },
          { label: 'Florida Statutes § 720.303 — Association Powers and Duties', url: 'https://www.leg.state.fl.us/statutes/' },
        ]}
      />
    </main>
  );
}
