import type { Metadata } from 'next';
import Link from 'next/link';
import { HOA_STATUTES_2026 } from '@/data/hoa_statutes_2026';
import { HOA_CASES } from '@/data/cases';
import { HOA_GUIDES } from '@/data/guides';
import ToolPaywallDossier from '@/components/ToolPaywallDossier';
import HiddenTrapsCallout from '@/components/HiddenTrapsCallout';
import HoaStatutoryMatrix from '@/components/HoaStatutoryMatrix';
import HomeQuickAudit from '@/components/HomeQuickAudit';
import { HoaDecisionTreeVisual } from '@/components/EmbeddableHoaVisuals';
import { JsonLd, datasetJsonLd, faqJsonLd } from '@/components/JsonLd';

export const metadata: Metadata = {
  title: { absolute: '2026–2027 HOA Fine Limits & Hearing Rules by State | Free Tool' },
  description:
    'Check 2026–2027 HOA fine caps, hearing notice periods, cure windows, late-fee limits, and special assessments across 50 states and D.C. Free client-side tool.',
  alternates: { canonical: '/' }
};

const CALCULATORS = [
  {
    href: '/calculators/hoa-fine-compliance/',
    tag: 'Primary Defense',
    title: 'HOA Fine Compliance & Statutory Cap Checker',
    desc: 'Cross-check fine amounts, daily accrual, late fees, notice/cure days, and independent fining committees against state law.'
  },
  {
    href: '/calculators/special-assessment-calculator/',
    tag: 'Reserve Audit',
    title: 'Special Assessment & Reserve Shortfall Estimator',
    desc: 'Calculate per-unit capital exposure, reserve percent-funded ratios, monthly dues spikes, and homeowner voting thresholds.'
  },
  {
    href: '/calculators/hoa-late-fee-auditor/',
    tag: 'Ledger Audit',
    title: 'HOA Late Fee & Payment Priority Auditor',
    desc: 'Detect illegal late-fee/interest stacking on fines and payment-waterfall violations where dues are misapplied to fines first.'
  },
  {
    href: '/calculators/arc-override-checker/',
    tag: 'Preemption',
    title: 'ARC Solar, EV Charger & FCC OTARD Override Checker',
    desc: 'Verify federal FCC OTARD (47 C.F.R. § 1.4000) and state Solar Access / Right-to-Charge statutory overrides.'
  },
  {
    href: '/calculators/selective-enforcement-analyzer/',
    tag: 'Forensics',
    title: 'HOA Violation Notice & Selective Enforcement Analyzer',
    desc: 'Score procedural voidability (0–100), benchmark unpenalized neighbor comparators, and export a 5-point evidentiary brief & .ics deadline.'
  },
  {
    href: '/calculators/ccr-preemption-checker/',
    tag: 'Federal + State',
    title: 'HOA CC&R vs. State & Federal Law Override Checker',
    desc: 'Verify statutory preemption for Solar, EV Chargers, Starlink (FCC OTARD), Xeriscaping, U.S. Flags, and Right-to-Dry clotheslines.'
  },
  {
    href: '/calculators/ca-hoa-partial-outsourcing-calculator/',
    tag: 'CA Small HOA',
    title: 'CA HOA Partial Outsourcing Cost Calculator',
    desc: 'Compare self-managed accounting, partial operations outsourcing, and full-service management costs under Davis-Stirling Civil Code §§ 5300, 5500, and 5550.'
  }
];

const FEATURED_STATES = ['CA', 'FL', 'TX', 'CO', 'NV', 'AZ', 'NC', 'VA'];

const HOME_FAQS = [
  {
    q: 'Can an HOA fine me without advance notice and a hearing?',
    a: 'No. Across major HOA jurisdictions including California (AB 130: at least 10 days written notice before hearing + cure prior to hearing, health/safety exceptions apply), Florida (14 days), Texas (certified mail + reasonable period to cure with no fixed day count + 30 days from mailing to request a hearing), and Colorado (two consecutive 30-day cure periods before legal action), associations must follow statutory notice and hearing rules.'
  },
  {
    q: 'Which states cap HOA fines by statute?',
    a: 'California (Cal. Civ. Code § 5850 / AB 130) caps most violation fines at $100 (health/safety exceptions apply). Florida (Fla. Stat. § 720.305) sets $100/day for continuing violations with a $1,000 max aggregate unless governing documents expressly authorize more. Colorado (C.R.S. § 38-33.3-209.5) caps fines at $500 with health/safety exemptions and two consecutive 30-day cure periods before legal action.'
  },
  {
    q: 'Can my HOA charge late fees or interest on unpaid fines?',
    a: 'Many states—including California (Cal. Civ. Code § 5725) and Texas—restrict or prohibit charging interest, late fees, or non-judicial foreclosure solely for unpaid violation fines.'
  }
];

