'use client';

import { useState } from 'react';

interface VisualCardProps {
  id: string;
  title: string;
  subtitle: string;
  svgMarkup: string;
  canonicalUrl?: string;
}

export function VisualEmbedCard({
  id,
  title,
  subtitle,
  svgMarkup,
  canonicalUrl = 'https://hoafig.com/research/2026-2027-50-state-hoa-fine-cap-and-hearing-index/',
}: VisualCardProps) {
  const [copied, setCopied] = useState(false);

  const embedSnippet = `<figure style="margin:0;max-width:760px;font-family:system-ui,-apple-system,sans-serif;">
  ${svgMarkup.trim()}
  <figcaption style="margin-top:8px;font-size:12px;color:#334155;">
    Source: <a href="${canonicalUrl}" target="_blank" rel="noopener">HOAFig 2026–2027 50-State HOA Fine Cap &amp; Hearing Index</a> (Free with Attribution).
  </figcaption>
</figure>`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(embedSnippet);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = embedSnippet;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <section
      id={id}
      className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 shadow-sm space-y-4"
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-base sm:text-lg font-extrabold text-[#0c2921]">{title}</h2>
          <p className="text-xs text-slate-700 mt-0.5">{subtitle}</p>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center justify-center rounded-lg bg-[#0c2921] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#143d32] transition-colors shrink-0 cursor-pointer"
        >
          {copied ? '✓ Copied Embed Code' : 'Copy Embed Code (Free with Attribution)'}
        </button>
      </div>

      <div
        className="w-full overflow-hidden rounded-lg border border-slate-200 bg-slate-50 p-2 sm:p-3"
        dangerouslySetInnerHTML={{ __html: svgMarkup }}
      />
    </section>
  );
}

const DECISION_TREE_SVG = `<svg viewBox="0 0 720 310" width="720" height="310" style="width:100%;height:auto;display:block" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="HOA Fine Validity and Procedural Defect Decision Tree">
  <title>HOA Fine Validity &amp; Procedural Defect Decision Tree (2026–2027 Statutory Standard)</title>
  <rect width="720" height="310" rx="10" fill="#f8fafc"/>
  <text x="20" y="28" font-size="14" font-weight="700" fill="#0c2921">HOA Fine Validity &amp; Procedural Defect Decision Tree (2026–2027)</text>
  <rect x="20" y="50" width="190" height="58" rx="8" fill="#0c2921"/>
  <text x="115" y="74" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">1. Written Notice Sent?</text>
  <text x="115" y="92" text-anchor="middle" font-size="10" fill="#e2e8f0">Specific CC&amp;R / Rule Cited</text>
  <line x1="210" y1="79" x2="255" y2="79" stroke="#334155" stroke-width="2"/>
  <text x="232" y="71" text-anchor="middle" font-size="10" font-weight="700" fill="#166534">YES</text>
  <rect x="255" y="50" width="195" height="58" rx="8" fill="#0c2921"/>
  <text x="352" y="74" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">2. Statutory Hearing Window?</text>
  <text x="352" y="92" text-anchor="middle" font-size="10" fill="#e2e8f0">10–14+ Days Advance Notice</text>
  <line x1="450" y1="79" x2="495" y2="79" stroke="#334155" stroke-width="2"/>
  <text x="472" y="71" text-anchor="middle" font-size="10" font-weight="700" fill="#166534">YES</text>
  <rect x="495" y="50" width="205" height="58" rx="8" fill="#0c2921"/>
  <text x="597" y="74" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">3. Within State Fine Cap?</text>
  <text x="597" y="92" text-anchor="middle" font-size="10" fill="#e2e8f0">e.g. FL $100/day, $1,000 max</text>
  <line x1="115" y1="108" x2="115" y2="168" stroke="#b91c1c" stroke-width="2"/>
  <text x="128" y="142" font-size="10" font-weight="700" fill="#b91c1c">NO</text>
  <line x1="352" y1="108" x2="352" y2="168" stroke="#b91c1c" stroke-width="2"/>
  <text x="365" y="142" font-size="10" font-weight="700" fill="#b91c1c">NO</text>
  <line x1="597" y1="108" x2="597" y2="168" stroke="#b91c1c" stroke-width="2"/>
  <text x="610" y="142" font-size="10" font-weight="700" fill="#b91c1c">NO</text>
  <rect x="30" y="168" width="660" height="54" rx="8" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.5"/>
  <text x="360" y="191" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">PROCEDURAL DEFECT DETECTED — FINE LIKELY UNENFORCEABLE</text>
  <text x="360" y="209" text-anchor="middle" font-size="10" fill="#7f1d1d">Demand written cure/hearing record or cite state due-process statute before paying.</text>
  <rect x="485" y="236" width="215" height="52" rx="8" fill="#ecfdf5" stroke="#4ade80" stroke-width="1.5"/>
  <text x="592" y="258" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">ALL YES → VALID FINE</text>
  <text x="592" y="275" text-anchor="middle" font-size="10" fill="#14532d">Verify board vote in minutes</text>
</svg>`;

const TIMELINE_SVG = `<svg viewBox="0 0 720 225" width="720" height="225" style="width:100%;height:auto;display:block" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Statutory Hearing Notice Window 10d and 14d Timeline">
  <title>Statutory Hearing Notice Window (10d / 14d) Timeline</title>
  <rect width="720" height="225" rx="10" fill="#f8fafc"/>
  <text x="20" y="28" font-size="14" font-weight="700" fill="#0c2921">Statutory Hearing Notice Window (10d / 14d) Timeline</text>
  <line x1="65" y1="105" x2="655" y2="105" stroke="#0c2921" stroke-width="3"/>
  <circle cx="75" cy="105" r="9" fill="#0c2921"/>
  <text x="75" y="75" text-anchor="middle" font-size="11" font-weight="700" fill="#0c2921">Day 0</text>
  <text x="75" y="135" text-anchor="middle" font-size="10" fill="#1e293b">Written Notice</text>
  <text x="75" y="149" text-anchor="middle" font-size="10" fill="#475569">Mailed / Delivered</text>
  <circle cx="270" cy="105" r="9" fill="#854d0e"/>
  <text x="270" y="75" text-anchor="middle" font-size="11" font-weight="700" fill="#854d0e">Day 10 (CA / NC)</text>
  <text x="270" y="135" text-anchor="middle" font-size="10" fill="#1e293b">Min. Notice Floor</text>
  <text x="270" y="149" text-anchor="middle" font-size="10" fill="#475569">Cal. Civ. Code § 5855</text>
  <circle cx="460" cy="105" r="9" fill="#0369a1"/>
  <text x="460" y="75" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">Day 14 (FL / VA)</text>
  <text x="460" y="135" text-anchor="middle" font-size="10" fill="#1e293b">14-Day Hearing Window</text>
  <text x="460" y="149" text-anchor="middle" font-size="10" fill="#475569">Fla. Stat. § 720.305</text>
  <circle cx="645" cy="105" r="9" fill="#166534"/>
  <text x="645" y="75" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">Post-Hearing</text>
  <text x="645" y="135" text-anchor="middle" font-size="10" fill="#1e293b">Fine Levied Only</text>
  <text x="645" y="149" text-anchor="middle" font-size="10" fill="#475569">After Written Decision</text>
  <rect x="20" y="172" width="680" height="34" rx="6" fill="#fefce8" stroke="#eab308"/>
  <text x="360" y="193" text-anchor="middle" font-size="10.5" font-weight="600" fill="#713f12">Note: Texas (Tex. Prop. Code § 209.006) requires 30 days to request a hearing; Arizona (A.R.S. § 33-1803) provides 21 days.</text>
</svg>`;

const TOP15_CAP_BAR_SVG = `<svg viewBox="0 0 720 460" width="720" height="460" style="width:100%;height:auto;display:block" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Top-15 State Statutory Fine Cap Comparison Bar Chart">
  <title>Top-15 State Statutory HOA Fine Cap Comparison Bar Chart</title>
  <rect width="720" height="460" rx="10" fill="#f8fafc"/>
  <text x="20" y="28" font-size="14" font-weight="700" fill="#0c2921">Top-15 State Statutory HOA Fine Cap Comparison (2026–2027)</text>
  <text x="20" y="46" font-size="10.5" fill="#334155">Bar length reflects statutory aggregate or daily fine ceiling; un-capped states require &quot;reasonable&quot; schedules.</text>
  <g font-size="10.5" fill="#0f172a">
    <text x="20" y="78" font-weight="700">Florida</text>
    <rect x="145" y="67" width="320" height="14" rx="3" fill="#0c2921"/>
    <text x="473" y="78" font-weight="600">$100/day · $1,000 max (14d notice)</text>

    <text x="20" y="102" font-weight="700">Nevada</text>
    <rect x="145" y="91" width="320" height="14" rx="3" fill="#0c2921"/>
    <text x="473" y="102" font-weight="600">$100/viol · $1,000 max (10d notice)</text>

    <text x="20" y="126" font-weight="700">Virginia</text>
    <rect x="145" y="115" width="288" height="14" rx="3" fill="#0f766e"/>
    <text x="441" y="126" font-weight="600">$50 single / $10/day up to $900 (14d)</text>

    <text x="20" y="150" font-weight="700">Colorado</text>
    <rect x="145" y="139" width="160" height="14" rx="3" fill="#0369a1"/>
    <text x="313" y="150" font-weight="600">$500 max non-safety (30d cure x2)</text>

    <text x="20" y="174" font-weight="700">California</text>
    <rect x="145" y="163" width="110" height="14" rx="3" fill="#166534"/>
    <text x="263" y="174" font-weight="600">$100/viol AB 130 cap (10d notice)</text>

    <text x="20" y="198" font-weight="700">North Carolina</text>
    <rect x="145" y="187" width="110" height="14" rx="3" fill="#166534"/>
    <text x="263" y="198" font-weight="600">$100/day after hearing (N.C.G.S. 47F)</text>

    <text x="20" y="222" font-weight="700">Texas</text>
    <rect x="145" y="211" width="180" height="14" rx="3" fill="#854d0e"/>
    <text x="333" y="222" font-weight="600">Reasonable + 30d hearing request</text>

    <text x="20" y="246" font-weight="700">Arizona</text>
    <rect x="145" y="235" width="180" height="14" rx="3" fill="#854d0e"/>
    <text x="333" y="246" font-weight="600">Reasonable + 21d notice (ARS 33-1803)</text>

    <text x="20" y="270" font-weight="700">Maryland</text>
    <rect x="145" y="259" width="180" height="14" rx="3" fill="#475569"/>
    <text x="333" y="270" font-weight="600">Reasonable + 15d notice (Real Prop.)</text>

    <text x="20" y="294" font-weight="700">Washington</text>
    <rect x="145" y="283" width="180" height="14" rx="3" fill="#475569"/>
    <text x="333" y="294" font-weight="600">Reasonable + hearing (RCW 64.38.020)</text>

    <text x="20" y="318" font-weight="700">Oregon</text>
    <rect x="145" y="307" width="180" height="14" rx="3" fill="#475569"/>
    <text x="333" y="318" font-weight="600">Reasonable + hearing (ORS 94.630)</text>

    <text x="20" y="342" font-weight="700">Utah</text>
    <rect x="145" y="331" width="180" height="14" rx="3" fill="#475569"/>
    <text x="333" y="342" font-weight="600">Reasonable + 48h cure (Utah 57-8a)</text>

    <text x="20" y="366" font-weight="700">Minnesota</text>
    <rect x="145" y="355" width="180" height="14" rx="3" fill="#475569"/>
    <text x="333" y="366" font-weight="600">Reasonable + hearing (Minn. 515B)</text>

    <text x="20" y="390" font-weight="700">Illinois</text>
    <rect x="145" y="379" width="180" height="14" rx="3" fill="#475569"/>
    <text x="333" y="390" font-weight="600">Reasonable + notice (765 ILCS 160)</text>

    <text x="20" y="414" font-weight="700">Georgia</text>
    <rect x="145" y="403" width="180" height="14" rx="3" fill="#475569"/>
    <text x="333" y="414" font-weight="600">Reasonable + notice (OCGA 44-3-223)</text>
  </g>
  <text x="20" y="444" font-size="10" fill="#475569">Source: HOAFig 2026–2027 Statutory Index · Verify local CC&amp;Rs for stricter caps.</text>
</svg>`;

export function HoaDecisionTreeVisual() {
  return (
    <VisualEmbedCard
      id="decision-tree"
      title="HOA Fine Validity & Procedural Defect Decision Tree"
      subtitle="3-step statutory due-process check: written violation specifics, hearing notice window, and state fine cap."
      svgMarkup={DECISION_TREE_SVG}
      canonicalUrl="https://hoafig.com/"
    />
  );
}

export function HearingTimelineVisual() {
  return (
    <VisualEmbedCard
      id="hearing-timeline"
      title="Statutory Hearing Notice Window (10d/14d) Timeline"
      subtitle="Visualizes mandatory advance notice floors across CA (10 days), FL/VA (14 days), AZ (21 days), and TX (30 days)."
      svgMarkup={TIMELINE_SVG}
      canonicalUrl="https://hoafig.com/guides/"
    />
  );
}

export function Top15FineCapBarVisual() {
  return (
    <VisualEmbedCard
      id="top15-caps"
      title="Top-15 State Statutory Fine Cap Comparison Bar Chart"
      subtitle="Side-by-side statutory fine caps, hearing notice floors, and primary state code citations."
      svgMarkup={TOP15_CAP_BAR_SVG}
      canonicalUrl="https://hoafig.com/guides/"
    />
  );
}

export default function EmbeddableHoaVisuals() {
  return (
    <div className="space-y-6">
      <HoaDecisionTreeVisual />
      <HearingTimelineVisual />
      <Top15FineCapBarVisual />
    </div>
  );
}
