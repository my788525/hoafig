import type { Metadata } from 'next';
import Link from 'next/link';
import SpecialAssessmentClient from './SpecialAssessmentClient';
import CapitalContributionAuditPreset from '@/components/calculators/CapitalContributionAuditPreset';
import StatutoryAuditStamp from '@/components/StatutoryAuditStamp';
import {
  JsonLd,
  webApplicationJsonLd,
  articleJsonLd,
  breadcrumbJsonLd,
  faqJsonLd,
  MARCUS_DELGADO_PERSON,
  ELENA_VANCE_PERSON
} from '@/components/JsonLd';

export const metadata: Metadata = {
  title: 'HOA Special Assessment Calculator (2026–2027)',
  description:
    'Calculate per-unit HOA special assessment exposure, reserve study percent-funded ratio against HUD/FHA 10% standards, monthly dues spike, and 2026–2027 state homeowner-vote thresholds.',
  alternates: { canonical: '/calculators/special-assessment-calculator/' }
};

const ASSESSMENT_SOURCES = [
  {
    label: 'U.S. Dept. of Housing & Urban Development (HUD) — FHA Condominium Project Approval & 10% Reserve Standard',
    url: 'https://www.hud.gov/program_offices/housing/sfh/hcc',
    tag: 'Federal HUD (.gov)'
  },
  {
    label: 'California Legislative Information — Cal. Civ. Code §§ 5605, 5550 & 5665 (5% Vote Cap & Reserve Studies)',
    url: 'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=5605.',
    tag: 'CA Statute (.gov)'
  },
  {
    label: 'Florida Legislature — Fla. Stat. § 718.112 & § 720.303 (SIRS Structural Reserve Mandate & Notice)',
    url: 'https://www.leg.state.fl.us/statutes/',
    tag: 'FL Statute (.gov)'
  },
  {
    label: 'Florida DBPR — Division of Condominiums, Timeshares, and Mobile Homes (Reserve & Milestone Guidance)',
    url: 'https://www2.myfloridalicense.com/condos-timeshares-mobile-homes/',
    tag: 'State Regulator (.gov)'
  },
  {
    label: 'Consumer Financial Protection Bureau (CFPB) — Debt Collection Validation Notice & Reg F (12 CFR Part 1006)',
    url: 'https://www.consumerfinance.gov/ask-cfpb/what-information-does-a-debt-collector-have-to-give-me-about-the-debt-en-331/',
    tag: 'Federal CFPB (.gov)'
  },
  {
    label: 'Texas Legislature — Tex. Prop. Code § 209.005 & § 209.0051 (Records Inspection & Open Meeting Notice)',
    url: 'https://statutes.capitol.texas.gov/Docs/PR/htm/PR.209.htm',
    tag: 'TX Statute (.gov)'
  }
];

const FAQS = [
  {
    q: 'When does an HOA special assessment require a homeowner vote?',
    a: 'Thresholds depend on state law and your recorded CC&Rs. California Civil Code § 5605(b) requires a majority vote of a quorum of members for special assessments exceeding 5% of budgeted gross expenses, while UCIOA states (CO, WA, NV, CT) allow owners to veto budgets or special assessments at a ratification meeting.'
  },
  {
    q: 'What reserve percent-funded ratio triggers special assessment risk?',
    a: 'Reserve ratios below 30% are considered critically underfunded and frequently force boards to levy lump-sum special assessments for roofs, paving, or structural repairs. Healthy associations maintain 70%–100% funded reserves, and HUD/FHA Handbook 4000.1 generally requires at least 10% of annual unit assessments allocated to reserves.'
  },
  {
    q: 'Can an HOA board pass a special assessment without competitive bids or a reserve study?',
    a: 'Many state statutes and governing documents require competitive bidding above set dollar thresholds and periodic reserve studies (e.g., Florida SIRS under § 718.112 / § 720.303 and California Civ. Code § 5550). Skipping mandatory reserve disclosures or open-meeting notice can make an assessment procedurally challengeable.'
  },
  {
    q: 'Can I demand an installment payment plan for a large HOA special assessment?',
    a: 'Yes, in several jurisdictions and under FHA/board hardship policies, owners can request a structured payment plan before delinquency interest or liens attach, and California Civ. Code § 5665 expressly entitles owners to request a written payment plan.'
  },
  {
    q: 'How do I inspect the HOA reserve study and contractor bids before paying?',
    a: 'Submit a written Statutory Records Inspection Demand via Certified Mail citing your state HOA records statute (such as Cal. Civ. Code § 5200, Fla. Stat. § 720.303(5), or Tex. Prop. Code § 209.005), which typically gives the association 5 to 10 business days to produce budgets, reserve studies, and vendor contracts.'
  },
  {
    q: 'What happens if the HOA board mislabels a capital improvement as an emergency assessment?',
    a: 'Emergency exceptions are narrowly construed—typically limited to court orders, extraordinary life-safety hazards, or unforeseen expenses that could not be reasonably foreseen. Cosmetic upgrades or deferred maintenance from years of underfunding rarely qualify as a legal emergency to bypass a homeowner vote.'
  }
];