export default function HomePage() {
  const spotlightStates = HOA_STATUTES_2026.filter((s) => FEATURED_STATES.includes(s.abbr));

  return (
    <div className="space-y-14 pb-10">
      <JsonLd
        data={[
          datasetJsonLd({
            name: '2026 U.S. 51-Jurisdiction HOA Statutory Fine Cap & Compliance Dataset',
            description: 'Statutory fine caps, cure/hearing periods, independent committee mandates, and solar/EV overrides across 50 states and D.C. — verify local CC&Rs.',
            url: '/statutes/'
          }),
          faqJsonLd(HOME_FAQS)
        ]}
      />

      {/* Executive Hero */}
      <section className="bg-gradient-to-br from-[#09221c] via-[#0c2921] to-[#0f332a] text-white border-b border-[#19473a]">
        <div className="container-exec py-10 lg:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#c8a24a]/15 border border-[#c8a24a]/45 text-[#e2c275] text-[11px] font-bold uppercase tracking-wider leading-snug">
              51 U.S. Jurisdictions · Statutory Reference Guide
            </div>
            <h1 className="mt-5 text-[28px] sm:text-4xl xl:text-5xl font-extrabold tracking-tight leading-[1.15] text-white">
              Audit Any HOA Fine, Special Assessment, or ARC Denial Against State Law.
            </h1>
            <p className="mt-5 text-emerald-50/85 text-base sm:text-lg leading-relaxed max-w-xl">
              A statutory summary workbench for U.S. homeowners with direct .gov citations — verify local CC&amp;Rs. Check fine caps, cure windows, independent fining committees, and generate a printable{' '}
              <strong className="text-white">Board Hearing Brief &amp; Certified Mail Demand</strong> in 60 seconds.
            </p>
            <div className="mt-7 flex flex-col sm:flex-row sm:flex-nowrap items-stretch sm:items-center gap-3.5">
              <Link
                href="/wizard/"
                className="px-5 py-3.5 rounded-xl bg-[#c8a24a] hover:bg-[#e2c275] text-[#09221c] font-extrabold text-sm text-center whitespace-nowrap transition shadow-lg"
              >
                Start 4-Step Dispute Wizard →
              </Link>
              <Link
                href="/calculators/hoa-fine-compliance/"
                className="px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-bold text-sm text-center whitespace-nowrap transition"
              >
                Run Fine Compliance Audit
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 mt-2 lg:mt-0">
            <HomeQuickAudit />
          </div>
        </div>
      </section>

      {/* Direct Answer Card */}
      <section className="container-exec">
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5 sm:p-6 shadow-xs space-y-2">
          <div className="text-[11px] font-mono uppercase tracking-widest font-bold text-[#854d0e]">
            Direct Answer · 2026 HOA Fine &amp; Hearing Rules
          </div>
          <p className="text-sm sm:text-base text-[#0c2921] font-semibold leading-relaxed">
            Most state HOA and condo statutes require advance written hearing notice and cap non-health/safety fines. California (AB 130) requires at least 10 days notice plus cure prior to hearing; Florida caps continuing fines at $100/day ($1,000 max aggregate unless governing documents expressly authorize more); Texas mandates a reasonable cure period plus 30 days from mailing to request a hearing.
          </p>
          <div className="flex flex-wrap gap-3 pt-1 text-xs font-bold">
            <Link href="/calculators/special-assessment-calculator/" className="text-[#0c2921] underline hover:text-[#059669]">
              Fannie Mae 10% Reserve Check →
            </Link>
            <Link href="/calculators/special-assessment-calculator/" className="text-[#0c2921] underline hover:text-[#059669]">
              FL SB 4-D SIRS Reserve Estimator →
            </Link>
          </div>
        </div>
      </section>

      {/* Inline SVG Decision Tree */}
      <section className="container-exec">
        <HoaDecisionTreeVisual />
      </section>

      {/* 4 Executive Calculators */}
      <section className="container-exec space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0c2921]">
              Executive HOA Compliance Workbenches
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              100% client-side computation with printable Hearing Briefs and Certified Mail templates.
            </p>
          </div>
          <Link href="/calculators/" className="text-xs font-bold text-[#0c2921] underline">
            View All Calculators →
          </Link>
        </div>

        <Link
          href="/wizard/"
          className="rounded-2xl shadow-lg p-5 sm:p-6 border-2 border-[#c8a24a]/60 bg-gradient-to-r from-[#09221c] to-[#0f332a] text-white hover:border-[#c8a24a] transition flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div className="space-y-1">
            <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#c8a24a] text-[#09221c]">
              Flagship 4-Step Guided Flow
            </span>
            <h3 className="text-lg sm:text-xl font-extrabold text-white">
              HOA Dispute &amp; Board Hearing Strategy Wizard
            </h3>
            <p className="text-xs sm:text-sm text-emerald-50/85 max-w-2xl">
              Not sure where to start? Answer 4 quick steps on your state, financial exposure, and procedural defects to generate a free printable Board Hearing Brief.
            </p>
          </div>
          <span className="px-5 py-3 rounded-xl bg-[#c8a24a] text-[#09221c] font-extrabold text-xs shrink-0 text-center">
            Launch Wizard →
          </span>
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {CALCULATORS.map((c) => (
            <Link
              key={c.href}
              href={c.href}
              className="brief-card p-5 sm:p-6 hover:border-[#0c2921] transition group flex flex-col justify-between gap-4 min-w-0"
            >
              <div className="space-y-2">
                <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-[#0c2921]/10 text-[#0c2921]">
                  {c.tag}
                </span>
                <h3 className="text-lg font-extrabold text-[#0c2921] group-hover:text-[#0f332a]">
                  {c.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">{c.desc}</p>
              </div>
              <div className="text-xs font-extrabold text-[#059669]">
                Launch Workbench →
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Contextual 3-Trap Survival Callout */}
      <div className="container-exec">
        <HiddenTrapsCallout />
      </div>

      {/* Inline Offer at ~35-40% Scroll Depth (Right After Core Tool Showcase) */}
      <div className="container-exec">
        <ToolPaywallDossier
          badge="HOAFig Statutory Defense Toolkit"
          title="Unlock the Complete 2026 HOA Hearing Defense & Ledger Audit Suite"
          desc="Download editable Word (.DOCX) Certified Mail demand letters, 51-state fine cap citations, and reserve study audit workbooks."
          features={[
            'Editable Certified Mail Demand Letters',
            '51-State Statutory Citation Matrix',
            'Reserve & Ledger Audit Excel Workbook',
            'Printable Unwatermarked Hearing Briefs'
          ]}
        />
      </div>

      {/* State Spotlight */}
      <HoaStatutoryMatrix />

      <section className="container-exec space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-extrabold text-[#0c2921]">
              51-Jurisdiction Statutory Fine Cap Directory
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Primary `.gov` statutory citations, cure periods, and solar/EV override rules.
            </p>
          </div>
          <Link href="/states/" className="text-xs font-bold text-[#0c2921] underline">
            All 50 States + D.C. →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {spotlightStates.map((s) => (
            <Link
              key={s.abbr}
              href={`/states/${s.slug}/`}
              className="brief-card p-4 hover:border-[#0c2921] transition space-y-2"
            >
              <div className="flex items-center justify-between">
                <span className="font-extrabold text-[#0c2921]">{s.name}</span>
                <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                  {s.abbr}
                </span>
              </div>
              <div className="text-xs font-mono text-slate-600 truncate">{s.primaryStatute}</div>
              <div className="text-xs text-[#059669] font-bold tabular-nums">
                {s.abbr === 'VA'
                  ? '$50 single / $10/day (90d max = $900)'
                  : s.continuingFineCapUsd
                  ? `$${s.continuingFineCapUsd.toLocaleString()} Cap`
                  : s.perViolationCapUsd
                  ? `$${s.perViolationCapUsd.toLocaleString()} / Violation`
                  : `${s.mandatoryNoticeDays}d Notice`}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Illustrative Statutory Scenarios */}
      <section className="container-exec space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-extrabold text-[#0c2921]">Illustrative Statutory Scenarios</h2>
            <p className="text-sm text-slate-600 mt-1">
              Hypothetical, line-by-line statutory math examples (not actual court rulings) illustrating how notice and cap rules apply.
            </p>
          </div>
          <Link href="/cases/" className="text-xs font-bold text-[#0c2921] underline">
            All Scenarios →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {HOA_CASES.map((c) => (
            <Link
              key={c.slug}
              href={`/cases/${c.slug}/`}
              className="brief-card p-5 hover:border-[#0c2921] transition space-y-3"
            >
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-[#0c2921]">{c.stateName}</span>
                <span className="font-mono font-bold text-[#059669] tabular-nums">{c.finalOutcome}</span>
              </div>
              <h3 className="text-base font-extrabold text-[#0c2921] leading-snug">{c.title}</h3>
              <p className="text-xs text-slate-600 line-clamp-3">{c.summary}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Defense Guides */}
      <section className="container-exec space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-extrabold text-[#0c2921]">Homeowner Statutory Defense Guides</h2>
            <p className="text-sm text-slate-600 mt-1">
              Deep-dive playbooks with Direct Answer tables and primary legal citations.
            </p>
          </div>
          <Link href="/guides/" className="text-xs font-bold text-[#0c2921] underline">
            All 6 Guides →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {HOA_GUIDES.map((g) => (
            <Link
              key={g.slug}
              href={`/guides/${g.slug}/`}
              className="brief-card p-5 hover:border-[#0c2921] transition space-y-2"
            >
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#854d0e]">
                {g.category}
              </div>
              <h3 className="text-base font-extrabold text-[#0c2921]">{g.shortTitle}</h3>
              <p className="text-xs text-slate-600 line-clamp-2">{g.description}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* SSR Citation-Ready Statutory Benchmark Block */}
      <section className="container-exec pb-16">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6 shadow-sm">
          <div className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0c2921]">
              2026 HOA Statutory Fine Caps &amp; Hearing Notice Benchmarks
            </h2>
            <p className="text-sm text-slate-700 leading-relaxed">
              Under state HOA and condominium acts, boards cannot levy arbitrary fines or skip due process. Most regulated states mandate <strong>10 to 30 days</strong> of advance written hearing notice and cap continuing violation fines (such as Florida’s <strong>$100/day, $1,000 aggregate cap</strong>). Unlawful fee stacking or missed notice windows void the fine.{' '}
              <Link href="/calculators/hoa-fine-cap/" className="font-bold text-[#0c2921] underline hover:text-[#059669]">
                Audit your HOA violation fine against state caps →
              </Link>
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b-2 border-slate-200 text-[#0c2921]">
                  <th className="py-2.5 pr-4 font-bold">State</th>
                  <th className="py-2.5 pr-4 font-bold">Statutory Fine Cap</th>
                  <th className="py-2.5 pr-4 font-bold">Hearing Advance Notice</th>
                  <th className="py-2.5 font-bold">Primary Statute Citation</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                <tr>
                  <td className="py-2.5 pr-4 font-semibold text-[#0c2921]">Florida</td>
                  <td className="py-2.5 pr-4">$100/day ($1,000 max aggregate); fines under $1,000 cannot become a property lien (§ 720.305(2))</td>
                  <td className="py-2.5 pr-4">14 days written notice; committee written findings within 7 days + 30-day payment window before attorney fees</td>
                  <td className="py-2.5">Fla. Stat. § 720.305(2)</td>
                </tr>
                <tr>
                  <td className="py-2.5 pr-4 font-semibold text-[#0c2921]">California</td>
                  <td className="py-2.5 pr-4">$100 / violation (AB 130 cap; published schedule &amp; health/safety exceptions)</td>
                  <td className="py-2.5 pr-4">10 days&apos; advance hearing notice + cure prior to hearing (AB 130 written financial commitment blocks fine if repair &gt;10d); written result within 14 days (§ 5855(f))</td>
                  <td className="py-2.5">Cal. Civ. Code §§ 5850, 5855 (AB 130)</td>
                </tr>
                <tr>
                  <td className="py-2.5 pr-4 font-semibold text-[#0c2921]">Texas</td>
                  <td className="py-2.5 pr-4">Reasonable; cure-period required</td>
                  <td className="py-2.5 pr-4">30 days from mailing to request a hearing; ≥10 days&apos; advance written notice; evidence packet due 10 days prior or automatic 15-day postponement (§ 209.007)</td>
                  <td className="py-2.5">Tex. Prop. Code Ch. 209</td>
                </tr>
                <tr>
                  <td className="py-2.5 pr-4 font-semibold text-[#0c2921]">Virginia</td>
                  <td className="py-2.5 pr-4">Single offense cap $50; continuing offense $10/day up to 90 days ($900 max only for full 90-day continuing offense)</td>
                  <td className="py-2.5 pr-4">14 days&apos; advance notice of hearing by certified mail/hand delivery; written result within 7 days</td>
                  <td className="py-2.5">Va. Code Ann. § 55.1-1819</td>
                </tr>
                <tr>
                  <td className="py-2.5 pr-4 font-semibold text-[#0c2921]">Arizona</td>
                  <td className="py-2.5 pr-4">Reasonable; no lien for fines</td>
                  <td className="py-2.5 pr-4">21 days response/hearing window</td>
                  <td className="py-2.5">A.R.S. § 33-1803</td>
                </tr>
                <tr>
                  <td className="py-2.5 pr-4 font-semibold text-[#0c2921]">Nevada</td>
                  <td className="py-2.5 pr-4">$100/violation ($1,000 max)</td>
                  <td className="py-2.5 pr-4">10 days written notice</td>
                  <td className="py-2.5">NRS 116.31031</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="pt-2 border-t border-slate-100 text-xs text-slate-600 space-y-1.5">
            <p>
              <strong>Enforceable Fine Formula:</strong>{' '}
              <code>Enforceable Fine = min(Assessed Fine, Statutory Cap) × (Valid Hearing Notice ? 1 : 0) × (Cure Opportunity &amp; Independent Committee Confirmation ? 1 : 0)</code>{' '}
              <span className="text-slate-500">(where required, e.g., Fla. Stat. § 720.305, CA Civ. Code § 5855).</span>
            </p>
            <p>
              <strong>Anti-Lien Threshold &amp; Post-Hearing Clocks:</strong>{' '}
              Under <strong>Fla. Stat. § 720.305(2)</strong>, fines under <strong>$1,000</strong> cannot become a property lien. Post-hearing procedural triggers: <strong>CA (§ 5855(f))</strong> written result within <strong>14 days</strong> · <strong>FL (§ 720.305)</strong> committee written findings within <strong>7 days</strong> + <strong>30-day</strong> payment window before attorney fees · <strong>TX (§ 209.007)</strong> evidence packet due <strong>10 days</strong> prior or automatic <strong>15-day</strong> postponement.
            </p>
            <p>
              <strong>Primary Data Sources:</strong>{' '}
              <a href="https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0700-0799/0720/Sections/0720.305.html" target="_blank" rel="noopener noreferrer" className="underline hover:text-[#0c2921]">
                Florida Statutes § 720.305 (.gov)
              </a>
              {' · '}
              <a href="https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=5855" target="_blank" rel="noopener noreferrer" className="underline hover:text-[#0c2921]">
                California Civil Code § 5855 (.gov)
              </a>
              {' · '}
              <a href="https://www.hud.gov/program_offices/housing/sfh/title/ti_condo" target="_blank" rel="noopener noreferrer" className="underline hover:text-[#0c2921]">
                HUD Condominium &amp; Reserve Standards (.gov)
              </a>
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 sm:px-6 pb-8">
        <figure className="overflow-hidden rounded-xl border border-slate-200 bg-white p-3 sm:p-4 shadow-sm">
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
      </section>

      <section className="mx-auto max-w-4xl px-4 sm:px-6 pb-8" aria-label="Free Chrome Extension">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-slate-300 bg-slate-900 px-4 py-3 text-slate-100 shadow-sm">
          <p className="text-xs sm:text-sm font-medium leading-snug text-slate-100">
            Got an HOA violation or assessment PDF? Scan key clauses 100% locally in Chrome — free, no upload.
          </p>
          <a
            href="https://chromewebstore.google.com/detail/pbcejbnmeonenabbeminmcelhdkpemga?utm_source=hoafig&utm_medium=banner&utm_campaign=pennypilot_v31"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center rounded-lg bg-white px-3.5 py-2 text-xs font-bold text-slate-900 hover:bg-slate-100 transition whitespace-nowrap no-underline"
          >
            Add Free Chrome Extension
          </a>
        </div>
      </section>
    </div>
  );
}
