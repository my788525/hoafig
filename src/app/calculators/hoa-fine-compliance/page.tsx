import type { Metadata } from 'next';
import Link from 'next/link';
import HoaFineComplianceClient from './HoaFineComplianceClient';
import StatutoryAuditStamp from '@/components/StatutoryAuditStamp';
import {
  JsonLd,
  webApplicationJsonLd,
  articleJsonLd,
  breadcrumbJsonLd,
  faqJsonLd,
  ELENA_VANCE_PERSON,
  MARCUS_DELGADO_PERSON
} from '@/components/JsonLd';

export const metadata: Metadata = {
  title: 'HOA Fine Compliance & Statutory Cap Checker (2026–2027)',
  description:
    'Audit any HOA fine, daily penalty, late-fee stacking, or hearing notice against 2026–2027 state statutory caps (CA § 5850, FL § 720.305, TX Ch. 209, MN 2027 $100 cap).',
  alternates: { canonical: '/calculators/hoa-fine-compliance/' }
};

const FINE_SOURCES = [
  {
    label: 'California Legislative Information — Cal. Civ. Code §§ 5850 & 5855 ($100 Cap & 10-Day Hearing Notice)',
    url: 'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=5850.',
    tag: 'CA Statute (.gov)'
  },
  {
    label: 'Florida Legislature — Fla. Stat. § 720.305 ($100/Day, $1,000 Cap & 3-Member Independent Committee)',
    url: 'https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0700-0799/0720/Sections/0720.305.html',
    tag: 'FL Statute (.gov)'
  },
  {
    label: 'Texas Legislature — Tex. Prop. Code Ch. 209 (§§ 209.006–.007 Certified Mail & 30-Day Hearing)',
    url: 'https://statutes.capitol.texas.gov/Docs/PR/htm/PR.209.htm',
    tag: 'TX Statute (.gov)'
  },
  {
    label: 'Minnesota Office of the Revisor of Statutes — Minn. Stat. § 515B.3-102 (2027 $100 Fine Cap)',
    url: 'https://www.revisor.mn.gov/statutes/cite/515B.3-102',
    tag: 'MN Statute (.gov)'
  },
  {
    label: 'Consumer Financial Protection Bureau (CFPB) — Debt Collection Validation Notice & Reg F (12 CFR Part 1006)',
    url: 'https://www.consumerfinance.gov/ask-cfpb/what-information-does-a-debt-collector-have-to-give-me-about-the-debt-en-331/',
    tag: 'Federal CFPB (.gov)'
  },
  {
    label: 'Florida DBPR — Division of Condominiums, Timeshares, and Mobile Homes (Compliance & Ombudsman)',
    url: 'https://www2.myfloridalicense.com/condos-timeshares-mobile-homes/',
    tag: 'State Regulator (.gov)'
  }
];

const COMPARISON_ROWS_2027 = [
  {
    jurisdiction: 'California (CA)',
    statute: 'Cal. Civ. Code §§ 5850, 5855',
    capRule: '$100 max per non-health/safety violation; zero late fees or interest on fines',
    dueProcess: '10-day advance written hearing notice + written decision within 15 days',
    effectiveWindow: 'Active 2026–2027 (AB 130)'
  },
  {
    jurisdiction: 'Minnesota (MN)',
    statute: 'Minn. Stat. § 515B.3-102 (HF 1268)',
    capRule: '$100 max single-violation fine (unless majority owner vote, safety, damage, or rental enrichment)',
    dueProcess: 'Written notice + opportunity to be heard; 21-day owner notice for new rules',
    effectiveWindow: 'Effective Jan 1, 2027'
  },
  {
    jurisdiction: 'Florida (FL)',
    statute: 'Fla. Stat. § 720.305(2)',
    capRule: '$100/day up to $1,000 aggregate (unless governing docs state higher); no lien < $1,000',
    dueProcess: '14-day written notice + independent 3-member non-board fining committee',
    effectiveWindow: 'Active 2026–2027 (HB 1203)'
  },
  {
    jurisdiction: 'Texas (TX)',
    statute: 'Tex. Prop. Code §§ 209.006, .0063',
    capRule: 'Posted Fine Policy required (§ 209.0061); strict waterfall puts fines last',
    dueProcess: 'Mandatory Certified Mail + reasonable cure period + 30-day hearing request right',
    effectiveWindow: 'Active 2026–2027'
  },
  {
    jurisdiction: 'Colorado (CO)',
    statute: 'Colo. Rev. Stat. § 38-33.3-209.5',
    capRule: '$500 total fine cap per non-health/safety violation; no foreclosure solely for fines',
    dueProcess: 'Certified mail + posted notice + two consecutive 30-day cure windows',
    effectiveWindow: 'Active 2026–2027 (HB 22-1137)'
  }
];