export default function SpecialAssessmentPage() {
  return (
    <div className="container-exec py-10 space-y-8">
      <JsonLd
        data={[
          webApplicationJsonLd({
            name: 'HOA Special Assessment & Reserve Shortfall Calculator',
            description:
              'Estimate per-unit special assessments, reserve shortfalls against HUD/FHA 10% benchmarks, and 2026–2027 state voting thresholds.',
            url: '/calculators/special-assessment-calculator/',
            datePublished: '2026-01-15',
            dateModified: '2026-12-17',
            author: MARCUS_DELGADO_PERSON,
            reviewedBy: ELENA_VANCE_PERSON,
            citation: ASSESSMENT_SOURCES.map((s) => s.url)
          }),
          articleJsonLd({
            headline: 'HOA Special Assessment & Reserve Shortfall Calculator (2026–2027)',
            description:
              'Calculate per-unit special assessment exposure, reserve percent-funded ratios, HUD/FHA 10% reserve standards, and 2026–2027 homeowner-vote thresholds.',
            url: '/calculators/special-assessment-calculator/',
            datePublished: '2026-01-15',
            dateModified: '2026-12-17',
            author: MARCUS_DELGADO_PERSON,
            reviewedBy: ELENA_VANCE_PERSON
          }),
          breadcrumbJsonLd([
            { name: 'Home', url: '/' },
            { name: 'Calculators', url: '/calculators/' },
            { name: 'Special Assessment Calculator', url: '/calculators/special-assessment-calculator/' }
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
          <span className="text-[#0f2747]">Special Assessment Calculator</span>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="inline-block px-2.5 py-0.5 rounded-full font-bold bg-[#0f2747]/10 text-[#0f2747]">
            2026–2027 Reserve &amp; Vote Audit
          </span>
          <span className="font-semibold text-slate-600">Updated: Dec 17, 2026</span>
          <span className="text-slate-300">·</span>
          <span className="text-slate-600">
            By{' '}
            <Link href="/about/#marcus-delgado" className="font-bold text-[#0f2747] hover:underline">
              Marcus Delgado, CPA
            </Link>
          </span>
          <span className="text-slate-300">·</span>
          <span className="text-slate-600">
            Reviewed by{' '}
            <Link href="/about/#elena-vance" className="font-bold text-[#0f2747] hover:underline">
              Elena Vance, J.D.
            </Link>
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0f2747] tracking-tight">
          HOA Special Assessment &amp; Reserve Shortfall Estimator
        </h1>
        <p className="text-slate-600 max-w-3xl text-sm sm:text-base leading-relaxed">
          Audit your association&apos;s reserve study shortfall, per-unit capital exposure, and 2026–2027 homeowner-vote triggers, then review our{' '}
          <Link href="/guides/2027-hoa-fine-caps-special-assessments-audit/" className="font-bold text-[#0f2747] underline">
            2027 special assessment &amp; fine-cap audit guide
          </Link>{' '}
          or test assessment fee stacking with the{' '}
          <Link href="/calculators/hoa-late-fee-auditor/" className="font-bold text-[#0f2747] underline">
            HOA late-fee &amp; payment-priority auditor
          </Link>
          .
        </p>
      </div>

      <StatutoryAuditStamp />

      <SpecialAssessmentClient />

      <CapitalContributionAuditPreset />

      {/* 2026-2027 Statutory Formula & Audit Table */}
      <section className="brief-card p-6 sm:p-8 space-y-5 no-print">
        <div className="space-y-1.5">
          <div className="text-[11px] font-bold uppercase tracking-wider text-[#9a7622]">
            2026–2027 Statutory Authority &amp; Reserve Math
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#0f2747]">
            2026–2027 Special Assessment Voting Thresholds &amp; HUD/State Reserve Benchmarks
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 max-w-3xl">
            Per-unit exposure is calculated as <code className="bg-slate-100 px-1.5 py-0.5 rounded font-mono text-[#0f2747]">(Project Cost − Current Reserve Balance) ÷ Total Units</code>, while reserve health is measured by <code className="bg-slate-100 px-1.5 py-0.5 rounded font-mono text-[#0f2747]">Reserve Balance ÷ Recommended Target × 100</code>. When boards bypass homeowner ratification or mandatory reserve disclosures, state and federal benchmarks provide direct audit remedies.
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="border-b-2 border-[#0f2747]/15 text-[#0f2747] font-extrabold">
                <th className="py-2.5 pr-4">Jurisdiction / Federal Rule</th>
                <th className="py-2.5 pr-4">2026–2027 Statutory Trigger</th>
                <th className="py-2.5 pr-4">Homeowner Vote / Veto Right</th>
                <th className="py-2.5">Reserve Study / Funding Mandate</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-slate-700">
              <tr>
                <td className="py-3 pr-4 font-bold text-[#0f2747]">California (Civ. Code §§ 5605, 5550)</td>
                <td className="py-3 pr-4">&gt; 5% of budgeted gross expenses</td>
                <td className="py-3 pr-4">Mandatory majority vote of quorum (secret ballot)</td>
                <td className="py-3">3-year visual inspection + annual reserve funding summary</td>
              </tr>
              <tr>
                <td className="py-3 pr-4 font-bold text-[#0f2747]">Florida (Stat. § 718.112 / § 720.303)</td>
                <td className="py-3 pr-4">14-day mailed notice + line-item purpose</td>
                <td className="py-3 pr-4">SIRS structural reserves non-waivable for 3+ story condos</td>
                <td className="py-3">Mandatory SIRS every 10 yrs (active 2026–2027 catch-up)</td>
              </tr>
              <tr>
                <td className="py-3 pr-4 font-bold text-[#0f2747]">Federal HUD / FHA (Handbook 4000.1)</td>
                <td className="py-3 pr-4">FHA Condo Project &amp; Single-Unit Approval</td>
                <td className="py-3 pr-4">Ineligible for FHA loans if reserves fall short without study</td>
                <td className="py-3">At least 10% of annual assessments allocated to reserves</td>
              </tr>
              <tr>
                <td className="py-3 pr-4 font-bold text-[#0f2747]">Illinois (765 ILCS 605/18)</td>
                <td className="py-3 pr-4">&gt; 115% of prior-year assessments</td>
                <td className="py-3 pr-4">20% owner petition forces binding veto vote</td>
                <td className="py-3">Reasonable capital reserves required in annual budget</td>
              </tr>
              <tr>
                <td className="py-3 pr-4 font-bold text-[#0f2747]">UCIOA States (CO, WA, NV, CT)</td>
                <td className="py-3 pr-4">Any board-adopted budget / special levy</td>
                <td className="py-3 pr-4">Majority owner veto at ratification meeting</td>
                <td className="py-3">3–5 yr reserve study &amp; funding plan (WA/NV/CO)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* 2026-2027 Real-Case Math Walkthroughs & Board Rebuttal Script */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 no-print">
        <div className="brief-card p-6 space-y-3">
          <div className="text-[11px] font-bold uppercase tracking-wider text-[#9a7622]">
            2026–2027 Worked Example A · CA 5% Cap
          </div>
          <h3 className="text-lg font-extrabold text-[#0f2747]">
            160-Unit HOA: $480,000 Paving Levy vs. 5% Ceiling
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            A 160-unit California association with a <strong>$1,200,000</strong> gross budget announces a <strong>$480,000</strong> paving project with <strong>$180,000</strong> in reserves. Net shortfall is <strong>$300,000</strong> (<strong>$1,875/unit</strong>, or <strong>+$156/mo</strong> over 12 months)—representing <strong>25%</strong> of the annual budget, five times the <strong>5% ($60,000)</strong> unvoted ceiling under <strong>Cal. Civ. Code § 5605(b)</strong>.
          </p>
        </div>

        <div className="brief-card p-6 space-y-3">
          <div className="text-[11px] font-bold uppercase tracking-wider text-[#9a7622]">
            2026–2027 Worked Example B · HUD 10% &amp; FL SIRS
          </div>
          <h3 className="text-lg font-extrabold text-[#0f2747]">
            120-Unit Condo: 4% Reserve Funding vs. $2.4M SIRS Roof
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            A 120-unit Florida condo collects <strong>$960,000/yr</strong> in dues ($665/unit/mo) but allocates only <strong>4% ($38,400/yr)</strong> to reserves—below HUD Handbook 4000.1&apos;s <strong>10% ($96,000/yr)</strong> FHA threshold. When a <strong>$2,400,000</strong> SIRS roof/balcony project hits with <strong>$420,000</strong> saved (16% funded), owners face a <strong>$1,980,000</strong> shortfall (<strong>$16,500/unit</strong>).
          </p>
        </div>

        <div className="rounded-2xl bg-[#091a32] text-white p-6 space-y-3 border border-slate-800">
          <div className="text-[11px] font-bold uppercase tracking-wider text-[#e2c275]">
            Board Rebuttal Counter-Script
          </div>
          <h3 className="text-lg font-extrabold text-white">
            When Board Claims: &ldquo;CC&amp;Rs Let Us Pass Any Assessment&rdquo;
          </h3>
          <blockquote className="text-xs sm:text-sm text-slate-200 leading-relaxed border-l-2 border-[#c8a24a] pl-3 italic">
            &ldquo;Under controlling state law (e.g., Cal. Civ. Code § 5605(b) / 765 ILCS 605/18(a)(8)), statutory member-ratification and 5% budget ceilings supersede conflicting CC&amp;R clauses. Unless the board produces a certified emergency finding and all competitive bids under our statutory records inspection demand, this unvoted assessment is unenforceable.&rdquo;
          </blockquote>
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
          {ASSESSMENT_SOURCES.map((src) => (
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

      {/* Free vs Pro Comparison Block */}
      <section className="brief-card p-6 sm:p-8 space-y-4 no-print">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-xl font-extrabold text-[#0f2747]">
              Free Compliance Check vs. Pro Reserve Audit &amp; Petition Pack
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Compare the free instant calculator against the $39.99 Certified Mail &amp; .DOCX Petition Pack—often a 40x–100x ROI against a $1,800–$15,000+ special assessment.
            </p>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="border-b-2 border-[#0f2747]/15 text-[#0f2747] font-extrabold">
                <th className="py-2.5 pr-4">Deliverable</th>
                <th className="py-2.5 pr-4">Free Estimator</th>
                <th className="py-2.5 text-[#9a7622]">Pro Reserve &amp; Petition Pack ($39.99)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-slate-700">
              <tr>
                <td className="py-2.5 pr-4 font-semibold">Per-Unit Shortfall &amp; Percent-Funded Math</td>
                <td className="py-2.5 pr-4 text-emerald-700 font-semibold">Included</td>
                <td className="py-2.5 text-emerald-700 font-semibold">Included + Multi-Year Workbook</td>
              </tr>
              <tr>
                <td className="py-2.5 pr-4 font-semibold">51-State Vote Threshold &amp; Emergency Audit</td>
                <td className="py-2.5 pr-4 text-emerald-700 font-semibold">Included</td>
                <td className="py-2.5 text-emerald-700 font-semibold">Included + Statutory Citations</td>
              </tr>
              <tr>
                <td className="py-2.5 pr-4 font-semibold">Certified Mail Records &amp; Bid Inspection Demand (.DOCX)</td>
                <td className="py-2.5 pr-4 text-slate-400">Preview only</td>
                <td className="py-2.5 font-bold text-[#0f2747]">Editable Word + Certified Mail Log</td>
              </tr>
              <tr>
                <td className="py-2.5 pr-4 font-semibold">Homeowner Recall / Special Meeting Petition Templates</td>
                <td className="py-2.5 pr-4 text-slate-400">Not included</td>
                <td className="py-2.5 font-bold text-[#0f2747]">Signature Sheet + Notice Script</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* High-Intent FAQs */}
      <section className="brief-card p-6 sm:p-8 space-y-4 no-print">
        <h2 className="text-xl font-extrabold text-[#0f2747]">
          Frequently Asked Questions: HOA Special Assessments &amp; Reserves
        </h2>
        <div className="divide-y divide-slate-200">
          {FAQS.map((item) => (
            <div key={item.q} className="py-4 space-y-1.5">
              <h3 className="text-sm font-extrabold text-[#0f2747]">{item.q}</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
