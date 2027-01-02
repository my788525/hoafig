import type { Metadata } from 'next';
import Link from 'next/link';
import HoaReserveAuditChecklist from '@/components/HoaReserveAuditChecklist';

export const metadata: Metadata = {
  title: 'HOA Special Assessment & Reserve Audit Checklist (2026–2027) | HOAFig',
  description:
    'Audit unexpected HOA special assessments and reserve fund shortfalls across 3 compliance dimensions. Generate a printable written records-inspection demand letter.',
  alternates: {
    canonical: 'https://hoafig.com/guides/hoa-special-assessment-reserve-audit-checklist/',
  },
};

export default function HoaSpecialAssessmentReserveAuditChecklistPage() {
  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <nav aria-label="Breadcrumb" className="text-xs text-slate-500 flex items-center gap-2">
        <Link href="/" className="hover:underline">Home</Link>
        <span>/</span>
        <Link href="/guides/" className="hover:underline">Guides</Link>
        <span>/</span>
        <span className="text-slate-800 font-medium">Special Assessment &amp; Reserve Audit Checklist</span>
      </nav>

      <header className="space-y-3">
        <span className="inline-block rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
          Checklist Guide · Nationwide HOA Compliance · Updated Jan 2027
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
          HOA Special Assessment &amp; Reserve Audit Checklist
        </h1>
        <div className="rounded-xl border border-blue-200 bg-blue-50/70 p-4 text-sm text-slate-800 leading-relaxed">
          <strong className="text-slate-900">Direct Answer:</strong> Before paying a surprise HOA special assessment meant to refill a missing or depleted reserve fund, homeowners should audit three areas: (1) bank-reconciled reserve fund balances and transfers, (2) advance notice and owner-vote compliance under CC&amp;Rs, and (3) statutory records-inspection rights (commonly 10 business days upon written request).
        </div>
      </header>

      <HoaReserveAuditChecklist />

      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4 text-sm text-slate-700 leading-relaxed">
        <h2 className="text-xl font-bold text-slate-900">
          Worked Scenario: $400,000 Reserve Shortfall (~$1,000 Per Homeowner)
        </h2>
        <p>
          Consider a 400-home Florida community facing a sudden <strong>$400,000 reserve shortfall</strong>—roughly <strong>$1,000 per household</strong> in emergency special assessments. Instead of assuming fraud or immediately paying without documentation, owners use the 3-dimension checklist to request 24 months of reconciled bank statements, check registers, and board minutes under the association&apos;s governing documents and state law (e.g., Fla. Stat. § 720.303(5)).
        </p>
        <h3 className="text-base font-bold text-slate-900">Common Myth vs. Official Statutory Rule</h3>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[480px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 font-semibold text-slate-900">
                <th className="p-2.5">Common Homeowner Myth</th>
                <th className="p-2.5">Typical Statutory Reality</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="p-2.5">&ldquo;The board only has to show the annual summary budget.&rdquo;</td>
                <td className="p-2.5">Most HOA statutes require access to underlying invoices, contracts, ledgers, and reconciled bank records upon written request.</td>
              </tr>
              <tr>
                <td className="p-2.5">&ldquo;If the board calls it an emergency, no records are owed.&rdquo;</td>
                <td className="p-2.5">Emergency authority may speed up a levy, but it does not erase homeowner records-inspection rights.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-slate-500">
          Educational compliance tool only, not legal advice. For suspected embezzlement, missing statutory records, or contested liens, consult a licensed community-association attorney in your state and bring your certified-mail records request receipt.
        </p>
      </section>
    </main>
  );
}