const FAQS = [
  {
    q: 'Which states have hard statutory dollar caps on HOA fines in 2026–2027?',
    a: 'California caps non-health/safety fines at $100 per violation (Cal. Civ. Code § 5850); Minnesota caps single-violation fines at $100 effective January 1, 2027 (Minn. Stat. § 515B.3-102); Florida caps continuing fines at $100/day up to $1,000 aggregate unless governing documents specify otherwise (Fla. Stat. § 720.305); Nevada caps fines at $100/violation ($1,000 max); Colorado and Utah cap continuing fines at $500; and Virginia caps fines at $50 single / $10 per day up to 90 days ($900).'
  },
  {
    q: 'What happens if an HOA skips the mandatory hearing or independent committee?',
    a: 'In states with mandatory pre-fine due process (such as Florida § 720.305(2)(b), Texas § 209.006, California § 5855, and Colorado § 38-33.3-209.5), skipping the required notice, cure window, or independent committee renders the fine procedurally void.'
  },
  {
    q: 'Do federal CFPB debt collection rules apply to HOA fine collections?',
    a: 'While an HOA collecting in-house is generally not treated as a third-party debt collector, outside collection agencies and HOA foreclosure/collection law firms are covered by the FDCPA and CFPB Regulation F (12 CFR Part 1006), requiring itemized 30-day written validation notices and prohibiting unauthorized fee inflation.'
  }
];

