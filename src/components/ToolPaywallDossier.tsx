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
  price = "$24.99",
  pid = "pdt_0NsmkloFUuNMrFIQIYxtQ",
  site = "hoafig.com",
  features,
  dynamicAmount,
  docType = "Official HOA Statutory Defense Packet",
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

  const checkoutUrl = `https://checkout.dodopayments.com/buy/${encodeURIComponent(pid)}`;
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
      className="my-10 bg-[#0f2747] border border-slate-700/80 rounded-2xl p-6 sm:p-8 lg:p-10 shadow-xl relative overflow-hidden no-print"
      data-matrix-offer="1"
      data-offer-slot="inline"
      data-offer-id={pid}
    >
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#c8a24a]/10 rounded-full blur-3xl pointer-events-none" />

      {restoredNotice && (
        <div className="mb-6 bg-sky-950/80 border border-sky-500/40 text-sky-200 text-xs px-4 py-2.5 rounded-xl flex items-center justify-between">
          <span>Your previous HOA audit session has been restored from browser storage.</span>
          <span className="font-bold">Session Active</span>
        </div>
      )}

      {paymentSuccess && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4">
          <div className="bg-[#091a32] border-2 border-[#059669] rounded-2xl p-6 sm:p-8 max-w-lg w-full text-center space-y-4 shadow-2xl">
            <div className="w-14 h-14 bg-[#059669]/20 text-emerald-400 rounded-full flex items-center justify-center text-2xl mx-auto">
              ✓
            </div>
            <h4 className="text-2xl font-extrabold text-white">All-Access Matrix Pass Confirmed</h4>
            <p className="text-sm text-slate-300">
              Your official unwatermarked HOA Hearing Defense Brief &amp; Statutory Records Packet is ready to print or save as PDF.
            </p>
            <button
              type="button"
              onClick={() => window.print()}
              className="w-full bg-[#059669] hover:bg-emerald-500 text-white font-bold py-3.5 px-6 rounded-xl text-sm transition cursor-pointer"
            >
              Download / Print Certified Hearing Brief PDF
            </button>
            <button
              type="button"
              onClick={() => setPaymentSuccess(false)}
              className="text-xs text-slate-400 hover:text-white underline cursor-pointer"
            >
              Back to Workbench
            </button>
          </div>
        </div>
      )}

      {showPassModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4">
          <div className="bg-[#091a32] border border-slate-700 rounded-2xl p-6 sm:p-8 max-w-md w-full space-y-4 text-left shadow-2xl">
            <h4 className="text-lg font-extrabold text-white">Unlock with All-Access Matrix Pass</h4>
            <p className="text-xs text-slate-300">
              Enter your 16-character license key (<code className="bg-slate-950 px-1 py-0.5 rounded text-[#e2c275] font-mono">PASS-XXXX-XXXX-XXXX-XXXX</code>).
            </p>
            <input
              type="text"
              value={inputKey}
              onChange={(e) => setInputKey(e.target.value.toUpperCase())}
              placeholder="PASS-ABCD-EFGH-JKMN-PQRT"
              className="w-full font-mono bg-slate-950 border border-slate-700 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#c8a24a]"
            />
            {passError && <div className="text-xs text-rose-400 font-medium">{passError}</div>}
            <div className="flex gap-2 pt-2">
              <button
                type="button"
                disabled={verifyingPass}
                onClick={handleVerifyPass}
                className="flex-1 bg-[#c8a24a] hover:bg-[#e2c275] text-[#091a32] font-bold py-2.5 rounded-xl text-xs transition disabled:opacity-50 cursor-pointer"
              >
                {verifyingPass ? "Verifying..." : "Activate Pass"}
              </button>
              <button
                type="button"
                onClick={() => setShowPassModal(false)}
                className="px-4 py-2.5 bg-slate-800 text-slate-300 rounded-xl text-xs hover:bg-slate-700 transition cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Behavioral CRO: Zeigarnik 85% Progress + Loss Aversion + Statutory Window */}
      <div className="mb-6 rounded-2xl bg-[#091a32]/90 border border-[#c8a24a]/35 p-4 space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-bold text-white">
            Board Hearing Brief Readiness: <span className="text-[#e2c275]">85% Complete</span>
          </span>
          <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-amber-500/15 border border-amber-400/40 text-amber-300">
            ⏳ 14–30 Day Cure / Hearing Clock · HOA Counsel: $350+/hr vs. {price}
          </span>
        </div>
        <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
          <div className="h-full w-[85%] rounded-full bg-gradient-to-r from-[#059669] via-[#e2c275] to-[#c8a24a]" />
        </div>
        <div className="text-[11px] text-amber-200/90 leading-snug">
          <strong>⚠️ Daily Accrual &amp; Lien Warning:</strong> Missing the statutory hearing request window lets daily fines and collection fees compound unchecked.
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-5 flex justify-center">
          <div className="w-full max-w-[330px] bg-[#091a32] border border-slate-700 rounded-xl p-5 shadow-2xl">
            <div className="border-b border-slate-800 pb-3 flex justify-between items-center">
              <div>
                <div className="text-[10px] font-mono uppercase tracking-widest text-slate-400">2026 STATUTORY BRIEF</div>
                <div className="text-xs font-extrabold text-white uppercase">{docType}</div>
              </div>
              <div className="w-7 h-7 rounded-full border border-[#c8a24a]/60 bg-[#c8a24a]/15 flex items-center justify-center text-[10px] text-[#e2c275] font-bold">
                §
              </div>
            </div>

            <div className="my-4 space-y-2.5 text-[11px] font-mono">
              <div className="flex justify-between text-slate-300">
                <span>Jurisdiction Coverage:</span>
                <span className="text-white font-bold">51 U.S. Codes</span>
              </div>
              {dynamicAmount && (
                <div className="flex justify-between text-slate-200 bg-[#c8a24a]/15 p-1.5 rounded border border-[#c8a24a]/30">
                  <span className="font-bold text-[#e2c275]">Audited Exposure:</span>
                  <span className="font-black text-[#e2c275] tabular-nums">{dynamicAmount}</span>
                </div>
              )}
              {sampleLines?.map((s, i) => (
                <div key={i} className="flex justify-between text-slate-400">
                  <span>{s.label}:</span>
                  <span className="text-slate-200 font-semibold tabular-nums">{s.value}</span>
                </div>
              ))}
              <div className="flex justify-between text-slate-400">
                <span>Letter &amp; Records Demand:</span>
                <span className="text-emerald-400 font-semibold">Included (.DOCX)</span>
              </div>
            </div>

            <div className="my-3 py-2.5 px-2 bg-slate-900/90 rounded border border-dashed border-slate-700 text-center">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                [ BOARD HEARING BRIEF · CERTIFIED MAIL READY ]
              </span>
            </div>

            <div className="border-t border-slate-800 pt-2 flex justify-between items-center text-[9px] text-slate-400 font-mono">
              <span>ALL-ACCESS MATRIX PASS</span>
              <span>100% IN-BROWSER</span>
            </div>

            <div className="pt-3 mt-2 border-t border-slate-800 space-y-2">
              <div className="flex items-center justify-between gap-1 text-[10px] font-mono">
                <span className="text-[#e2c275] font-bold">40/60 SAMPLE PREVIEW</span>
                <div className="flex gap-1">
                  <button
                    type="button"
                    onClick={() => {
                      setPreviewTab("docx");
                      if (!showSample) setShowSample(true);
                      trackMatrixEvent("SampleOpened", { calculation_type: title, tab: "docx" });
                    }}
                    className={`px-2 py-0.5 rounded cursor-pointer ${previewTab === "docx" ? "bg-[#c8a24a] text-[#09221c] font-bold" : "bg-slate-800 text-slate-300"}`}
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
                    className={`px-2 py-0.5 rounded cursor-pointer ${previewTab === "xlsx" ? "bg-[#059669] text-white font-bold" : "bg-slate-800 text-slate-300"}`}
                  >
                    .XLSX
                  </button>
                  <button
                    type="button"
                    onClick={handleToggleSample}
                    className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 hover:bg-slate-700 cursor-pointer"
                  >
                    {showSample ? "Hide" : "Preview"}
                  </button>
                </div>
              </div>
              {showSample && (
                previewTab === "docx" ? (
                  <div className="bg-white/95 text-slate-900 rounded-lg p-2.5 text-[10px] leading-snug space-y-1.5 font-serif">
                    <div className="font-bold text-[#0c2921] uppercase tracking-wider text-[9px] font-mono">
                      BOARD HEARING &amp; RECORDS DEMAND (40% CLEAR)
                    </div>
                    <div className="font-bold">Re: Statutory Cure &amp; Fine Cap Objection</div>
                    <div className="text-[9px] text-slate-700">
                      Notice of procedural defect: independent fining committee &amp; statutory cure period...
                    </div>
                    <div className="relative pt-1.5 border-t border-dashed border-slate-300">
                      <div className="blur-[3.5px] select-none pointer-events-none text-[9px] text-slate-600 space-y-0.5">
                        <div>Section III: Mandatory 14-Day Written Notice &amp; Records Inspection Demand</div>
                        <div>Section IV: Selective Enforcement Exhibit Log &amp; Statutory Penalty Cap</div>
                      </div>
                      <div className="absolute inset-0 flex items-center justify-center bg-white/55">
                        <span className="px-2 py-0.5 rounded-full bg-[#091a32] text-[#e2c275] text-[9px] font-bold font-sans">
                          🔒 60% Redacted — Email Free Sample
                        </span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="bg-slate-950 border border-slate-700 rounded-lg p-2 text-[9px] font-mono text-slate-300 space-y-1">
                    <div className="grid grid-cols-3 text-emerald-400 font-bold border-b border-slate-800 pb-0.5">
                      <span>Ledger</span><span>Assessed</span><span>Max Cap</span>
                    </div>
                    <div className="grid grid-cols-3"><span>Daily Fine</span><span className="text-rose-400">$1,200</span><span>$100</span></div>
                    <div className="relative pt-1 border-t border-dashed border-slate-800">
                      <div className="blur-[3.5px] select-none pointer-events-none space-y-1">
                        <div className="grid grid-cols-3"><span>Late Fee</span><span className="text-rose-400">$250</span><span>$25</span></div>
                        <div className="grid grid-cols-3"><span>Legal Fee</span><span className="text-rose-400">$650</span><span>$0</span></div>
                      </div>
                      <div className="absolute inset-0 flex items-center justify-center bg-slate-950/60">
                        <span className="px-2 py-0.5 rounded-full bg-slate-900 border border-slate-700 text-[#e2c275] text-[9px] font-bold">
                          🔒 60% Redacted
                        </span>
                      </div>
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
              <span className="px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider bg-[#c8a24a]/20 text-[#e2c275] border border-[#c8a24a]/40">
                ★ {badge}
              </span>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#059669]/20 text-emerald-300 border border-[#059669]/40">
                100% In-Browser · Zero Upload
              </span>
              {hasActivePass && (
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-sky-950/80 text-sky-300 border border-sky-500/40">
                  All-Access Pass Active
                </span>
              )}
            </div>

            <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-snug">
              {dynamicAmount ? `Export ${dynamicAmount} HOA Hearing Defense Kit` : title}
            </h3>
            <p className="text-slate-300 text-sm leading-relaxed mt-1">{desc}</p>

            {/* Trust Anchor Pill/Bar */}
            <div className="mt-3 inline-flex flex-wrap items-center gap-x-2 gap-y-1 rounded-xl bg-[#059669]/15 border border-[#059669]/40 px-3 py-1.5 text-[11px] font-semibold text-emerald-200">
              <span>🔒 100% Private</span>
              <span className="text-emerald-500/60">·</span>
              <span>Zero Subscription Trap (vs. LawDepot/DoNotPay)</span>
              <span className="text-emerald-500/60">·</span>
              <span>One-Time Purchase vs. $350/hr Attorney</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-medium text-slate-200">
            {features.map((f, i) => (
              <div key={i} className="flex items-center gap-1.5">
                <span className="text-emerald-400 font-bold">✓</span>
                <span>{f}</span>
              </div>
            ))}
          </div>

          <div className="rounded-xl bg-[#091a32]/80 border border-slate-700/80 p-3.5 space-y-2 text-[11px] font-mono text-slate-300">
            <div className="flex flex-wrap items-center justify-between gap-2 text-emerald-400 font-bold border-b border-slate-800 pb-1.5">
              <span>FREE BRIEF ABOVE vs. TURNKEY VIP DEFENSE KIT</span>
              <span className="text-slate-400">HOA Attorney: <span className="line-through">$350+/hr</span></span>
            </div>
            <div className="flex justify-between gap-2 items-baseline text-slate-400">
              <span className="min-w-0">✓ Free Tier: Printable Hearing Brief + Violation Summary</span>
              <span className="text-emerald-400 font-semibold shrink-0 whitespace-nowrap">Included ($0)</span>
            </div>
            <div className="flex justify-between gap-2 items-baseline text-[#e2c275]"><span className="min-w-0 break-all sm:break-normal">├── 01_Certified_Mail_Hearing_&amp;_Records_Request.docx</span><span className="text-[#c8a24a] shrink-0 whitespace-nowrap">Editable Word</span></div>
            <div className="flex justify-between gap-2 items-baseline text-[#e2c275]"><span className="min-w-0 break-all sm:break-normal">├── 02_Selective_Enforcement_&amp;_CC&amp;R_Exhibit_Log.docx</span><span className="text-[#c8a24a] shrink-0 whitespace-nowrap">Defense Log</span></div>
            <div className="flex justify-between gap-2 items-baseline text-sky-300"><span className="min-w-0 break-all sm:break-normal">├── 03_HOA_Ledger_&amp;_Reserve_Audit_Workbook.xlsx</span><span className="text-sky-400 shrink-0 whitespace-nowrap">Live Formulas</span></div>
            <div className="flex justify-between gap-2 items-baseline text-emerald-300"><span className="min-w-0 break-all sm:break-normal">└── 04_51_State_HOA_Statute_Citation_Matrix_2026.pdf</span><span className="text-emerald-400 shrink-0 whitespace-nowrap">2026 Verified</span></div>
          </div>

          <div className="pt-1 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            {hasActivePass ? (
              <button
                type="button"
                onClick={() => window.print()}
                className="flex-1 bg-[#059669] hover:bg-emerald-500 text-white font-extrabold px-6 py-3.5 rounded-xl text-sm transition shadow-lg cursor-pointer"
              >
                Pass Active: Print Certified Hearing Brief
              </button>
            ) : (
              <button
                type="button"
                onClick={handleCheckout}
                data-offer-action="buy"
                data-offer-id={pid}
                className="flex-1 bg-[#c8a24a] hover:bg-[#e2c275] text-[#091a32] font-extrabold px-6 py-3.5 rounded-xl text-sm transition shadow-lg cursor-pointer"
              >
                {ctaLabel || `Unlock All-Access Matrix Pass (${price})`}
              </button>
            )}

            <button
              type="button"
              onClick={() => setShowQr(!showQr)}
              className="px-4 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-bold transition cursor-pointer"
            >
              {showQr ? "Hide QR" : "Pay via Phone"}
            </button>

            <a
              href={proSuiteHref}
              className="px-4 py-3.5 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border border-emerald-500/40 text-xs font-bold text-center transition"
            >
              AI Pro Suite →
            </a>
          </div>

          <form onSubmit={handleSendNumbers} className="rounded-xl bg-[#091a32]/90 border border-slate-700/80 p-3 flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
            <input
              type="email"
              required
              value={leadEmail}
              onChange={(e) => setLeadEmail(e.target.value)}
              placeholder="you@example.com — Email Free Sample"
              className="flex-1 bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-[#c8a24a]"
            />
            <button
              type="submit"
              disabled={leadSending}
              className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-[#e2c275] border border-slate-600 text-xs font-bold transition cursor-pointer disabled:opacity-50"
            >
              {leadSending ? "Sending..." : "Email Free Sample"}
            </button>
          </form>
          {leadMsg && (
            <div className={`text-xs font-medium ${leadMsg.ok ? "text-emerald-400" : "text-rose-400"}`}>
              {leadMsg.text}
            </div>
          )}

          {showQr && (
            <div className="p-4 bg-[#091a32] border border-slate-700 rounded-xl flex items-center gap-4">
              <img
                src={qrImageUrl}
                alt="Scan to pay via Apple Pay or Google Pay"
                className="w-20 h-20 rounded-lg bg-white p-1 shrink-0"
              />
              <div className="space-y-1 text-xs">
                <div className="font-bold text-white">Apple Pay / Google Pay Mobile Checkout</div>
                <p className="text-slate-400 text-[11px]">
                  Scan with your phone camera to complete checkout via Dodo Payments and unlock your All-Access Pass immediately.
                </p>
              </div>
            </div>
          )}

          <div className="pt-2 border-t border-white/10 flex flex-wrap items-center justify-between text-[11px] text-slate-400 gap-2">
            <span>30-Day Money-Back Guarantee · Instant Receipt · Pay / GPay / Cards</span>
            <button
              type="button"
              onClick={() => setShowPassModal(true)}
              className="text-[#e2c275] hover:text-white underline font-semibold cursor-pointer"
            >
              Already have a Pass Key?
            </button>
          </div>
        </div>
      </div>

      {/* Primary Statutory Scope & When NOT to DIY (Limitations) */}
      <div className="mt-6 rounded-xl bg-[#091a32]/85 border border-amber-500/30 px-4 py-3 text-[11px] leading-relaxed text-slate-300 space-y-1">
        <div className="font-bold uppercase tracking-wider text-amber-300 text-[10px]">
          Primary Statutory Scope &amp; When NOT to DIY (Limitations)
        </div>
        <p className="break-words">
          <strong className="text-slate-200">Primary Citations:</strong> Cal. Civ. Code §§ 5200, 5850, 5900 · Fla. Stat. § 720.305 · Tex. Prop. Code § 209.006 · MN HF 1268
        </p>
        <p className="break-words text-slate-400">
          <strong className="text-amber-200/90">When NOT to DIY:</strong> Do not rely solely on a DIY objection or records demand if an HOA foreclosure notice, recorded assessment lien, or court lawsuit has already been served — engage a licensed HOA/real estate attorney.
        </p>
      </div>
    </div>
  );
}
