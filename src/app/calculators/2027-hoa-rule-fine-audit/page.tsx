import type { Metadata } from 'next';
import Hoa2027RuleAuditCalc from '@/components/calculators/Hoa2027RuleAuditCalc';
import HoaEnforceabilityWizard from '@/components/calculators/HoaEnforceabilityWizard';
import StatutoryAuditStamp from '@/components/StatutoryAuditStamp';
import ToolPaywallDossier from '@/components/ToolPaywallDossier';
import TableExitCaptureStrip from '@/components/TableExitCaptureStrip';
import { JsonLd, breadcrumbJsonLd, faqJsonLd, webApplicationJsonLd } from '@/components/JsonLd';

export const metadata: Metadata = {
  title: '2027 HOA $100 Cap & 21-Day Rule Audit',
  description:
    'Audit HOA fines and rule changes against Minnesota HF 1268 / SF 1750 (effective Jan 1, 2027), California Civ. Code § 5850, and Florida § 720.305.',
  alternates: { canonical: '/calculators/2027-hoa-rule-fine-audit/' }
};

const FAQS = [
  {
    q: 'What does Minnesota HF 1268 / SF 1750 change for HOAs on January 1, 2027?',
    a: 'Effective January 1, 2027, Minnesota caps standard HOA rule-violation fines at $100, mandates a 21-day advance notice and homeowner comment period for rule changes, tightens board conflict-of-interest rules, and lowers thresholds to terminate single-family HOAs.'
  },
  {
    q: 'Can an HOA enforce a new rule passed without the statutory notice window?',
    a: 'No. Where state law mandates advance notice and homeowner comment periods (such as 21 days under MN HF 1268), rules adopted without proper notice are procedurally defective and unenforceable.'
  }
];

export default function Hoa2027RuleAuditPage() {
  return (
    <div className="container-exec py-10 space-y-8">
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: 'Home', url: '/' },
            { name: '2027 HOA Rule & Fine Audit', url: '/calculators/2027-hoa-rule-fine-audit/' }
          ]),
          webApplicationJsonLd({
            name: '2027 HOA $100 Fine Cap & 21-Day Rule-Change Audit',
            description: 'Audit 2027 HOA fine caps and rule-change notice periods.',
            url: '/calculators/2027-hoa-rule-fine-audit/'
          }),
          faqJsonLd(FAQS)
        ]}
      />

      <div className="space-y-2 border-b border-slate-200 pb-6 no-print">
        <div className="text-xs font-mono uppercase tracking-widest text-[#9a7622] font-bold">
          2027 HOA REFORM TRACKER · EFFECTIVE JAN 1, 2027
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0c2921] tracking-tight">
          2027 HOA $100 Fine Cap &amp; 21-Day Rule-Change Audit
        </h1>
        <p className="text-slate-600 max-w-3xl text-sm sm:text-base">
          Verify HOA fines and new board rules against 2027 statutory reforms (including Minnesota HF 1268 / SF 1750, California Civ. Code § 5850, and Florida § 720.305).
        </p>
      </div>

      <StatutoryAuditStamp />

      <section className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5 space-y-1.5 text-xs sm:text-sm text-slate-800">
        <div className="font-extrabold uppercase tracking-wider text-emerald-900 text-xs">Key Takeaways · Effective Jan 1, 2027</div>
        <ul className="list-disc pl-5 space-y-1">
          <li><strong>Minnesota HF 1268:</strong> Single HOA violations are capped at <strong>$100</strong>, late fees capped at <strong>$20 or 5%</strong>, delinquent interest capped at <strong>8%</strong>, and rule changes require <strong>21 days</strong> advance owner notice.</li>
          <li><strong>Procedural Voiding:</strong> Fines issued without statutory notice/hearing windows or exceeding state caps are legally unenforceable.</li>
        </ul>
      </section>

      <HoaEnforceabilityWizard />

      <Hoa2027RuleAuditCalc />

      <section className="brief-card p-6 sm:p-8 space-y-4">
        <h2 className="text-xl font-extrabold text-[#0c2921]">2027 HOA Reform FAQs</h2>
        <div className="space-y-3">
          {FAQS.map((f) => (
            <details key={f.q} className="border border-slate-200 rounded-xl p-4">
              <summary className="font-bold text-sm text-[#0c2921] cursor-pointer">{f.q}</summary>
              <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
        <TableExitCaptureStrip
          calculationType="2027 HOA Reform FAQ & Fine-Cap Checklist"
          summaryData="MN HF 1268 ($100 fine cap, 21-day notice) / CA Civ Code 5850 / FL 720.305"
        />
      </section>

      <div id="cure-demand-dossier">
        <ToolPaywallDossier
          badge="2027 Defense Kit · 7-File Bundle"
          title="HOA Violation Hearing Defense & Statutory Fine-Cap Demand Kit (2027)"
          desc="Download the 7-file .DOCX + .XLSX + 50-State DB + .PDF bundle: Certified Mail Hearing & Fine-Cap Demand .DOCX, Selective Enforcement & Reserve Records Request .DOCX, Fine/Assessment Auditor .XLSX, 50-State DB, and Playbook .PDF — only $9.90."
          price="$9.90"
          pid="pdt_0NszjQXB10fekXGN7jziK"
          ctaLabel="Get 7-File Hearing Defense Kit ($9.90) →"
          features={[
            'Certified Mail Hearing & Fine-Cap Demand (.DOCX)',
            'Selective Enforcement & Reserve Records Request (.DOCX)',
            'Fine / Assessment Auditor (.XLSX) + 50-State DB',
            '2027 HOA Hearing Defense Playbook (.PDF) · Only $9.90'
          ]}
        />
      </div>
    </div>
  );
}