export default function HoaFineCompliancePage() {
  return (
    <div className="container-exec py-10 space-y-8">
      <JsonLd
        data={[
          webApplicationJsonLd({
            name: 'HOA Fine Compliance & Statutory Cap Checker',
            description:
              'Interactive 51-jurisdiction HOA fine cap, notice window, and independent committee compliance auditor updated for 2026–2027 state statutes.',
            url: '/calculators/hoa-fine-compliance/',
            datePublished: '2026-01-15',
            dateModified: '2026-12-17',
            author: ELENA_VANCE_PERSON,
            reviewedBy: MARCUS_DELGADO_PERSON,
            citation: FINE_SOURCES.map((s) => s.url)
          }),
          articleJsonLd({
            headline: 'HOA Fine Compliance & Statutory Cap Checker (2026–2027)',
            description:
              'Audit HOA violation fines, daily penalties, and hearing notices against 2026–2027 state statutory caps including California § 5850, Florida § 720.305, Texas Chapter 209, and Minnesota § 515B.3-102.',
            url: '/calculators/hoa-fine-compliance/',
            datePublished: '2026-01-15',
            dateModified: '2026-12-17',
            author: ELENA_VANCE_PERSON,
            reviewedBy: MARCUS_DELGADO_PERSON
          }),
          breadcrumbJsonLd([
            { name: 'Home', url: '/' },
            { name: 'Calculators', url: '/calculators/' },
            { name: 'HOA Fine Compliance Checker', url: '/calculators/hoa-fine-compliance/' }
          ]),
          faqJsonLd(FAQS)
        ]}
      />

      <div className="space-y-3">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
          <Link href="/" className="hover:text-[#0f2747]">Home</Link>
          <span>/</span>
          <Link href="/calculators/" className="hover:text-[#0f2747]">Calculators</Link>
          <span>/</span>
          <span className="text-[#0f2747]">HOA Fine Compliance Checker</span>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="inline-block px-2.5 py-0.5 rounded-full font-bold bg-[#0f2747]/10 text-[#0f2747]">
            2026–2027 Statutory Engine
          </span>
          <span className="font-semibold text-slate-600">Updated: Dec 17, 2026</span>
          <span className="text-slate-300">·</span>
          <span className="text-slate-600">
            By{' '}
            <Link href="/about/#elena-vance" className="font-bold text-[#0f2747] hover:underline">
              Elena Vance, J.D.
            </Link>
          </span>
          <span className="text-slate-300">·</span>
          <span className="text-slate-600">
            Reviewed by{' '}
            <Link href="/about/#marcus-delgado" className="font-bold text-[#0f2747] hover:underline">
              Marcus Delgado, CPA
            </Link>
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0f2747] tracking-tight">
          HOA Fine Compliance &amp; Statutory Cap Checker
        </h1>
        <p className="text-slate-600 max-w-3xl text-sm sm:text-base leading-relaxed">
          Audit your HOA violation notice, daily fine accrual, and hearing timeline against 2026–2027 state statutory caps, then pair your results with our{' '}
          <Link href="/guides/14-day-hoa-violation-response-playbook/" className="font-bold text-[#0f2747] underline">
            14-day HOA violation response playbook
          </Link>{' '}
          or check illegal fee stacking in the{' '}
          <Link href="/calculators/hoa-late-fee-auditor/" className="font-bold text-[#0f2747] underline">
            HOA late-fee &amp; payment-waterfall auditor
          </Link>
          .
        </p>
      </div>

      <StatutoryAuditStamp />

      <HoaFineComplianceClient />

      {/* 2026-2027 State Fine Cap Comparison Table */}
      <section className="brief-card p-6 sm:p-8 space-y-4 no-print">
        <div className="space-y-1">
          <div className="text-[11px] font-bold uppercase tracking-wider text-[#9a7622]">
            2026–2027 Statutory Benchmark Matrix
          </div>
          <h2 className="text-xl font-extrabold text-[#0f2747]">
            2026–2027 State HOA Fine Caps &amp; Mandatory Hearing Comparison
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 max-w-3xl">
            Statutory ceilings and due-process windows override conflicting CC&amp;R fine schedules. Verify your state&apos;s active 2026 rule or upcoming January 1, 2027 reform threshold below.
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="border-b-2 border-[#0f2747]/15 text-[#0f2747] font-extrabold">
                <th className="py-2.5 pr-4">State</th>
                <th className="py-2.5 pr-4">Primary Statute</th>
                <th className="py-2.5 pr-4">Statutory Fine &amp; Fee Cap</th>
                <th className="py-2.5 pr-4">Due-Process / Committee Rule</th>
                <th className="py-2.5">Effective Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-slate-700">
              {COMPARISON_ROWS_2027.map((row) => (
                <tr key={row.jurisdiction}>
                  <td className="py-3 pr-4 font-bold text-[#0f2747] whitespace-nowrap">{row.jurisdiction}</td>
                  <td className="py-3 pr-4 font-mono text-xs text-[#059669] font-semibold">{row.statute}</td>
                  <td className="py-3 pr-4">{row.capRule}</td>
                  <td className="py-3 pr-4">{row.dueProcess}</td>
                  <td className="py-3 whitespace-nowrap font-semibold text-slate-600">{row.effectiveWindow}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="brief-card p-6 sm:p-8 space-y-4 no-print">
        <div className="space-y-1">
          <div className="text-[11px] font-bold uppercase tracking-wider text-[#9a7622]">
            2026–2027 Worked Verification Math Examples
          </div>
          <h2 className="text-xl font-extrabold text-[#0f2747]">
            Statutory Fine Cap &amp; Daily Accrual Audit Math
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-xs sm:text-sm text-slate-700 leading-relaxed">
          <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4 space-y-1.5">
            <div className="font-extrabold text-[#0f2747]">
              Example 1: California $100 Cap (Cal. Civ. Code § 5850)
            </div>
            <p>
              An HOA bills <strong>$250/week × 4 weeks = $1,000</strong> plus a $50 late fee for an unapproved mailbox color. Under Cal. Civ. Code § 5850, non-health/safety fines are capped at <strong>$100 per violation</strong> with zero late fees or interest permitted.
            </p>
            <p className="font-mono text-xs text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-1.5">
              $1,050 billed − $100 cap = $950 unlawful overcharge (or $1,050 void if 10-day § 5855 notice was skipped).
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4 space-y-1.5">
            <div className="font-extrabold text-[#0f2747]">
              Example 2: Minnesota 2027 $100 Cap (Minn. Stat. § 515B.3-102)
            </div>
            <p>
              On or after <strong>January 1, 2027</strong>, a Minnesota HOA imposes a <strong>$450 single-violation fine</strong> for trash bin placement without an owner vote, safety hazard, or property damage. Under 2026 Minn. Laws ch. 82 (HF 1268), single fines are capped at <strong>$100</strong>.
            </p>
            <p className="font-mono text-xs text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-1.5">
              $450 billed − $100 2027 cap = $350 ultra vires penalty (100% void if hearing notice was omitted).
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4 space-y-1.5">
            <div className="font-extrabold text-[#0f2747]">
              Example 3: Florida Continuing Violation (Fla. Stat. § 720.305(2))
            </div>
            <p>
              An HOA accrues <strong>$100/day × 18 days = $1,800</strong> for lawn edging. Florida § 720.305(2) caps continuing fines at <strong>$100/day up to $1,000 aggregate</strong> (unless governing documents expressly authorize more) and requires a <strong>14-day notice</strong> plus an <strong>independent 3-member committee</strong>.
            </p>
            <p className="font-mono text-xs text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-1.5">
              $1,800 billed − $1,000 cap = $800 over-cap excess (100% void if independent committee was omitted).
            </p>
          </div>
        </div>
      </section>

      {/* Primary .gov Statutory Sources */}
      <section className="brief-card p-6 sm:p-8 space-y-3 no-print">
        <div className="text-[11px] font-bold uppercase tracking-wider text-[#9a7622]">
          Primary Legislative &amp; Federal Authorities
        </div>
        <h2 className="text-lg sm:text-xl font-extrabold text-[#0f2747]">
          Verified .gov &amp; Statutory Sources (Updated Dec 17, 2026)
        </h2>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm">
          {FINE_SOURCES.map((src) => (
            <li key={src.url} className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex flex-col gap-1">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#059669]">
                {src.tag}
              </span>
              <a
                href={src.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#0f2747] hover:underline"
              >
                {src.label} ↗
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="brief-card p-6 sm:p-8 space-y-4 no-print">
        <h2 className="text-xl font-extrabold text-[#0f2747]">Frequently Asked Questions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {FAQS.map((f, i) => (
            <div key={i} className="space-y-1.5">
              <h3 className="text-sm font-bold text-[#0f2747]">{f.q}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      <figure className="my-6 overflow-hidden rounded-xl border border-slate-200 bg-white p-3 sm:p-4 shadow-sm no-print">
        <img
          src="/images/charts/chart_hoafig_state_fine_caps.webp"
          alt="State HOA Fine Caps and Statutory Hearing Notice Requirements Comparison"
          width={1548}
          height={792}
          loading="lazy"
          decoding="async"
          className="h-auto w-full max-w-full rounded-lg"
        />
        <figcaption className="mt-2.5 text-center text-xs text-slate-600">
          Statutory HOA fine caps and written-notice requirements across key U.S. states. Source: State civil and property codes.
        </figcaption>
      </figure>
    </div>
  );
}
