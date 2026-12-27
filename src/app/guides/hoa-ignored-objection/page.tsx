import type { Metadata } from 'next';
import Link from 'next/link';
import { JsonLd, articleJsonLd, breadcrumbJsonLd, faqJsonLd } from '@/components/JsonLd';
import TableExitCaptureStrip from '@/components/TableExitCaptureStrip';
import HoaIgnoredObjectionClient from './HoaIgnoredObjectionClient';

export const metadata: Metadata = {
  title: 'HOA Ignored Objection Guide (2026–2027)',
  description:
    'What to do when your HOA board ignores your hearing objection or statutory records request: file with the State Ombudsman/DBPR, calculate $50/day statutory penalties, and build your recall or Small Claims binder.',
  alternates: { canonical: '/guides/hoa-ignored-objection/' }
};

const FAQS = [
  {
    q: 'What happens when an HOA board ignores a statutory records inspection request?',
    a: 'Under state HOA statutes such as Florida § 720.303(5) ($50/day up to 10 days) and California Civil Code § 5235 (up to $500 civil penalty per denial plus attorney fees), willful failure to produce official records within 10 business days triggers automatic statutory damages and regulatory enforcement.'
  },
  {
    q: 'Can an HOA collect fines or late fees if they ignored my timely hearing objection?',
    a: 'No. Across virtually all 50 states (including FL § 720.305, TX Prop. Code § 209.007, and CA Civ. Code § 5855), a fine cannot be levied or posted to your ledger unless the board or an independent fining committee holds a properly noticed hearing.'
  },
  {
    q: 'Should I file in Small Claims Court or demand Internal Dispute Resolution (IDR) first?',
    a: 'In states like California (Civ. Code § 5900), you should serve a written IDR/ADR demand first because the association cannot refuse IDR without violating statute. If the board still ignores you, your certified IDR demand becomes Exhibit A in Small Claims Court or a State Ombudsman complaint.'
  }
];

export default function HoaIgnoredObjectionPage() {
  return (
    <div className="container-exec py-10 space-y-8">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', url: '/' },
          { name: 'Defense Guides', url: '/guides/' },
          { name: 'HOA Ignored Objection', url: '/guides/hoa-ignored-objection/' }
        ])}
      />
      <JsonLd data={faqJsonLd(FAQS)} />
      <JsonLd
        data={articleJsonLd({
          headline: 'What to Do When Your HOA Ignores Your Written Objection',
          description: 'Step-by-step statutory escalation protocol when an HOA board ignores a timely hearing request or written objection.',
          url: '/guides/hoa-ignored-objection/',
          dateModified: '2026-12-13'
        })}
      />

      {/* Header */}
      <div className="space-y-3 border-b border-slate-200 pb-6">
        <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
          <span className="px-2.5 py-0.5 rounded-full bg-[#0c2921] text-white font-bold uppercase">
            STEP-2 ESCALATION PLAYBOOK · 2026
          </span>
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-emerald-50 border border-[#059669]/30 text-[#059669] font-bold">
            100% Private · Zero Subscription Trap · vs. $350/hr Attorney
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0c2921] leading-tight">
          3-Step Escalation Roadmap When HOA Board Ignores Your Objection or Records Request
        </h1>
        <p className="text-slate-600 max-w-3xl text-sm sm:text-base leading-relaxed">
          Your HOA board missed its statutory deadline to hold a hearing or produce official records. Follow this 3-step Ombudsman pressure checklist, statutory penalty estimator, and recall/Small Claims evidence binder to force compliance without paying a $350/hr attorney.
        </p>

        {/* Quick-Jump Pills */}
        <nav aria-label="Escalation roadmap sections" className="flex flex-wrap gap-2 pt-2 no-print">
          <a
            href="#step-1-ombudsman"
            className="px-3 py-1.5 rounded-full text-xs font-bold bg-[#0c2921] text-white hover:bg-[#0f332a] transition"
          >
            1. Ombudsman &amp; Regulator ↓
          </a>
          <a
            href="#step-2-estimator"
            className="px-3 py-1.5 rounded-full text-xs font-bold bg-white border border-slate-300 text-[#0c2921] hover:border-[#0c2921] transition"
          >
            2. Records Penalty Estimator ↓
          </a>
          <a
            href="#step-3-binder"
            className="px-3 py-1.5 rounded-full text-xs font-bold bg-white border border-slate-300 text-[#0c2921] hover:border-[#0c2921] transition"
          >
            3. Recall / Court Binder ↓
          </a>
        </nav>
      </div>

      {/* Interactive 3-Step Escalation Client */}
      <HoaIgnoredObjectionClient />

      {/* Email Checklist Strip */}
      <TableExitCaptureStrip
        label="Email yourself this Step-2 HOA Escalation & Statutory Records Checklist →"
        calculationType="hoa_ignored_objection_escalation"
        summaryData="3-Step HOA Escalation Roadmap: State Ombudsman/DBPR Complaint, Statutory Records Penalty Estimator ($50/day FL, $500 CA), and Board Recall / Small Claims Evidence Binder."
      />

      {/* FAQ Section */}
      <section className="brief-card p-6 sm:p-8 space-y-4">
        <div className="text-xs font-mono uppercase tracking-widest text-[#c8a24a] font-bold">
          ESCALATION FREQUENTLY ASKED QUESTIONS
        </div>
        <h2 className="text-xl font-extrabold text-[#0c2921]">
          Common Questions When an HOA Board Stonewalls Homeowners
        </h2>
        <div className="divide-y divide-slate-100">
          {FAQS.map((f, idx) => (
            <div key={idx} className="py-4 first:pt-2 last:pb-0 space-y-1.5">
              <h3 className="text-sm font-extrabold text-[#0c2921]">{f.q}</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>
        <div className="pt-4 border-t border-slate-100 space-y-2 text-xs text-slate-600">
          <div className="font-bold text-slate-800">Official State Statutory Sources</div>
          <ul className="list-disc pl-5 space-y-1">
            <li>
              <a href="https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0700-0799/0720/0720.html" target="_blank" rel="noopener noreferrer" className="underline hover:text-slate-900">
                Florida Legislature — Chapter 720 (Homeowners&apos; Associations)
              </a>
            </li>
            <li>
              <a href="https://leginfo.legislature.ca.gov/faces/codes_displayexpandedbranch.xhtml?tocCode=CIV&division=4.&title=&part=5.&chapter=&article=" target="_blank" rel="noopener noreferrer" className="underline hover:text-slate-900">
                California Legislative Information — Davis-Stirling Common Interest Development Act (Civ. Code § 4000 et seq.)
              </a>
            </li>
            <li>
              <a href="https://www.usa.gov/housing-complaints" target="_blank" rel="noopener noreferrer" className="underline hover:text-slate-900">
                USA.gov — Housing Complaints and Consumer Protection Resources
              </a>
            </li>
          </ul>
        </div>
        <div className="pt-4 border-t border-slate-100 flex flex-wrap gap-3 text-xs font-bold">
          <Link href="/calculators/hoa-fine-compliance/" className="text-[#059669] hover:underline">
            Run HOA Fine Compliance Audit →
          </Link>
          <Link href="/states/" className="text-[#0c2921] hover:underline">
            Verify Your State&apos;s HOA Statute →
          </Link>
          <Link href="/guides/" className="text-slate-600 hover:underline">
            ← All HOA Defense Guides
          </Link>
        </div>
      </section>
    </div>
  );
}
