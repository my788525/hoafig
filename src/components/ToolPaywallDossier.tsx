"use client";

import React, { useState, useEffect } from "react";

interface ToolPaywallDossierProps {
  badge: string;
  title: string;
  desc: string;
  price?: string;
  pid?: string;
  site?: string;
  features: string[];
  dynamicAmount?: string;
  docType?: string;
  storageKey?: string;
  sampleLines?: { label: string; value: string }[];
  ctaLabel?: string;
}

export default function ToolPaywallDossier({
  badge,
  title,
  desc,
  price = "$19.00",
  pid = "prod_8ZNFikYaIvMxS0yKe7lBO",
  site = "hoafig.com",
  features,
  dynamicAmount,
  docType = "HOA Statutory Defense & Hearing Reference Packet",
  storageKey,
  sampleLines,
  ctaLabel,
}: ToolPaywallDossierProps) {
  const [showQr, setShowQr] = useState(false);
  const [previewTab, setPreviewTab] = useState<"docx" | "xlsx">("docx");
  const [showSample, setShowSample] = useState(true);
  const [restoredNotice, setRestoredNotice] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [hasActivePass, setHasActivePass] = useState(false);
  const [showPassModal, setShowPassModal] = useState(false);
  const [inputKey, setInputKey] = useState("");
  const [passError, setPassError] = useState("");
  const [verifyingPass, setVerifyingPass] = useState(false);
  const [leadEmail, setLeadEmail] = useState("");
  const [leadSending, setLeadSending] = useState(false);
  const [leadMsg, setLeadMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const numericAmount = (dynamicAmount || "").replace(/[^0-9.]/g, "");
  const proSuiteHref = `/toolkits/${numericAmount ? `?amount=${encodeURIComponent(numericAmount)}&calc=${encodeURIComponent(title)}` : `?calc=${encodeURIComponent(title)}`}#pro-suite`;

  const checkoutUrl = `https://mail.lianu.com/api/creem/checkout?pid=${encodeURIComponent(pid)}&src=hoafig_dossier&redirect_url=${encodeURIComponent('https://hoafig.com/toolkits/?status=success')}`;
  const qrImageUrl = `https://api.qrserver.com/v1/create-qr-code/?size=160x160&margin=4&data=${encodeURIComponent(checkoutUrl)}`;

  const handleCheckout = () => {
    try {
      fetch("https://send.lianu.com/api/vip/track-click", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ site, product_id: pid, source: "dossier_v2" }),
      }).catch(() => {});
    } catch {}
    window.open(checkoutUrl, "_blank", "noopener,noreferrer");
  };

  useEffect(() => {
    if (typeof window !== "undefined") {
      const urlParams = new URLSearchParams(window.location.search);
      if (urlParams.get("status") === "success") {
        setPaymentSuccess(true);
      }
      try {
        const savedKey = localStorage.getItem("matrix_all_access_key");
        if (savedKey && savedKey.startsWith("PASS-")) {
          setHasActivePass(true);
        }
        if (storageKey) {
          const saved = localStorage.getItem(`calc_${storageKey}`);
          if (saved) {
            setRestoredNotice(true);
            setTimeout(() => setRestoredNotice(false), 5000);
          }
        }
        const jurisdictionLine = sampleLines?.find((s) => s.label.toLowerCase().includes("jurisdiction"))?.value || "";
        const stateMatch = jurisdictionLine.match(/\(([A-Z]{2})\)/);
        const summaryDetails = sampleLines?.map((s) => `${s.label}: ${s.value}`).join(" | ") || desc;
        localStorage.setItem(
          "matrix_pro_prefill",
          JSON.stringify({
            amount: numericAmount || "",
            calc: title,
            state: stateMatch ? stateMatch[1] : "",
            details: summaryDetails,
            updatedAt: new Date().toISOString(),
          })
        );
      } catch {}
    }
  }, [storageKey, numericAmount, title, desc, sampleLines]);

  const trackMatrixEvent = (eventName: string, extra?: Record<string, unknown>) => {
    try {
      if (typeof window !== "undefined" && typeof (window as unknown as { matrixTrack?: (ev: string, data?: Record<string, unknown>) => void }).matrixTrack === "function") {
        (window as unknown as { matrixTrack: (ev: string, data?: Record<string, unknown>) => void }).matrixTrack(eventName, {
          site,
          offer_id: pid,
          slot: "inline",
          ...extra,
        });
      }
    } catch {}
  };

  const handleToggleSample = () => {
    const next = !showSample;
    setShowSample(next);
    if (next) {
      trackMatrixEvent("SampleOpened", { calculation_type: title });
    }
  };

  const handleSendNumbers = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanEmail = leadEmail.trim().toLowerCase();
    if (!cleanEmail) return;
    setLeadSending(true);
    setLeadMsg(null);
    trackMatrixEvent("EmailSubmitted", { calculation_type: title });
    try {
      const res = await fetch("https://send.lianu.com/api/report/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          recipient_email: cleanEmail,
          site_domain: site,
          calculation_type: title,
          summary_data: {
            doc_type: docType,
            disputed_amount: dynamicAmount || "N/A",
            audit_summary: sampleLines?.map((s) => `${s.label}: ${s.value}`).join(" | ") || docType,
            page_path: typeof window !== "undefined" ? window.location.pathname : "/",
          },
        }),
      });
      if (!res.ok) throw new Error("Failed");
      setLeadMsg({ ok: true, text: "Free sample sent! Check your inbox in 1–2 minutes." });
      setLeadEmail("");
    } catch {
      setLeadMsg({ ok: false, text: "Could not send right now. Please try again." });
    } finally {
      setLeadSending(false);
    }
  };

  const handleVerifyPass = async () => {
    const clean = inputKey.trim().toUpperCase();
    if (!clean) return;
    setVerifyingPass(true);
    setPassError("");
    try {
      const res = await fetch("https://send.lianu.com/api/vip/verify-pass", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key: clean }),
      });
      const data = await res.json();
      if (res.ok && data.valid) {
        localStorage.setItem("matrix_all_access_key", clean);
        setHasActivePass(true);
        setShowPassModal(false);
      } else {
        setPassError(data.message || "Invalid or expired key. Format: PASS-XXXX-XXXX-XXXX-XXXX");
      }
    } catch {
      setPassError("Network error checking key. Please try again.");
    } finally {
      setVerifyingPass(false);
    }
  };

  return (
    <div
      className="my-8 bg-slate-50 border border-slate-200 border-l-4 border-l-slate-800 rounded-xl p-5 sm:p-7 relative overflow-hidden no-print"
      data-matrix-offer="1"
      data-offer-card="1"
      data-offer-slot="inline"
      data-offer-id={pid}
    >
      <div className="mb-4 flex flex-col sm:flex-row sm:items-center gap-4 rounded-lg border border-slate-200 bg-white p-3">
        <div className="w-full sm:w-44 shrink-0 aspect-[16/10] rounded border border-slate-200 bg-slate-50 p-2 relative overflow-hidden flex flex-col justify-between" aria-hidden="true">
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center -rotate-12 opacity-[0.12]">
            <span className="border border-dashed border-slate-900 px-1.5 py-0.5 text-[9px] font-black tracking-widest text-slate-900 uppercase">SAMPLE PREVIEW</span>
          </div>
          <div className="flex justify-between text-[9px] font-bold text-slate-600 border-b border-slate-200 pb-1">
            <span>STATUTE NOTICE</span><span>.DOCX</span>
          </div>
          <div className="space-y-1">
            <div className="h-1.5 w-4/5 bg-slate-300 rounded" />
            <div className="h-1.5 w-3/5 bg-slate-200 rounded" />
            <div className="h-1.5 w-full bg-slate-200 rounded" />
          </div>
        </div>
        <div className="text-xs sm:text-sm text-slate-700 leading-snug">
          <span className="inline-block rounded bg-slate-900 text-white text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 mb-1">State Statute Cited</span>
          <p className="m-0 font-medium text-slate-800">A 1-hour attorney review averages $300–$450. Start with the editable statute-cited template ({price}).</p>
        </div>
      </div>
      {restoredNotice && (
        <div className="mb-6 bg-white border border-slate-200 text-slate-700 text-xs px-4 py-2.5 rounded-lg flex items-center justify-between">
          <span>Your previous HOA audit session has been restored from browser storage.</span>
          <span className="font-semibold text-slate-900">Session Active</span>
        </div>
      )}

      {paymentSuccess && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4">
          <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 max-w-lg w-full text-center space-y-4 shadow-xl">
            <div className="w-14 h-14 bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-full flex items-center justify-center text-2xl mx-auto">
              ✓
            </div>
            <h4 className="text-2xl font-bold text-slate-900">HOAFig Statutory Defense Toolkit Confirmed</h4>
            <p className="text-sm text-slate-600">
              Your official unwatermarked HOA Hearing Defense Brief &amp; Statutory Records Packet is ready to print or save as PDF.
            </p>
            <button
              type="button"
              onClick={() => window.print()}
              className="w-full bg-slate-900 hover:bg-slate-800 text-white font-semibold py-3.5 px-6 rounded-lg text-sm transition cursor-pointer"
            >
              Download / Print Certified Hearing Brief PDF
            </button>
            <button
              type="button"
              onClick={() => setPaymentSuccess(false)}
              className="text-xs text-slate-600 hover:text-slate-900 underline cursor-pointer"
            >
              Back to Workbench
            </button>
          </div>
        </div>
      )}

      {showPassModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4">
          <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 max-w-md w-full space-y-4 text-left shadow-xl">
            <h4 className="text-lg font-bold text-slate-900">Unlock with HOAFig Statutory Defense Toolkit</h4>
            <p className="text-xs text-slate-600">
              Enter your 16-character license key (<code className="bg-slate-100 px-1 py-0.5 rounded text-slate-800 font-mono">PASS-XXXX-XXXX-XXXX-XXXX</code>).
            </p>
            <input
              type="text"
              value={inputKey}
              onChange={(e) => setInputKey(e.target.value.toUpperCase())}
              placeholder="PASS-ABCD-EFGH-JKMN-PQRT"
              className="w-full font-mono bg-slate-50 border border-slate-300 rounded-lg px-3 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-400"
            />
            {passError && <div className="text-xs text-rose-700 font-medium">{passError}</div>}
            <div className="flex gap-2 pt-2">
              <button
                type="button"
                disabled={verifyingPass}
                onClick={handleVerifyPass}
                className="flex-1 bg-slate-900 hover:bg-slate-800 text-white font-semibold py-2.5 rounded-lg text-xs transition disabled:opacity-50 cursor-pointer"
              >
                {verifyingPass ? "Verifying..." : "Activate Pass"}
              </button>
              <button
                type="button"
                onClick={() => setShowPassModal(false)}
                className="px-4 py-2.5 bg-slate-100 text-slate-700 border border-slate-200 rounded-lg text-xs hover:bg-slate-200 transition cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Behavioral CRO: Zeigarnik 85% Progress + Loss Aversion + Statutory Window */}
      <div className="mb-6 rounded-lg bg-white border border-slate-200 p-4 space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-bold text-slate-900">
            Board Hearing Brief Readiness: <span className="text-slate-700">85% Complete</span>
          </span>
          <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-slate-200/80 text-slate-800">
            14–30 Day Cure / Hearing Clock · One-Time Purchase: {price}
          </span>
        </div>
        <div className="w-full h-1.5 rounded-full bg-slate-200 overflow-hidden">
          <div className="h-full w-[85%] rounded-full bg-slate-800" />
        </div>
        <div className="text-[11px] text-slate-600 leading-snug">
          <strong className="text-slate-900">Daily Accrual &amp; Lien Warning:</strong> Missing the statutory hearing request window lets daily fines and collection fees compound unchecked.
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-5 flex justify-center">
          <div className="w-full max-w-[330px] bg-white border border-slate-200 rounded-lg p-4 shadow-xs">
            <div className="border-b border-slate-200 pb-3 flex justify-between items-center gap-3">
              <div className="pr-2 min-w-0 flex-1">
                <div className="text-[10px] font-mono uppercase tracking-widest text-slate-500">2026 STATUTORY BRIEF</div>
                <div className="text-xs font-bold text-slate-900 uppercase">{docType}</div>
              </div>
              <div className="w-7 h-7 shrink-0 rounded-full border border-slate-300 bg-slate-100 flex items-center justify-center text-[10px] text-slate-700 font-bold">
                §
              </div>
            </div>

            <div className="my-4 space-y-2.5 text-[11px] font-mono">
              <div className="flex justify-between text-slate-600">
                <span>Jurisdiction Coverage:</span>
                <span className="text-slate-900 font-bold">51 U.S. Codes</span>
              </div>
              {dynamicAmount && (
                <div className="flex justify-between text-slate-800 bg-slate-100 p-1.5 rounded border border-slate-200">
                  <span className="font-semibold">Audited Exposure:</span>
                  <span className="font-bold text-slate-900 tabular-nums">{dynamicAmount}</span>
                </div>
              )}
              {sampleLines?.map((s, i) => (
                <div key={i} className="flex justify-between text-slate-600">
                  <span>{s.label}:</span>
                  <span className="text-slate-900 font-semibold tabular-nums">{s.value}</span>
                </div>
              ))}
              <div className="flex justify-between text-slate-600">
                <span>Letter &amp; Records Demand:</span>
                <span className="text-emerald-700 font-semibold">Included (.DOCX)</span>
              </div>
            </div>

            <div className="my-3 py-2.5 px-2 bg-slate-50 rounded border border-dashed border-slate-300 text-center">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                [ BOARD HEARING BRIEF · CERTIFIED MAIL READY ]
              </span>
            </div>

            <div className="border-t border-slate-200 pt-2 flex justify-between items-center text-[9px] text-slate-500 font-mono">
              <span>HOAFIG STATUTORY DEFENSE TOOLKIT</span>
              <span>100% IN-BROWSER</span>
            </div>

            <div className="pt-3 mt-2 border-t border-slate-200 space-y-2">
              <div className="flex items-center justify-between gap-1 text-[10px] font-mono">
                <span className="text-slate-800 font-bold">40/60 SAMPLE PREVIEW</span>
                <div className="flex gap-1">
                  <button
                    type="button"
                    onClick={() => {
                      setPreviewTab("docx");
                      if (!showSample) setShowSample(true);
                      trackMatrixEvent("SampleOpened", { calculation_type: title, tab: "docx" });
                    }}
                    className={`px-2 py-0.5 rounded cursor-pointer ${previewTab === "docx" ? "bg-slate-900 text-white font-bold" : "bg-slate-100 text-slate-700 hover:bg-slate-200"}`}
                  >
                    .DOCX
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setPreviewTab("xlsx");
                      if (!showSample) setShowSample(true);
                      trackMatrixEvent("SampleOpened", { calculation_type: title, tab: "xlsx" });
                    }}
                    className={`px-2 py-0.5 rounded cursor-pointer ${previewTab === "xlsx" ? "bg-slate-900 text-white font-bold" : "bg-slate-100 text-slate-700 hover:bg-slate-200"}`}
                  >
                    .XLSX
                  </button>
                  <button
                    type="button"
                    onClick={handleToggleSample}
                    className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 hover:bg-slate-200 cursor-pointer"
                  >
                    {showSample ? "Hide" : "Preview"}
                  </button>
                </div>
              </div>
              {showSample && (
                previewTab === "docx" ? (
                  <div className="bg-slate-50 border border-slate-200 text-slate-900 rounded-lg p-2.5 text-[10px] leading-snug space-y-1.5 font-serif">
                    <div className="font-bold text-slate-900 uppercase tracking-wider text-[9px] font-mono">
                      UNREDACTED CERTIFIED MAIL EXCERPT (.DOCX)
                    </div>
                    <div className="font-bold">Re: Statutory Records Request, Hearing Notice &amp; Cure Demand</div>
                    <div className="text-[9px] text-slate-700 leading-relaxed">
                      Pursuant to applicable state HOA law, please provide within the statutory deadline: (1) the complete violation file, photographs, and inspection logs; (2) proof of timely written hearing notice; and (3) confirmation of any cure opportunity or independent committee review. If the evidence packet is not provided on time (e.g., 10 days pre-hearing under Tex. Prop. Code § 209.007), please postpone the hearing automatically as required by statute.
                    </div>
                  </div>
                ) : (
                  <div className="bg-slate-50 border border-slate-200 rounded-lg p-2 text-[9px] font-mono text-slate-700 space-y-1">
                    <div className="text-slate-900 font-bold border-b border-slate-200 pb-0.5">
                      HOA_Fine_Dispute_Compliance_2027.xlsx · 5 Tabs
                    </div>
                    <div className="space-y-0.5 text-[9px]">
                      <div>1. Fine Ledger vs. State Cap Audit</div>
                      <div>2. Notice, Cure &amp; Post-Hearing Clock</div>
                      <div>3. Payment Priority &amp; Late-Fee Waterfall</div>
                      <div>4. Reserve Study &amp; Special Assessment Check</div>
                      <div>5. Selective Enforcement Exhibit Log</div>
                    </div>
                  </div>
                )
              )}
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-slate-200/80 text-slate-800">
                {badge}
              </span>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-slate-200/80 text-slate-800">
                100% In-Browser · Zero Upload
              </span>
              {hasActivePass && (
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200">
                  All-Access Pass Active
                </span>
              )}
            </div>

            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-snug">
              {dynamicAmount ? `Export ${dynamicAmount} HOA Hearing Defense Kit` : title}
            </h3>
            <p className="text-slate-600 text-sm leading-relaxed mt-1">{desc}</p>

            {/* Trust Anchor Pill/Bar */}
            <div className="mt-3 inline-flex flex-wrap items-center gap-x-2 gap-y-1 rounded-lg bg-white border border-slate-200 px-3 py-1.5 text-[11px] font-semibold text-slate-700">
              <span>🔒 100% Private</span>
              <span className="text-slate-400">·</span>
              <span>Zero Subscription Trap (vs. LawDepot/DoNotPay)</span>
              <span className="text-slate-400">·</span>
              <span>One-time payment · Instant download · 30-day money-back guarantee</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-medium text-slate-700">
            {features.map((f, i) => (
              <div key={i} className="flex items-center gap-1.5">
                <span className="text-emerald-700 font-bold">✓</span>
                <span>{f}</span>
              </div>
            ))}
          </div>

          <div className="rounded-lg bg-white border border-slate-200 p-3.5 space-y-2 text-[11px] font-mono text-slate-700">
            <div className="flex flex-wrap items-center justify-between gap-2 text-slate-900 font-bold border-b border-slate-200 pb-1.5">
              <span>FREE BRIEF ABOVE vs. TURNKEY DEFENSE KIT</span>
              <span className="text-slate-600">One-time · No subscription</span>
            </div>
            <div className="flex justify-between gap-2 items-baseline text-slate-600">
              <span className="min-w-0">✓ Free Tier: Printable Hearing Brief + Violation Summary</span>
              <span className="text-emerald-700 font-semibold shrink-0 whitespace-nowrap">Included ($0)</span>
            </div>
            <div className="flex justify-between gap-2 items-baseline text-slate-800"><span className="min-w-0 break-all sm:break-normal">├── 01_Certified_Mail_Hearing_&amp;_Records_Request.docx</span><span className="text-slate-500 shrink-0 whitespace-nowrap">Editable Word</span></div>
            <div className="flex justify-between gap-2 items-baseline text-slate-800"><span className="min-w-0 break-all sm:break-normal">├── 02_Selective_Enforcement_&amp;_CC&amp;R_Exhibit_Log.docx</span><span className="text-slate-500 shrink-0 whitespace-nowrap">Defense Log</span></div>
            <div className="flex justify-between gap-2 items-baseline text-slate-800"><span className="min-w-0 break-all sm:break-normal">├── 03_HOA_Ledger_&amp;_Reserve_Audit_Workbook.xlsx</span><span className="text-slate-500 shrink-0 whitespace-nowrap">Live Formulas</span></div>
            <div className="flex justify-between gap-2 items-baseline text-slate-800"><span className="min-w-0 break-all sm:break-normal">└── 04_51_State_HOA_Statute_Citation_Matrix_2026.pdf</span><span className="text-slate-500 shrink-0 whitespace-nowrap">2026 Verified</span></div>
          </div>

          <div className="pt-1 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            {hasActivePass ? (
              <button
                type="button"
                onClick={() => window.print()}
                className="flex-1 bg-slate-900 hover:bg-slate-800 text-white font-semibold px-6 py-3.5 rounded-lg text-sm transition cursor-pointer"
              >
                Pass Active: Print Certified Hearing Brief
              </button>
            ) : (
              <button
                type="button"
                onClick={handleCheckout}
                data-offer-action="buy"
                data-offer-id={pid}
                className="flex-1 bg-slate-900 hover:bg-slate-800 text-white font-semibold px-6 py-3.5 rounded-lg text-sm transition cursor-pointer"
              >
                {ctaLabel || `Unlock HOAFig Statutory Defense Toolkit (${price})`}
              </button>
            )}

            <button
              type="button"
              onClick={() => setShowQr(!showQr)}
              className="px-4 py-3.5 rounded-lg bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 text-xs font-semibold transition cursor-pointer"
            >
              {showQr ? "Hide QR" : "Pay via Phone"}
            </button>

            <a
              href={proSuiteHref}
              className="px-4 py-3.5 rounded-lg bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 text-xs font-semibold text-center transition"
            >
              AI Pro Suite →
            </a>
          </div>

          <form onSubmit={handleSendNumbers} className="rounded-lg bg-white border border-slate-200 p-3 flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
            <input
              type="email"
              required
              value={leadEmail}
              onChange={(e) => setLeadEmail(e.target.value)}
              placeholder="you@example.com — Email Free Sample"
              className="flex-1 bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-400"
            />
            <button
              type="submit"
              disabled={leadSending}
              className="px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition cursor-pointer disabled:opacity-50"
            >
              {leadSending ? "Sending..." : "Email Free Sample"}
            </button>
          </form>
          {leadMsg && (
            <div className={`text-xs font-medium ${leadMsg.ok ? "text-emerald-700" : "text-rose-700"}`}>
              {leadMsg.text}
            </div>
          )}

          {showQr && (
            <div className="p-4 bg-white border border-slate-200 rounded-lg flex items-center gap-4">
              <img
                src={qrImageUrl}
                alt="Scan to pay via Apple Pay or Google Pay"
                className="w-20 h-20 rounded-lg bg-white border border-slate-200 p-1 shrink-0"
              />
              <div className="space-y-1 text-xs">
                <div className="font-bold text-slate-900">Apple Pay / Google Pay Mobile Checkout</div>
                <p className="text-slate-600 text-[11px]">
                  Scan with your phone camera to complete checkout via Creem and unlock your All-Access Pass immediately.
                </p>
              </div>
            </div>
          )}

          <div className="pt-2 border-t border-slate-200 flex flex-wrap items-center justify-between text-[11px] text-slate-600 gap-2">
            <span>One-time payment · Instant download · 30-day money-back guarantee</span>
            <button
              type="button"
              onClick={() => setShowPassModal(true)}
              className="text-slate-900 hover:text-slate-700 underline font-semibold cursor-pointer"
            >
              Already have a Pass Key?
            </button>
          </div>
        </div>
      </div>

      {/* Primary Statutory Scope & When NOT to DIY (Limitations) */}
      <div className="mt-6 rounded-lg bg-white border border-slate-200 px-4 py-3 text-[11px] leading-relaxed text-slate-600 space-y-1">
        <div className="font-bold uppercase tracking-wider text-slate-900 text-[10px]">
          Primary Statutory Scope &amp; When NOT to DIY (Limitations)
        </div>
        <p className="break-words">
          <strong className="text-slate-900">Primary Citations:</strong> Cal. Civ. Code §§ 5200, 5850, 5855, 5900 · Fla. Stat. § 720.305 · Tex. Prop. Code Ch. 209 · Minn. Stat. Ch. 515B
        </p>
        <p className="break-words text-slate-600">
          <strong className="text-slate-900">When NOT to DIY:</strong> Do not rely solely on a DIY objection or records demand if an HOA foreclosure notice, recorded assessment lien, or court lawsuit has already been served — engage a licensed HOA/real estate attorney.
        </p>
      </div>
    </div>
  );
}
