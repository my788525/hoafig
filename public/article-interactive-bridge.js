(function () {
  function runArticleEnhancements() {
    var path = window.location.pathname || "";
    if (!/^\/(blog|guides|rv-kb)\//.test(path)) return;
    if (document.getElementById("matrix-toc-pill")) return;

    var container = document.querySelector("article, .prose, .article-body, main");
    if (!container) return;

    function scrollToMiniCalc() {
      var target =
        document.getElementById("rv-inline-minicalc") ||
        document.getElementById("ins-inline-minicalc") ||
        document.getElementById("veh-mini-price")?.closest("div.my-6") ||
        document.getElementById("hoa-mini-fine")?.closest("div.my-6") ||
        document.getElementById("cal-mini-wt")?.closest("div.my-6") ||
        document.querySelector('[data-matrix-offer="1"]');
      if (target && target.scrollIntoView) {
        target.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }

    // #5: TOC Action Pill on long articles (>= 1200 words or >= 3 h2s)
    var words = (container.textContent || "").trim().split(/\s+/).length;
    var h2Count = container.querySelectorAll("h2").length;
    if (words >= 1200 || h2Count >= 3) {
      var tocHost =
        document.querySelector('nav[aria-label*="Table"], nav[aria-label*="Guide"], nav[aria-label*="section"], .toc') ||
        container.querySelector("header");
      if (tocHost) {
        var pillWrap = document.createElement("div");
        pillWrap.id = "matrix-toc-pill";
        pillWrap.style.cssText = "margin-top:10px;";
        var pill = document.createElement("button");
        pill.type = "button";
        pill.textContent = "Run your own numbers \u2193";
        pill.style.cssText = "display:inline-flex;align-items:center;gap:4px;padding:5px 12px;border-radius:9999px;border:1px solid #cbd5e1;background:#ffffff;color:#0f172a;font-size:12px;font-weight:600;cursor:pointer;box-shadow:0 1px 2px rgba(15,23,42,0.05);";
        pill.addEventListener("click", scrollToMiniCalc);
        pillWrap.appendChild(pill);
        tocHost.appendChild(pillWrap);
      }
    }

    // #4: Direct-Answer Action Strip (no math needed -> direct preview/kit)
    var daHost =
      document.querySelector("#direct-answer, .geo-direct-answer-chunk, .answer-box") ||
      container.querySelector("header");
    if (daHost && !document.getElementById("matrix-direct-action")) {
      var offerEl = document.querySelector('[data-matrix-offer="1"]');
      if (offerEl) {
        var strip = document.createElement("div");
        strip.id = "matrix-direct-action";
        strip.style.cssText = "margin:10px 0 14px;padding:8px 12px;border-radius:10px;background:#f8fafc;border:1px solid #e2e8f0;font-size:12px;color:#334155;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;";
        strip.innerHTML = '<span>Ready to act without extra math?</span>';
        var actBtn = document.createElement("button");
        actBtn.type = "button";
        actBtn.textContent = "Preview 2026 template & checklist (.DOCX/.XLSX) \u2193";
        actBtn.style.cssText = "background:none;border:none;padding:0;font-size:12px;font-weight:700;color:#0f766e;text-decoration:underline;cursor:pointer;";
        actBtn.addEventListener("click", function () {
          offerEl.scrollIntoView({ behavior: "smooth", block: "center" });
          var toggle = offerEl.querySelector(".matrix-sample-toggle");
          var drawer = offerEl.querySelector(".matrix-sample-drawer");
          if (toggle && drawer && drawer.style.display !== "block") toggle.click();
        });
        strip.appendChild(actBtn);
        daHost.parentNode.insertBefore(strip, daHost.nextSibling);
      }
    }

    // #3: Click-to-Customize Benchmark on first worked-example paragraph with a dollar amount
    var paras = container.querySelectorAll("p, .note-box, blockquote");
    for (var i = 0; i < paras.length; i++) {
      var el = paras[i];
      if (el.closest('[data-matrix-offer="1"], #rv-inline-minicalc, #ins-inline-minicalc, #matrix-direct-action')) continue;
      var txt = el.textContent || "";
      if (txt.length < 40 || txt.length > 750) continue;
      if (!/(for example|suppose|assume|say you|on a \$|example:|e\.g\.,|scenario)/i.test(txt)) continue;
      var matches = txt.match(/\$[\d,]{3,9}(?:\.\d{2})?/g);
      if (!matches || matches.length === 0) continue;
      var baseNum = parseFloat(matches[0].replace(/[$,]/g, ""));
      if (!baseNum || baseNum < 100) continue;

      var wrap = document.createElement("div");
      wrap.className = "matrix-custom-bench";
      wrap.style.cssText = "margin:8px 0 14px;padding:8px 12px;border-radius:10px;background:#f8fafc;border:1px dashed #cbd5e1;font-size:12px;color:#334155;display:flex;align-items:center;flex-wrap:wrap;gap:8px;";
      wrap.innerHTML =
        '<span style="font-weight:600;color:#0f172a;">Customize this example:</span>' +
        '<label style="display:inline-flex;align-items:center;gap:4px;">$ <input type="number" min="100" step="100" value="' + Math.round(baseNum) + '" style="width:92px;padding:3px 6px;border:1px solid #cbd5e1;border-radius:6px;font-size:12px;background:#fff;color:#0f172a;" /></label>' +
        '<span class="bench-out" style="color:#047857;font-weight:600;"></span>';

      var inp = wrap.querySelector("input");
      var out = wrap.querySelector(".bench-out");
      var secondaryNums = matches.slice(1, 3).map(function (m) {
        return { raw: m, val: parseFloat(m.replace(/[$,]/g, "")) };
      }).filter(function (x) { return x.val > 0; });

      function updateBench() {
        var cur = parseFloat(inp.value);
        if (!cur || cur <= 0) { out.textContent = ""; return; }
        var ratio = cur / baseNum;
        if (secondaryNums.length > 0) {
          var scaled = secondaryNums.map(function (s) {
            return "$" + Math.round(s.val * ratio).toLocaleString();
          }).join(" / ");
          out.textContent = "\u2192 Scaled benchmark: " + scaled;
        } else {
          out.textContent = "\u2192 Scaled (" + (ratio * 100).toFixed(0) + "% of example)";
        }
      }
      inp.addEventListener("input", updateBench);
      el.parentNode.insertBefore(wrap, el.nextSibling);
      break;
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { setTimeout(runArticleEnhancements, 200); });
  else setTimeout(runArticleEnhancements, 200);
})();
