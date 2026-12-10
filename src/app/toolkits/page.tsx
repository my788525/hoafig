import type { Metadata } from 'next';
import Link from 'next/link';
import { JsonLd, breadcrumbJsonLd, faqJsonLd } from '@/components/JsonLd';
import ProFulfillmentSuite from '@/components/ProFulfillmentSuite';
import ToolkitHeroControls from '@/components/ToolkitHeroControls';
import { HOA_STATUTES_2026 } from '@/data/hoa_statutes_2026';

export const metadata: Metadata = {
  title: 'VIP HOA Defense Toolkits & Templates (2027)',
  description:
    'Download the HOA Violation Hearing Defense & Statutory Fine-Cap Demand Kit (2027) for $9.90. 7-file .DOCX + .XLSX + 50-State DB + .PDF bundle vs. $350/hr HOA counsel.',
  alternates: { canonical: '/toolkits/' }
};

const CHECKOUT_URL = 'https://checkout.dodopayments.com/buy/pdt_0NszjQXB10fekXGN7jziK?src=hoafig_toolkits&redirect_url=https%3A%2F%2Fhoafig.com%2Ftoolkits%2F%3Fstatus%3Dsuccess';
const B2B_CHECKOUT_URL =
  'https://checkout.dodopayments.com/buy/pdt_0NrujTQMAWzTIJb4VscRu?src=toolkits_hub&b2b_site=hoafig.com&redirect_url=https%3A%2F%2Fhoafig.com%2Ftoolkits%2F%3Fstatus%3Dsuccess';

const FAQS = [
  {
    q: 'What files are included in the HOA Violation Hearing Defense & Statutory Fine-Cap Demand Kit (2027)?',
    a: 'You receive a complete 7-file .DOCX + .XLSX + 50-State DB + .PDF bundle: Certified Mail Hearing & Fine-Cap Demand (.DOCX), Selective Enforcement & Reserve Records Request (.DOCX), Fine / Assessment Auditor (.XLSX), 50-State Statutory Fine-Cap & Cure DB, and the 2027 HOA Hearing Defense Playbook (.PDF).'
  },
  {
    q: 'Why pay $9.90 instead of hiring an HOA attorney at $350/hr?',
    a: 'Most HOA violation fines, late-fee stacking disputes, and procedural notice defects range from $100 to $2,500—less than a single 1-hour $350/hr attorney consultation. Our $9.90 Defense Kit gives you the exact statutory citations and Certified Mail templates to force board compliance before legal fees escalate.'
  },
  {
    q: 'Does the VIP Suite cover all 50 U.S. states and D.C.?',
    a: 'Yes. The templates and audit workbook cover statutory fine caps, mandatory cure windows, independent fining committee rules, and payment-priority waterfalls across all 50 states and Washington, D.C., including CA, FL, TX, AZ, CO, NC, and NV.'
  },
  {
    q: 'Should I run the free HOA Fine Compliance Checker or Dispute Wizard before buying?',
    a: 'Yes. Run our free HOA Fine Compliance Checker (/calculators/hoa-fine-compliance/) or 4-Step Dispute Wizard (/wizard/) first to verify your exact state statutory cap and procedural defects, then use the VIP Suite to send formal Certified Mail demands.'
  },
  {
    q: 'How is the VIP Suite delivered after checkout?',
    a: 'Immediately after completing checkout via Dodo Payments (Apple Pay, Google Pay, or card), you receive instant download access to the complete 2026 VIP Suite files plus a 30-day money-back guarantee.'
  }
];

const collectionPageJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: 'HOAFig VIP Toolkit Hub Store (2026)',
  description:
    'Official store for 50-state HOA fine compliance templates, Certified Mail board hearing letters (.DOCX), and HOA ledger & reserve audit workbooks (.XLSX).',
  url: 'https://hoafig.com/toolkits/',
  mainEntity: {
    '@type': 'ItemList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        url: 'https://hoafig.com/toolkits/#vip-suite-2026',
        name: 'HOA Violation Hearing Defense & Statutory Fine-Cap Demand Kit (2027)'
      },
      {
        '@type': 'ListItem',
        position: 2,
        url: 'https://hoafig.com/toolkits/#commercial-license-2026',
        name: 'Property Manager, CAM & HOA Board Multi-Community Commercial License ($99)'
      }
    ]
  }
};

const productJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: 'HOA Violation Hearing Defense & Statutory Fine-Cap Demand Kit (2027)',
  description:
    '7-file .DOCX + .XLSX + 50-State DB + .PDF homeowner defense bundle featuring Certified Mail Hearing & Fine-Cap Demand (.DOCX), Selective Enforcement & Reserve Records Request (.DOCX), Fine/Assessment Auditor (.XLSX), 50-State DB, and Playbook (.PDF).',
  sku: 'pdt_0NszjQXB10fekXGN7jziK',
  brand: {
    '@type': 'Brand',
    name: 'HOAFig'
  },
  category: 'Legal & Financial Compliance Templates',
  offers: [
    {
      '@type': 'Offer',
      name: 'HOA Violation Hearing Defense & Statutory Fine-Cap Demand Kit (2027) — Homeowner License',
      url: CHECKOUT_URL,
      priceCurrency: 'USD',
      price: '9.90',
      priceValidUntil: '2027-12-31',
      availability: 'https://schema.org/InStock',
      seller: {
        '@type': 'Organization',
        name: 'HOAFig'
      }
    },
    {
      '@type': 'Offer',
      name: 'Property Manager, CAM & HOA Board Multi-Community Commercial License',
      sku: 'pdt_0NrujTQMAWzTIJb4VscRu',
      url: B2B_CHECKOUT_URL,
      priceCurrency: 'USD',
      price: '99.00',
      priceValidUntil: '2026-12-31',
      availability: 'https://schema.org/InStock',
      seller: {
        '@type': 'Organization',
        name: 'HOAFig'
      }
    }
  ]
};

