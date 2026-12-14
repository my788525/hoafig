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
  title: { absolute: 'HOAFig — 2026 US HOA Fine & Hearing Defense' },
  description:
    'Audit HOA fines, late-fee stacking, special assessments, and solar/EV ARC denials against 2026 primary state statutes across all 50 states and D.C.',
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
  }
];

const FEATURED_STATES = ['CA', 'FL', 'TX', 'CO', 'NV', 'AZ', 'NC', 'VA'];

const HOME_FAQS = [
  {
    q: 'Can an HOA fine me without advance notice and a hearing?',
    a: 'No. Across major HOA jurisdictions including California (10 days), Florida (14 days), Texas (30 days certified mail), and Arizona (21 days), associations must provide statutory written notice, a cure period, and an opportunity to be heard before imposing fines.'
  },
  {
    q: 'Which states cap HOA fines by statute?',
    a: 'California (Cal. Civ. Code § 5850) caps most violation fines at $100, Florida (Fla. Stat. § 720.305) caps continuing fines at $1,000 unless governing documents state otherwise, and Colorado (C.R.S. § 38-33.3-209.5) caps fines at $500 with two 30-day cure windows.'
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
            description: 'Verified statutory fine caps, cure/hearing periods, independent committee mandates, and solar/EV overrides across all 50 states and D.C.',
            url: '/statutes/'
          }),
          faqJsonLd(HOME_FAQS)
        ]}
      />

      {/* Executive Hero */}
      <section className="bg-gradient-to-br from-[#09221c] via-[#0c2921] to-[#0f332a] text-white border-b border-[#19473a]">
        <div className="container-exec py-12 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#c8a24a]/15 border border-[#c8a24a]/45 text-[#e2c275] text-[11px] font-bold uppercase tracking-wider leading-snug">
              51 U.S. Jurisdictions · 2026 Primary Code Verified
            </div>
            <h1 className="mt-6 text-[28px] sm:text-5xl font-extrabold tracking-tight leading-[1.15] text-white">
              Audit Any HOA Fine, Special Assessment, or ARC Denial Against State Law.
            </h1>
            <p className="mt-6 text-emerald-50/85 text-base sm:text-lg leading-relaxed max-w-2xl">
              An institutional-grade statutory compliance workbench for U.S. homeowners. Verify fine caps, mandatory cure windows, independent fining committees, and generate a printable{' '}
              <strong className="text-white">Board Hearing Brief &amp; Certified Mail Demand</strong> in 60 seconds.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-4">
              <Link
                href="/wizard/"
                className="px-6 py-3.5 rounded-xl bg-[#c8a24a] hover:bg-[#e2c275] text-[#09221c] font-extrabold text-sm text-center transition shadow-lg"
              >
                Start 4-Step Dispute Wizard →
              </Link>
              <Link
                href="/calculators/hoa-fine-compliance/"
                className="px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-bold text-sm text-center transition"
              >
                Run Fine Compliance Audit
              </Link>
              <Link
                href="/states/"
                className="px-5 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-emerald-50/90 font-semibold text-sm text-center transition"
              >
                Browse 51 State Statutes
              </Link>
            </div>
            <div className="mt-6">
              <HomeQuickAudit />
            </div>
          </div>

          <div className="lg:col-span-5 mt-2 lg:mt-0 bg-[#09221c]/95 border border-[#19473a] rounded-2xl p-5 sm:p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between gap-2 border-b border-[#163d32] pb-3">
              <span className="text-[11px] sm:text-xs font-mono uppercase tracking-wider text-[#e2c275] font-bold">
                2026 STATUTORY BENCHMARKS
              </span>
              <span className="text-[11px] font-semibold text-emerald-400 shrink-0">Live Verified</span>
            </div>
            <div className="space-y-2 text-xs font-mono">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-3 py-2 border-b border-[#163d32]">
                <span className="text-emerald-50/85">California (Cal. Civ. Code § 5850)</span>
                <span className="text-emerald-400 font-bold tabular-nums shrink-0">$100 Cap · 0% Interest</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-3 py-2 border-b border-[#163d32]">
                <span className="text-emerald-50/85">Florida (Fla. Stat. § 720.305)</span>
                <span className="text-emerald-400 font-bold tabular-nums shrink-0">$1,000 Cap · 3-Member Comm.</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-3 py-2 border-b border-[#163d32]">
                <span className="text-emerald-50/85">Texas (Tex. Prop. Code § 209.006)</span>
                <span className="text-emerald-400 font-bold tabular-nums shrink-0">Cert. Mail · 30d Hearing</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-3 py-2 border-b border-[#163d32]">
                <span className="text-emerald-50/85">Colorado (C.R.S. § 38-33.3-209.5)</span>
                <span className="text-emerald-400 font-bold tabular-nums shrink-0">$500 Cap · Two 30d Cures</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-3 py-2">
                <span className="text-emerald-50/85">Nevada (NRS § 116.31031)</span>
                <span className="text-emerald-400 font-bold tabular-nums shrink-0">$100 / $1,000 · 14d Cure</span>
              </div>
            </div>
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
            Most state HOA and condominium statutes require <strong>10–30 days</strong> of advance written hearing notice and cap non-health/safety fines (for example, <strong>$100/violation in California under AB 130</strong> and <strong>$100/day up to $1,000 aggregate in Florida</strong>). If your board skipped the statutory cure window, independent fining committee, or hearing notice, the fine is procedurally defective.
          </p>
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
                {s.continuingFineCapUsd
                  ? `$${s.continuingFineCapUsd.toLocaleString()} Cap`
                  : s.perViolationCapUsd
                  ? `$${s.perViolationCapUsd.toLocaleString()} / Violation`
                  : `${s.mandatoryNoticeDays}d Notice`}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Real-Ledger Case Studies */}
      <section className="container-exec space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-extrabold text-[#0c2921]">Real-Ledger Case Studies</h2>
            <p className="text-sm text-slate-600 mt-1">
              Line-by-line statutory audits showing how unlawful HOA fines and fee stacking were voided.
            </p>
          </div>
          <Link href="/cases/" className="text-xs font-bold text-[#0c2921] underline">
            All Case Studies →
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
                  <td className="py-2.5 pr-4">$100/day ($1,000 max aggregate)</td>
                  <td className="py-2.5 pr-4">14 days written notice</td>
                  <td className="py-2.5">Fla. Stat. § 720.305(2)</td>
                </tr>
                <tr>
                  <td className="py-2.5 pr-4 font-semibold text-[#0c2921]">California</td>
                  <td className="py-2.5 pr-4">$100 / violation (AB 130 cap; published schedule &amp; health/safety exceptions)</td>
                  <td className="py-2.5 pr-4">10 days written notice</td>
                  <td className="py-2.5">Cal. Civ. Code §§ 5850, 5855 (AB 130)</td>
                </tr>
                <tr>
                  <td className="py-2.5 pr-4 font-semibold text-[#0c2921]">Texas</td>
                  <td className="py-2.5 pr-4">Reasonable; cure-period required</td>
                  <td className="py-2.5 pr-4">20–30 days cure/hearing notice</td>
                  <td className="py-2.5">Tex. Prop. Code § 209.006</td>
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
              <code>Enforceable Fine = min(Assessed Fine, Statutory Cap) × (Valid Hearing Notice ? 1 : 0)</code>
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
    </div>
  );
}
