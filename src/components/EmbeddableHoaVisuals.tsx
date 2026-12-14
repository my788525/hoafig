'use client';

import { useState } from 'react';

interface VisualCardProps {
  id: string;
  title: string;
  subtitle: string;
  svgMarkup: string;
}

function VisualEmbedCard({ id, title, subtitle, svgMarkup }: VisualCardProps) {
  const [copied, setCopied] = useState(false);

  const embedSnippet = `<figure style="margin:0;max-width:760px;font-family:system-ui,-apple-system,sans-serif;">
  ${svgMarkup.trim()}
  <figcaption style="margin-top:8px;font-size:12px;color:#475569;">
    Source: <a href="https://hoafig.com/research/2026-2027-50-state-hoa-fine-cap-and-hearing-index/" target="_blank" rel="noopener">HOAFig 2026–2027 50-State HOA Fine Cap &amp; Hearing Index</a> (Free with Attribution).
  </figcaption>
</figure>`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(embedSnippet);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback for non-HTTPS local preview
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
      className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm space-y-4"
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-lg font-extrabold text-[#0c2921]">{title}</h2>
          <p className="text-xs text-slate-600">{subtitle}</p>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center justify-center rounded-lg bg-[#0c2921] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#143d32] transition-colors shrink-0"
        >
          {copied ? '✓ Copied Embed Code' : 'Copy Embed Code (Free with Attribution)'}
        </button>
      </div>

      <div
        className="overflow-x-auto rounded-lg border border-slate-100 bg-slate-50 p-3"
        dangerouslySetInnerHTML={{ __html: svgMarkup }}
      />
    </section>
  );
}

const DECISION_TREE_SVG = `<svg viewBox="0 0 720 300" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="HOA Fine Validity Decision Tree">
  <rect width="720" height="300" rx="10" fill="#f8fafc"/>
  <text x="20" y="28" font-size="14" font-weight="700" fill="#0c2921">HOA Fine Validity Decision Tree (2026–2027 Statutory Standard)</text>
  <rect x="20" y="50" width="190" height="56" rx="8" fill="#0c2921"/>
  <text x="115" y="74" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">1. Written Notice Sent?</text>
  <text x="115" y="92" text-anchor="middle" font-size="10" fill="#cbd5e1">Specific CC&amp;R / Rule Cited</text>
  <line x1="210" y1="78" x2="255" y2="78" stroke="#64748b" stroke-width="2"/>
  <text x="232" y="70" text-anchor="middle" font-size="10" font-weight="700" fill="#15803d">YES</text>
  <rect x="255" y="50" width="195" height="56" rx="8" fill="#0c2921"/>
  <text x="352" y="74" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">2. Statutory Hearing Window?</text>
  <text x="352" y="92" text-anchor="middle" font-size="10" fill="#cbd5e1">10–14+ Days Advance Notice</text>
  <line x1="450" y1="78" x2="495" y2="78" stroke="#64748b" stroke-width="2"/>
  <text x="472" y="70" text-anchor="middle" font-size="10" font-weight="700" fill="#15803d">YES</text>
  <rect x="495" y="50" width="205" height="56" rx="8" fill="#0c2921"/>
  <text x="597" y="74" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">3. Within State Fine Cap?</text>
  <text x="597" y="92" text-anchor="middle" font-size="10" fill="#cbd5e1">e.g. FL $100/day, $1,000 max</text>
  <line x1="115" y1="106" x2="115" y2="165" stroke="#dc2626" stroke-width="2"/>
  <text x="128" y="140" font-size="10" font-weight="700" fill="#dc2626">NO</text>
  <line x1="352" y1="106" x2="352" y2="165" stroke="#dc2626" stroke-width="2"/>
  <text x="365" y="140" font-size="10" font-weight="700" fill="#dc2626">NO</text>
  <line x1="597" y1="106" x2="597" y2="165" stroke="#dc2626" stroke-width="2"/>
  <text x="610" y="140" font-size="10" font-weight="700" fill="#dc2626">NO</text>
  <rect x="40" y="165" width="640" height="52" rx="8" fill="#fef2f2" stroke="#fecaca" stroke-width="1.5"/>
  <text x="360" y="188" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">PROCEDURAL DEFECT DETECTED — FINE LIKELY UNENFORCEABLE</text>
  <text x="360" y="206" text-anchor="middle" font-size="10" fill="#7f1d1d">Demand written cure/hearing record or cite state due-process statute before paying.</text>
  <rect x="495" y="232" width="205" height="48" rx="8" fill="#ecfdf5" stroke="#86efac" stroke-width="1.5"/>
  <text x="597" y="253" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">ALL YES → VALID FINE</text>
  <text x="597" y="269" text-anchor="middle" font-size="10" fill="#15803d">Verify board vote in minutes</text>
</svg>`;

const TIMELINE_SVG = `<svg viewBox="0 0 720 220" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="10 to 14 Day Hearing Notice Statutory Window Timeline">
  <rect width="720" height="220" rx="10" fill="#f8fafc"/>
  <text x="20" y="28" font-size="14" font-weight="700" fill="#0c2921">10 / 14-Day Hearing Notice Statutory Window Timeline</text>
  <line x1="55" y1="105" x2="665" y2="105" stroke="#0c2921" stroke-width="3"/>
  <circle cx="70" cy="105" r="9" fill="#0c2921"/>
  <text x="70" y="75" text-anchor="middle" font-size="11" font-weight="700" fill="#0c2921">Day 0</text>
  <text x="70" y="135" text-anchor="middle" font-size="10" fill="#334155">Written Notice</text>
  <text x="70" y="149" text-anchor="middle" font-size="10" fill="#64748b">Mailed / Delivered</text>
  <circle cx="270" cy="105" r="9" fill="#c8a24a"/>
  <text x="270" y="75" text-anchor="middle" font-size="11" font-weight="700" fill="#9a7622">Day 10 (CA / NC)</text>
  <text x="270" y="135" text-anchor="middle" font-size="10" fill="#334155">Min. Notice Floor</text>
  <text x="270" y="149" text-anchor="middle" font-size="10" fill="#64748b">Cal. Civ. Code § 5855</text>
  <circle cx="460" cy="105" r="9" fill="#0284c7"/>
  <text x="460" y="75" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">Day 14 (FL / VA)</text>
  <text x="460" y="135" text-anchor="middle" font-size="10" fill="#334155">14-Day Hearing Window</text>
  <text x="460" y="149" text-anchor="middle" font-size="10" fill="#64748b">Fla. Stat. § 720.305</text>
  <circle cx="645" cy="105" r="9" fill="#15803d"/>
  <text x="645" y="75" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">Post-Hearing</text>
  <text x="645" y="135" text-anchor="middle" font-size="10" fill="#334155">Fine Levied Only</text>
  <text x="645" y="149" text-anchor="middle" font-size="10" fill="#64748b">After Written Decision</text>
  <rect x="20" y="172" width="680" height="32" rx="6" fill="#fefce8" stroke="#fde047"/>
  <text x="360" y="192" text-anchor="middle" font-size="10.5" font-weight="600" fill="#854d0e">Note: Texas (Tex. Prop. Code § 209.006) requires 30 days to request a hearing; Arizona (A.R.S. § 33-1803) provides 21 days.</text>
</svg>`;

const TOP15_CAP_SVG = `<svg viewBox="0 0 720 340" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Top-15 State HOA Fine Cap Comparison">
  <rect width="720" height="340" rx="10" fill="#f8fafc"/>
  <text x="20" y="28" font-size="14" font-weight="700" fill="#0c2921">Top-15 Regulated States: Statutory HOA Fine Caps &amp; Notice Floors</text>
  <g font-size="10.5" fill="#1e293b">
    <text x="20" y="58" font-weight="700">State</text>
    <text x="155" y="58" font-weight="700">Statutory Fine Cap</text>
    <text x="395" y="58" font-weight="700">Min. Hearing Notice</text>
    <text x="550" y="58" font-weight="700">Primary Code</text>
    <line x1="20" y1="65" x2="700" y2="65" stroke="#cbd5e1"/>
    <text x="20" y="84">Florida</text><text x="155" y="84">$100/day ($1,000 max)</text><text x="395" y="84">14 days</text><text x="550" y="84">Fla. Stat. § 720.305</text>
    <text x="20" y="102">California</text><text x="155" y="102">Reasonable schedule</text><text x="395" y="102">10 days</text><text x="550" y="102">Cal. Civ. Code § 5855</text>
    <text x="20" y="120">Texas</text><text x="155" y="120">Reasonable (cure req.)</text><text x="395" y="120">30 days to request</text><text x="550" y="120">Tex. Prop. Code § 209.006</text>
    <text x="20" y="138">Arizona</text><text x="155" y="138">Reasonable (no cap)</text><text x="395" y="138">21 days</text><text x="550" y="138">A.R.S. § 33-1803</text>
    <text x="20" y="156">North Carolina</text><text x="155" y="156">$100/day</text><text x="395" y="156">Hearing req.</text><text x="550" y="156">N.C.G.S. § 47F-3-107.1</text>
    <text x="20" y="174">Virginia</text><text x="155" y="174">$50 single / $10/day (90d)</text><text x="395" y="174">14 days</text><text x="550" y="174">Va. Code § 55.1-1819</text>
    <text x="20" y="192">Nevada</text><text x="155" y="192">$100/violation ($1,000)</text><text x="395" y="192">10 days</text><text x="550" y="192">NRS 116.31031</text>
    <text x="20" y="210">Colorado</text><text x="155" y="210">$500 max (non-safety)</text><text x="395" y="210">30-day cure (2x)</text><text x="550" y="210">C.R.S. § 38-33.3-209.5</text>
    <text x="20" y="228">Maryland</text><text x="155" y="228">Reasonable</text><text x="395" y="228">15 days</text><text x="550" y="228">Md. Code, Real Prop. § 11B-111.10</text>
    <text x="20" y="246">Washington</text><text x="155" y="246">Reasonable</text><text x="395" y="246">Hearing req.</text><text x="550" y="246">RCW 64.38.020</text>
    <text x="20" y="264">Oregon</text><text x="155" y="264">Reasonable</text><text x="395" y="264">Hearing req.</text><text x="550" y="264">ORS 94.630</text>
    <text x="20" y="282">Utah</text><text x="155" y="282">Reasonable</text><text x="395" y="282">48-hr cure + hearing</text><text x="550" y="282">Utah Code § 57-8a-208</text>
    <text x="20" y="300">Minnesota</text><text x="155" y="300">Reasonable</text><text x="395" y="300">Hearing req.</text><text x="550" y="300">Minn. Stat. § 515B.3-102</text>
    <text x="20" y="318">Illinois / Georgia</text><text x="155" y="318">Reasonable</text><text x="395" y="318">Notice &amp; hearing</text><text x="550" y="318">765 ILCS 160 / O.C.G.A. § 44-3-223</text>
  </g>
</svg>`;

export default function EmbeddableHoaVisuals() {
  return (
    <div className="space-y-6">
      <VisualEmbedCard
        id="decision-tree"
        title="1. HOA Fine Validity Decision Tree SVG"
        subtitle="3-step statutory due-process check: written violation specifics, hearing notice window, and state fine cap."
        svgMarkup={DECISION_TREE_SVG}
      />
      <VisualEmbedCard
        id="hearing-timeline"
        title="2. 10/14-Day Hearing Notice Statutory Window Timeline SVG"
        subtitle="Visualizes mandatory advance notice floors across CA (10 days), FL/VA (14 days), AZ (21 days), and TX (30 days)."
        svgMarkup={TIMELINE_SVG}
      />
      <VisualEmbedCard
        id="top15-caps"
        title="3. Top-15 State Fine Cap Comparison SVG"
        subtitle="Side-by-side statutory fine caps, hearing notice floors, and primary state code citations."
        svgMarkup={TOP15_CAP_SVG}
      />
    </div>
  );
}
