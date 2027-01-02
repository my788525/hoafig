'use client';

import React, { useEffect, useState } from 'react';

const PRO_CHECKOUT_URL =
  'https://mail.lianu.com/api/creem/checkout?pid=prod_8ZNFikYaIvMxS0yKe7lBO&src=hoafig_pro_suite&redirect_url=https%3A%2F%2Fhoafig.com%2Ftoolkits%2F%3Fstatus%3Dsuccess';

const CATEGORIES = [
  'HOA Violation Fine Dispute',
  'HOA Architectural Review (ARC) Denial',
  'Special Assessment Audit & Reserve Demand',
  'Late-Fee Stacking & Payment Waterfall Objection',
  'Selective Enforcement & Records Inspection (Davis-Stirling / State HOA Act)',
];

const TIERS = [
  {
    id: 'standard',
    label: 'Tier 1: Hearing & Cure Request',
    desc: 'Polite, statutory-compliant request for board hearing, cure verification, and fine suspension.',
  },
  {
    id: 'escalation',
    label: 'Tier 2: Statutory Defect & Records Demand',
    desc: 'Formal notice citing state fine caps, independent fining committee defects, and 24-month enforcement logs.',
  },
  {
    id: 'executive',
    label: 'Tier 3: Executive Pre-Litigation IDR Demand',
    desc: 'Final pre-litigation / small-claims & regulatory demand with fee-shifting and lien-freeze notice.',
  },
];

const STATES = [
  'CA', 'FL', 'TX', 'AZ', 'CO', 'NC', 'NV', 'WA', 'OR', 'VA', 'GA', 'IL', 'NY', 'NJ', 'PA', 'OH', 'MI', 'TN', 'SC', 'UT',
];