export default function ToolkitsPage() {
  const stateOptions = HOA_STATUTES_2026.map((s) => ({
    abbr: s.abbr,
    name: s.name,
    primaryStatute: s.primaryStatute,
    capSummary: s.capSummary
  }));

  return (
    <div className="container-exec py-10 space-y-10">
      <JsonLd data={collectionPageJsonLd} />
      <JsonLd data={productJsonLd} />
      <JsonLd data={faqJsonLd(FAQS)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', url: '/' },
          { name: 'VIP Toolkits Store', url: '/toolkits/' }
        ])}
      />

      {/* Breadcrumb & Hero Header */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
          <Link href="/" className="hover:text-[#0f2747]">
            Home
          </Link>
          <span>/</span>
          <span className="text-[#0f2747]">VIP Toolkits Store</span>
        </div>

        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#c8a24a]/15 border border-[#c8a24a]/40 text-[#0f2747] text-[11px] font-bold uppercase tracking-wider">
          Official HOAFig Digital Store · Instant Download
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0f2747] tracking-tight leading-tight">
          VIP HOA Defense Toolkits &amp; Templates Store
        </h1>

        <p className="text-slate-600 max-w-3xl text-sm sm:text-base leading-relaxed">
          Skip the <span className="line-through font-semibold text-slate-500">$350/hr HOA attorney retainer</span>.
          Download attorney-grade Certified Mail demand letters, board hearing scripts, and live-formula ledger audit
          workbooks engineered for all 50 U.S. states and D.C.
        </p>
      </section>

      {/* Primary SKU Showcase Card */}
      <section
        id="vip-suite-2026"
        className="bg-[#0f2747] border border-slate-700/80 rounded-2xl p-6 sm:p-8 lg:p-10 shadow-2xl relative overflow-hidden text-white"
        data-matrix-offer="1"
        data-offer-slot="store_hero"
        data-offer-id="pdt_0NszjQXB10fekXGN7jziK"
      >
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#c8a24a]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Product Overview & Pricing */}
          <div className="lg:col-span-7 space-y-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3.5 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-[#c8a24a] text-[#091a32] shadow-md">
                ★ FEATURED DEFENSE KIT · 7-FILE BUNDLE
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider bg-[#c8a24a]/20 text-[#e2c275] border border-[#c8a24a]/40">
                2027 Edition
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#059669]/20 text-emerald-300 border border-[#059669]/40">
                50 States + D.C. Verified
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-slate-800 text-slate-300 border border-slate-700">
                SKU: pdt_0NszjQXB10fekXGN7jziK
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-snug text-white">
              HOA Violation Hearing Defense &amp; Statutory Fine-Cap Demand Kit (2027)
            </h2>

            <p className="text-sm text-slate-300 leading-relaxed">
              The complete 7-file <code className="text-[#e2c275]">.DOCX + .XLSX + 50-State DB + .PDF</code> bundle for
              homeowners facing unlawful HOA violation fines, daily-accrual penalties, selective enforcement, or
              payment-waterfall late fees. Built to establish a formal Certified Mail legal record before fines compound.
            </p>

            {/* Price Anchor Box */}
            <div className="rounded-xl bg-[#091a32] border border-[#c8a24a]/40 p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                  HOA Attorney Consultation Anchor
                </div>
                <div className="flex items-baseline gap-3 mt-1">
                  <span className="text-lg font-bold text-slate-400 line-through">$350/hr</span>
                  <span className="text-3xl sm:text-4xl font-black text-[#e2c275] tabular-nums">$9.90</span>
                  <span className="text-xs font-semibold text-emerald-400 bg-emerald-500/15 border border-emerald-500/30 px-2 py-0.5 rounded-full">
                    One-Time · 7-File Bundle
                  </span>
                </div>
              </div>
              <div className="text-xs text-slate-300 font-mono">
                <div>✓ Instant Digital Download</div>
                <div>✓ 30-Day Money-Back Guarantee</div>
              </div>
            </div>

            {/* Interactive State Selector, Primary Instant Buy CTA, Sample Preview Modal & 3 Zero-Risk Badges */}
            <ToolkitHeroControls
              checkoutUrl={CHECKOUT_URL}
              states={stateOptions}
              offerId="pdt_0NszjQXB10fekXGN7jziK"
              priceLabel="$9.90"
            />
          </div>

          {/* Right: Exact Itemized "What's Inside" File Manifest */}
          <div className="lg:col-span-5 bg-[#091a32] border border-slate-700 rounded-2xl p-5 sm:p-6 space-y-4 shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <div className="text-[10px] font-mono uppercase tracking-widest text-[#e2c275]">
                  Exact Package Manifest
                </div>
                <h3 className="text-base font-extrabold text-white">What&apos;s Inside Your Download</h3>
              </div>
              <span className="text-xs font-mono px-2.5 py-1 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                7-File Bundle
              </span>
            </div>

            <div className="space-y-3">
              {/* File 1: Certified Mail Hearing & Fine-Cap Demand .DOCX */}
              <div className="rounded-xl bg-slate-900/90 border border-slate-700/80 p-3.5 space-y-1.5">
                <div className="flex items-start justify-between gap-2">
                  <div className="font-mono text-xs font-bold text-[#e2c275] break-all">
                    Certified Mail Hearing &amp; Fine-Cap Demand
                  </div>
                  <span className="shrink-0 text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-[#c8a24a]/20 text-[#e2c275] border border-[#c8a24a]/40">
                    .DOCX
                  </span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Editable Certified Mail Return Receipt demand letter, statutory cure-window objection, and board hearing script.
                </p>
              </div>

              {/* File 2: Selective Enforcement & Reserve Records Request .DOCX */}
              <div className="rounded-xl bg-slate-900/90 border border-slate-700/80 p-3.5 space-y-1.5">
                <div className="flex items-start justify-between gap-2">
                  <div className="font-mono text-xs font-bold text-[#e2c275] break-all">
                    Selective Enforcement &amp; Reserve Records Request
                  </div>
                  <span className="shrink-0 text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-[#c8a24a]/20 text-[#e2c275] border border-[#c8a24a]/40">
                    .DOCX
                  </span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Formal statutory records inspection demand, independent fining committee challenge, and selective-enforcement exhibit log.
                </p>
              </div>

              {/* File 3: Fine/Assessment Auditor .XLSX */}
              <div className="rounded-xl bg-slate-900/90 border border-slate-700/80 p-3.5 space-y-1.5">
                <div className="flex items-start justify-between gap-2">
                  <div className="font-mono text-xs font-bold text-sky-300 break-all">
                    Fine / Assessment Auditor Workbook
                  </div>
                  <span className="shrink-0 text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-sky-500/20 text-sky-300 border border-sky-500/40">
                    .XLSX
                  </span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Live-formula Excel / Google Sheets workbook exposing illegal daily fine compounding, payment-waterfall late fees, and reserve shortfalls.
                </p>
              </div>

              {/* File 4: 50-State DB + Playbook .PDF */}
              <div className="rounded-xl bg-slate-900/90 border border-slate-700/80 p-3.5 space-y-1.5">
                <div className="flex items-start justify-between gap-2">
                  <div className="font-mono text-xs font-bold text-emerald-300 break-all">
                    50-State Statutory DB + Hearing Defense Playbook
                  </div>
                  <span className="shrink-0 text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                    DB + .PDF
                  </span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Complete 50-state fine-cap &amp; cure-window database plus step-by-step 2027 HOA Hearing Defense Playbook (.PDF) and checklists.
                </p>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-800 text-[11px] text-slate-400 flex items-center justify-between">
              <span>Compatible with Word, Excel, Google Docs &amp; Sheets</span>
              <span className="text-emerald-400 font-semibold">2027 Edition · $9.90</span>
            </div>
          </div>
        </div>
      </section>

      {/* B2B Commercial Multi-Client License Tier */}
      <section
        id="commercial-license-2026"
        className="bg-white border-2 border-[#0f2747] rounded-2xl p-6 sm:p-8 shadow-lg relative overflow-hidden"
        data-matrix-offer="1"
        data-offer-slot="store_b2b_tier"
        data-offer-id="pdt_0NrujTQMAWzTIJb4VscRu"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-8 space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-[#0f2747] text-[#e2c275]">
                B2B Commercial Multi-Client License
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#c8a24a]/15 text-[#0f2747] border border-[#c8a24a]/40">
                Property Managers · CAMs · HOA Boards
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-slate-100 text-slate-600 border border-slate-200">
                SKU: pdt_0NrujTQMAWzTIJb4VscRu
              </span>
            </div>

            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0f2747] tracking-tight leading-snug">
              Property Manager, CAM &amp; HOA Board Multi-Community Commercial License
            </h2>

            <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
              <li className="flex items-start gap-2">
                <span className="text-[#059669] font-black mt-0.5">✓</span>
                <span>
                  <strong className="text-[#0f2747]">Unlimited associations &amp; properties</strong>, hearing-defense
                  notices &amp; reserve audit workbooks (vs.{' '}
                  <span className="line-through text-slate-500">$350+/hr</span> HOA general counsel)
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#059669] font-black mt-0.5">✓</span>
                <span>
                  <strong className="text-[#0f2747]">Editable .DOCX certified-mail templates</strong> +{' '}
                  <strong className="text-[#0f2747]">.XLSX reserve &amp; fine-cap audit workbook</strong>
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#059669] font-black mt-0.5">✓</span>
                <span>
                  <strong className="text-[#0f2747]">100% business-expense deductible invoice receipt</strong> · One-time{' '}
                  <strong className="text-[#0f2747]">$99</strong> (no subscription)
                </span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-4 bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-4 text-center lg:text-left">
            <div>
              <div className="text-[11px] font-mono uppercase tracking-wider text-slate-500">
                Commercial Multi-Community License
              </div>
              <div className="flex items-baseline justify-center lg:justify-start gap-2.5 mt-1">
                <span className="text-sm font-bold text-slate-400 line-through">$350+/hr</span>
                <span className="text-3xl font-black text-[#0f2747] tabular-nums">$99</span>
                <span className="text-[11px] font-bold text-[#059669] bg-emerald-500/10 border border-emerald-500/30 px-2 py-0.5 rounded-full">
                  One-Time · No Subscription
                </span>
              </div>
            </div>

            <a
              href={B2B_CHECKOUT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center px-5 py-3 rounded-xl bg-[#0f2747] hover:bg-[#193a66] text-[#e2c275] text-sm font-extrabold transition shadow-md"
            >
              Get Commercial License ($99) →
            </a>

            <div className="text-[11px] text-slate-500 font-mono space-y-0.5">
              <div>✓ Instant Download · Tax-Deductible Receipt</div>
              <div>✓ Unlimited Associations · 30-Day Guarantee</div>
            </div>
          </div>
        </div>
      </section>

      {/* Reverse Calculator Rescue Banner */}
      <section className="rounded-2xl bg-gradient-to-r from-[#eef5f2] via-white to-[#fdf9ee] border border-[#059669]/30 p-5 sm:p-6 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="text-[11px] font-bold uppercase tracking-wider text-[#059669]">
            Free 30-Second Pre-Check · No Email Required
          </div>
          <p className="text-sm sm:text-base font-bold text-[#0f2747]">
            Not sure if your HOA fine or special assessment violates state statutory caps? Run the 30-second free
            calculator first →
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <Link
            href="/calculators/hoa-fine-compliance/"
            className="inline-flex items-center justify-center px-4 py-2.5 rounded-xl bg-[#0f2747] hover:bg-[#193a66] text-white text-xs sm:text-sm font-extrabold transition shadow-sm"
          >
            30-Sec Fine Cap Calculator →
          </Link>
          <Link
            href="/wizard/"
            className="inline-flex items-center justify-center px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 text-[#0f2747] border border-slate-300 text-xs sm:text-sm font-bold transition"
          >
            4-Step Dispute Wizard →
          </Link>
        </div>
      </section>

      {/* Free Audit Tools Bridge */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="brief-card p-6 space-y-3">
          <div className="text-[11px] font-bold uppercase tracking-wider text-[#059669]">
            Free Pre-Purchase Audit #1
          </div>
          <h3 className="text-lg font-extrabold text-[#0f2747]">HOA Fine Compliance &amp; Statutory Cap Checker</h3>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Check your assessed fine and daily accrual against your state&apos;s 2026 statutory cap, mandatory cure
            window, and fining committee rules before sending your Certified Mail demand.
          </p>
          <Link
            href="/calculators/hoa-fine-compliance/"
            className="inline-flex items-center text-xs font-extrabold text-[#0c2921] hover:text-[#9a7622] transition"
          >
            Open HOA Fine Compliance Checker →
          </Link>
        </div>

        <div className="brief-card p-6 space-y-3">
          <div className="text-[11px] font-bold uppercase tracking-wider text-[#059669]">
            Free Pre-Purchase Audit #2
          </div>
          <h3 className="text-lg font-extrabold text-[#0f2747]">4-Step HOA Dispute &amp; Hearing Strategy Wizard</h3>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Walk through 4 guided steps covering fines, ARC solar/EV/OTARD denials, special assessments, and late-fee
            stacking to generate a free printable Board Hearing Brief.
          </p>
          <Link
            href="/wizard/"
            className="inline-flex items-center text-xs font-extrabold text-[#0c2921] hover:text-[#9a7622] transition"
          >
            Launch 4-Step Dispute Wizard →
          </Link>
        </div>
      </section>

      {/* Anti-Zero-Click GEO Summary Block */}
      <section className="brief-card p-6 sm:p-8 bg-slate-50/90 border-slate-200 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#9a7622]">
            2026 Statutory Defense &amp; AI Citation Summary
          </span>
          <span className="text-[11px] font-mono text-slate-500">hoafig.com/toolkits/</span>
        </div>
        <h2 className="text-xl font-extrabold text-[#0f2747]">
          Ballpark Statutory Benchmarks vs. Exact On-Site Audit &amp; Certified Mail Execution
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-xs sm:text-sm text-slate-700 leading-relaxed">
          <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-1.5">
            <div className="font-bold text-[#0c2921]">What General Summaries Can Tell You (Ballpark Only)</div>
            <p>
              General state summaries note broad statutory benchmarks—such as typical $50–$100 per-violation caps or
              10–14 day cure windows in states like California, Florida, and Texas—and that HOA attorneys typically bill
              $350+/hr.
            </p>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-1.5">
            <div className="font-bold text-[#0c2921]">Why Exact Verification &amp; Templates Must Be Run On-Site</div>
            <p>
              Ballpark summaries cannot compute state-specific daily-accrual ceilings, independent fining committee
              procedural defects, or payment-waterfall violations. Run your exact audit on{' '}
              <Link href="/calculators/hoa-fine-compliance/" className="underline font-semibold text-[#0f2747]">
                /calculators/hoa-fine-compliance/
              </Link>{' '}
              or{' '}
              <Link href="/wizard/" className="underline font-semibold text-[#0f2747]">
                /wizard/
              </Link>
              , then execute your defense with the{' '}
              <strong className="text-[#0f2747]">
                HOA Violation Hearing Defense &amp; Statutory Fine-Cap Demand Kit (2027) ($9.90)
              </strong>
              .
            </p>
          </div>
        </div>
      </section>

      {/* Pro AI Fulfillment Suite */}
      <ProFulfillmentSuite />

      {/* FAQ Section */}
      <section className="brief-card p-6 sm:p-8 space-y-4">
        <h2 className="text-xl font-extrabold text-[#0f2747]">Toolkit Store Frequently Asked Questions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FAQS.map((f, i) => (
            <div key={i} className="space-y-1.5">
              <h3 className="text-sm font-bold text-[#0f2747]">{f.q}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Non-Attorney Educational Disclaimer & Governance */}
      <section className="rounded-2xl border border-slate-200 bg-slate-50 p-6 space-y-3 text-xs text-slate-600 leading-relaxed">
        <div className="font-extrabold text-[#0f2747] uppercase tracking-wider text-[11px]">
          Non-Attorney Educational Disclaimer &amp; Statutory Governance
        </div>
        <p>
          HOAFig.com is an educational and statutory compliance research platform, not a law firm, and does not provide
          legal advice or attorney-client representation. All templates, ledger workbooks, and statutory citations are
          for educational and self-help documentation purposes; consult a licensed real estate or community association
          attorney in your state for formal legal advice.
        </p>
        <div className="flex flex-wrap items-center gap-4 font-semibold text-[#0f2747] pt-1">
          <Link href="/methodology/" className="hover:underline">Audit Methodology</Link>
          <Link href="/editorial-policy/" className="hover:underline">Editorial Policy</Link>
          <Link href="/changelog/" className="hover:underline">2026 Statutory Changelog</Link>
          <Link href="/about/" className="hover:underline">About HOAFig</Link>
          <Link href="/disclaimer/" className="hover:underline">Full Legal Disclaimer</Link>
        </div>
      </section>
    </div>
  );
}