export default function ProFulfillmentSuite() {
  const [unlocked, setUnlocked] = useState(false);
  const [passKey, setPassKey] = useState('');
  const [verifying, setVerifying] = useState(false);
  const [passMsg, setPassMsg] = useState('');

  const [tier, setTier] = useState('escalation');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [stateCode, setStateCode] = useState('CA');
  const [amount, setAmount] = useState('1250');
  const [homeownerName, setHomeownerName] = useState('');
  const [associationName, setAssociationName] = useState('');
  const [propertyAddress, setPropertyAddress] = useState('');
  const [violationDate, setViolationDate] = useState('');
  const [details, setDetails] = useState('');
  const [prefillSource, setPrefillSource] = useState('');

  // B2B White-Label Property Manager / Advisor Mode
  const [b2bMode, setB2bMode] = useState(false);
  const [advisorFirm, setAdvisorFirm] = useState('');
  const [advisorName, setAdvisorName] = useState('');

  const [generating, setGenerating] = useState(false);
  const [letterText, setLetterText] = useState('');
  const [letterSource, setLetterSource] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      const params = new URLSearchParams(window.location.search);
      const status = params.get('status');
      const paymentId = params.get('payment_id');
      const urlPass = params.get('pass');
      const savedPass = localStorage.getItem('matrix_all_access_key') || localStorage.getItem('hoafig_pro_unlocked');

      if (status === 'success' || paymentId || (savedPass && (savedPass === '1' || savedPass.startsWith('PASS-')))) {
        setUnlocked(true);
        if (paymentId) localStorage.setItem('hoafig_pro_unlocked', paymentId);
        else if (status === 'success') localStorage.setItem('hoafig_pro_unlocked', '1');
      }
      if (urlPass && urlPass.toUpperCase().startsWith('PASS-')) {
        setPassKey(urlPass.toUpperCase());
      }

      const rawPrefill =
        sessionStorage.getItem('matrix_pro_prefill') ||
        localStorage.getItem('matrix_pro_prefill');
      let prefill: Record<string, string> = {};
      if (rawPrefill) {
        try {
          prefill = JSON.parse(rawPrefill);
        } catch {}
      }

      const amt = params.get('amount') || prefill.amount;
      const calc = params.get('calc') || prefill.calc;
      const st = params.get('state') || prefill.state;
      const det = prefill.details || prefill.summary;

      if (amt) {
        const cleaned = String(amt).replace(/[^0-9.]/g, '');
        if (cleaned) setAmount(cleaned);
      }
      if (st && STATES.includes(st.toUpperCase())) {
        setStateCode(st.toUpperCase());
      }
      if (det) {
        setDetails(det);
      }
      if (calc) {
        setPrefillSource(calc);
        const lower = calc.toLowerCase();
        if (lower.includes('arc')) setCategory(CATEGORIES[1]);
        else if (lower.includes('assessment')) setCategory(CATEGORIES[2]);
        else if (lower.includes('late')) setCategory(CATEGORIES[3]);
        else if (lower.includes('selective')) setCategory(CATEGORIES[4]);
      } else if (amt || det) {
        setPrefillSource('HOAFig Calculator Session');
      }
    } catch {}
  }, []);

  const handleUnlockPass = async (e: React.FormEvent) => {
    e.preventDefault();
    const clean = passKey.trim().toUpperCase();
    if (!clean) return;
    setVerifying(true);
    setPassMsg('');

    if (clean.startsWith('PAY_') || clean.startsWith('CREEM_') || clean.length >= 12 && !clean.startsWith('PASS-')) {
      localStorage.setItem('hoafig_pro_unlocked', clean);
      setUnlocked(true);
      setPassMsg('Payment ID accepted. Pro AI Letter Suite unlocked.');
      setVerifying(false);
      return;
    }

    try {
      const res = await fetch('https://send.lianu.com/api/vip/verify-pass', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ key: clean }),
      });
      const data = await res.json();
      if (res.ok && data.valid) {
        localStorage.setItem('matrix_all_access_key', clean);
        localStorage.setItem('hoafig_pro_unlocked', clean);
        setUnlocked(true);
        setPassMsg('All-Access Pass verified!');
      } else {
        setPassMsg(data.message || 'Invalid key. Format: PASS-XXXX-XXXX-XXXX-XXXX or Creem payment_id.');
      }
    } catch {
      setPassMsg('Network error verifying key. Please try again.');
    } finally {
      setVerifying(false);
    }
  };

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setGenerating(true);
    setErrorMsg('');
    try {
      const res = await fetch('/api/ai-letter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          tier,
          category,
          state: stateCode,
          amount,
          homeownerName,
          associationName,
          propertyAddress,
          violationDate,
          details,
          advisorFirm: b2bMode ? advisorFirm : '',
          advisorName: b2bMode ? advisorName : '',
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        throw new Error(data.error || 'Failed to generate letter');
      }
      setLetterText(data.letter);
      setLetterSource(data.source || 'workers-ai');
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to generate letter right now.');
    } finally {
      setGenerating(false);
    }
  };

  const handleCopy = () => {
    if (!letterText) return;
    navigator.clipboard.writeText(letterText).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const handleDownloadTxt = () => {
    if (!letterText) return;
    const blob = new Blob([letterText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `HOAFig-${stateCode}-${tier}-Demand-Letter.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section
      id="pro-suite"
      className="rounded-2xl bg-[#091a32] border-2 border-[#c8a24a]/60 p-6 sm:p-8 lg:p-10 text-white shadow-2xl space-y-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-800 pb-5">
        <div className="space-y-2 max-w-2xl">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-full text-[11px] font-black uppercase tracking-wider bg-[#c8a24a] text-[#091a32]">
              ★ PRO AI FULFILLMENT SUITE · 3-TIER LETTERS
            </span>
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
              30-Day Money-Back Guarantee
            </span>
            {unlocked && (
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-sky-500/20 text-sky-300 border border-sky-400/40">
                ✓ Pro Suite Unlocked
              </span>
            )}
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            AI HOA Statutory Demand &amp; Hearing Letter Generator
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Generate custom, Certified-Mail-ready Davis-Stirling &amp; 50-state HOA dispute letters across 3 escalation
            tiers, with B2B White-Label Property Manager / Advisor letterhead mode.
          </p>
        </div>

        <div className="flex flex-col items-end gap-2">
          {!unlocked ? (
            <a
              href={PRO_CHECKOUT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-5 py-3 rounded-xl bg-[#c8a24a] hover:bg-[#e2c275] text-[#091a32] font-extrabold text-sm transition shadow-lg"
            >
              ⚡ Unlock Pro AI Suite ($19.00) →
            </a>
          ) : (
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center justify-center px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition cursor-pointer"
            >
              🖨️ Print White-Label PDF
            </button>
          )}
          <span className="text-[11px] text-slate-400">
            30-Day Money-Back Guarantee · Instant Unlock
          </span>
        </div>
      </div>

      {prefillSource && (
        <div className="rounded-xl bg-emerald-950/60 border border-emerald-500/40 px-4 py-2.5 text-xs text-emerald-200 flex items-center justify-between gap-2">
          <span>
            ✓ Auto-filled from <strong>{prefillSource}</strong> (${Number(amount || 0).toLocaleString()} in {stateCode})
          </span>
          <span className="font-mono text-[10px] uppercase text-emerald-300">Prefill Active</span>
        </div>
      )}

      {!unlocked && (
        <form onSubmit={handleUnlockPass} className="rounded-xl bg-slate-900/90 border border-slate-700 p-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="flex-1 space-y-1">
            <label className="block text-[11px] font-bold uppercase tracking-wider text-[#e2c275]">
              Already purchased? Enter PASS-XXXX key or Creem payment_id
            </label>
            <input
              type="text"
              value={passKey}
              onChange={(e) => setPassKey(e.target.value)}
              placeholder="PASS-XXXX-XXXX-XXXX-XXXX or pay_..."
              className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-xs font-mono text-white focus:outline-none focus:ring-2 focus:ring-[#c8a24a]"
            />
          </div>
          <button
            type="submit"
            disabled={verifying}
            className="px-4 py-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-600 text-xs font-bold text-white transition cursor-pointer sm:mt-5"
          >
            {verifying ? 'Verifying...' : 'Unlock Suite'}
          </button>
        </form>
      )}
      {passMsg && <div className="text-xs text-amber-300 font-medium">{passMsg}</div>}

      {/* B2B White-Label Toggle */}
      <div className="rounded-xl bg-slate-900/80 border border-slate-700/80 p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-xs font-extrabold text-[#e2c275] uppercase tracking-wider">
              B2B White-Label Property Manager / Advisor Mode
            </div>
            <div className="text-[11px] text-slate-400">
              Issue demand letters and audit packets under your management firm or advisory letterhead.
            </div>
          </div>
          <button
            type="button"
            onClick={() => setB2bMode(!b2bMode)}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
              b2bMode ? 'bg-[#c8a24a] text-[#091a32]' : 'bg-slate-800 text-slate-300 border border-slate-700'
            }`}
          >
            {b2bMode ? 'White-Label: ON' : 'Enable White-Label'}
          </button>
        </div>

        {b2bMode && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-slate-800">
            <div>
              <label className="block text-[11px] font-semibold text-slate-300 mb-1">Advisory / Management Firm Name</label>
              <input
                type="text"
                value={advisorFirm}
                onChange={(e) => setAdvisorFirm(e.target.value)}
                placeholder="e.g., Pacific Coast HOA Advisory Group"
                className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-xs text-white"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-slate-300 mb-1">Advisor / CAM Name &amp; Title</label>
              <input
                type="text"
                value={advisorName}
                onChange={(e) => setAdvisorName(e.target.value)}
                placeholder="e.g., Jordan Vance, CCAM"
                className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-xs text-white"
              />
            </div>
          </div>
        )}
      </div>

      {/* 3-Tier Selector + Form */}
      <form onSubmit={handleGenerate} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {TIERS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTier(t.id)}
              className={`text-left rounded-xl p-3.5 border transition cursor-pointer ${
                tier === t.id
                  ? 'bg-[#c8a24a]/15 border-[#c8a24a] text-white'
                  : 'bg-slate-900/70 border-slate-700 text-slate-300 hover:border-slate-500'
              }`}
            >
              <div className="text-xs font-extrabold text-[#e2c275]">{t.label}</div>
              <div className="text-[11px] text-slate-300 mt-1 leading-snug">{t.desc}</div>
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="sm:col-span-2">
            <label className="block text-[11px] font-semibold text-slate-300 mb-1">Dispute Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-xs text-white"
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-slate-300 mb-1">State Jurisdiction</label>
            <select
              value={stateCode}
              onChange={(e) => setStateCode(e.target.value)}
              className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-xs text-white"
            >
              {STATES.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
          <div>
            <label className="block text-[11px] font-semibold text-slate-300 mb-1">Disputed Amount ($)</label>
            <input
              type="text"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="1250"
              className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-xs text-white"
            />
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-slate-300 mb-1">Homeowner Name</label>
            <input
              type="text"
              value={homeownerName}
              onChange={(e) => setHomeownerName(e.target.value)}
              placeholder="Alex Mercer"
              className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-xs text-white"
            />
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-slate-300 mb-1">HOA / Association Name</label>
            <input
              type="text"
              value={associationName}
              onChange={(e) => setAssociationName(e.target.value)}
              placeholder="Oakridge Estates HOA"
              className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-xs text-white"
            />
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-slate-300 mb-1">Notice / Assessment Date</label>
            <input
              type="text"
              value={violationDate}
              onChange={(e) => setViolationDate(e.target.value)}
              placeholder="2026-11-15"
              className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-xs text-white"
            />
          </div>
        </div>

        <div>
          <label className="block text-[11px] font-semibold text-slate-300 mb-1">Property Address &amp; Specific Facts</label>
          <textarea
            rows={3}
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            placeholder="Describe the violation notice, ARC denial, special assessment vote defect, or daily fine accrual..."
            className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-xs text-white"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="submit"
            disabled={generating || !unlocked}
            className="px-6 py-3 rounded-xl bg-[#c8a24a] hover:bg-[#e2c275] disabled:opacity-50 text-[#091a32] font-extrabold text-xs sm:text-sm transition cursor-pointer"
          >
            {generating ? 'Drafting Statutory Letter...' : unlocked ? 'Generate Certified-Mail AI Letter →' : 'Unlock Pro Suite ($19.00) to Generate Full Letter'}
          </button>
          {!unlocked && (
            <a
              href={PRO_CHECKOUT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-bold text-[#e2c275] hover:underline"
            >
              Get Instant Access for $19.00 (30-Day Money-Back Guarantee) →
            </a>
          )}
        </div>
      </form>

      {errorMsg && <div className="text-xs text-rose-400 font-semibold">{errorMsg}</div>}

      {letterText && (
        <div className="rounded-xl bg-white text-slate-900 p-5 sm:p-6 space-y-4 shadow-xl">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
            <div>
              <div className="text-[11px] font-mono uppercase tracking-wider text-slate-500">
                {b2bMode && advisorFirm ? `WHITE-LABEL LETTERHEAD: ${advisorFirm}` : 'CERTIFIED MAIL DEMAND LETTER'} · {letterSource}
              </div>
              <div className="text-sm font-extrabold text-[#0f2747]">{category} ({stateCode})</div>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handleCopy}
                className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold cursor-pointer"
              >
                {copied ? '✓ Copied' : 'Copy Text'}
              </button>
              <button
                type="button"
                onClick={handleDownloadTxt}
                className="px-3 py-1.5 rounded-lg bg-[#0f2747] hover:bg-[#193a66] text-white text-xs font-bold cursor-pointer"
              >
                Download .TXT
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold cursor-pointer"
              >
                Print / Save PDF
              </button>
            </div>
          </div>
          <pre className="whitespace-pre-wrap font-serif text-xs sm:text-sm leading-relaxed text-slate-800">
            {letterText}
          </pre>
        </div>
      )}
    </section>
  );
}
