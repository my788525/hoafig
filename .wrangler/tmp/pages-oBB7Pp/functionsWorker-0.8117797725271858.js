var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });

// api/ai-letter.ts
var CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Content-Type": "application/json; charset=utf-8"
};
var STATE_STATUTE_HINTS = {
  CA: "California Davis-Stirling Common Interest Development Act (Cal. Civ. Code \xA7\xA7 4000\u20136150, including \xA7 5855 hearing notice, \xA7 5850 fine schedule, and \xA7 5605 special assessment caps)",
  FL: "Florida Homeowners Association Act (Fla. Stat. \xA7 720.305 14-day hearing & independent fining committee, \xA7 720.303 records inspection)",
  TX: "Texas Residential Property Owners Protection Act (Tex. Prop. Code \xA7 209.006 written notice & cure period, \xA7 209.007 board hearing)",
  AZ: "Arizona Planned Communities Act (A.R.S. \xA7 33-1803 notice, opportunity to be heard, and appeal rights)",
  CO: "Colorado Common Interest Ownership Act (CCIOA, C.R.S. \xA7 38-33.3-209.5 written notice, cure window, and $500 fine cap for certain violations)",
  NC: "North Carolina Planned Community Act (N.C.G.S. \xA7 47F-3-107.1 hearing & $100/day fine cap)",
  NV: "Nevada Common-Interest Ownership Act (NRS \xA7 116.31031 $100 per violation / $1,000 cap & hearing notice)"
};
function buildFallbackLetter(p) {
  const today = (/* @__PURE__ */ new Date()).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric"
  });
  const stateCode = (p.state || "CA").toUpperCase();
  const statute = STATE_STATUTE_HINTS[stateCode] || `applicable ${stateCode} Homeowners Association / Common Interest Community statutes and governing CC&Rs`;
  const amountStr = p.amount ? `$${String(p.amount).replace(/[^0-9.,]/g, "")}` : "$1,250";
  const tier = (p.tier || "standard").toLowerCase();
  const category = p.category || "HOA Violation Fine & Statutory Hearing Demand";
  const homeowner = p.homeownerName || "[HOMEOWNER NAME]";
  const hoa = p.associationName || "[HOA / COMMUNITY ASSOCIATION NAME]";
  const address = p.propertyAddress || "[PROPERTY ADDRESS / LOT #]";
  const dateStr = p.violationDate || "[DATE OF NOTICE]";
  const details = p.details || "Disputed fine assessment, missing statutory cure period, and demand for ledger/records inspection.";
  const headerBlock = p.advisorFirm ? `${p.advisorFirm}
Prepared by: ${p.advisorName || "Property & Compliance Advisor"}
On behalf of: ${homeowner}
` : `${homeowner}
${address}
`;
  const tierTone = tier === "executive" || tier === "tier3" ? "FINAL PRE-LITIGATION STATUTORY DEMAND & NOTICE OF INTENT TO FILE REGULATORY / SMALL CLAIMS ACTION" : tier === "escalation" || tier === "tier2" ? "FORMAL NOTICE OF PROCEDURAL DEFECT, FINE-CAP VIOLATION & DEMAND FOR RECORDS INSPECTION" : "FORMAL REQUEST FOR BOARD HEARING, CURE VERIFICATION & FINE WAIVER";
  return `${headerBlock}${today}

VIA CERTIFIED MAIL \u2014 RETURN RECEIPT REQUESTED

Board of Directors & Community Association Manager
${hoa}
Re: ${tierTone}
Property: ${address}
Matter: ${category} | Disputed Amount: ${amountStr} | Notice Date: ${dateStr}

Dear Board of Directors and Managing Agent:

Please accept this formal written correspondence regarding the above-referenced ${category} and disputed assessment of ${amountStr}. Pursuant to ${statute} and the Association's recorded Declaration of Covenants, Conditions, and Restrictions (CC&Rs), I formally object to the imposition of this charge and demand an immediate administrative stay of all daily accruals, late fees, and collection activity.

1. STATUTORY & PROCEDURAL OBJECTIONS
Under ${statute}, an association may not impose a monetary penalty or special assessment without strict compliance with statutory notice, an opportunity to cure, and a duly noticed hearing before the Board or an independent fining committee. Specifically:
\u2022 Facts & Audit Summary: ${details}
\u2022 Disputed Exposure: ${amountStr}
\u2022 Demand for Ledger Audit: Please provide a complete, itemized account ledger showing principal assessments separately from any fines, interest, or administrative fees to verify compliance with statutory payment-priority waterfalls.

2. MANDATORY RECORDS & SELECTIVE ENFORCEMENT INSPECTION
Pursuant to state statutory records-inspection rights, please produce within the statutory inspection window:
(a) Copies of all violation notices, photographs, and hearing minutes related to ${address};
(b) The adopted fine schedule and Architectural Review Committee (ARC) guidelines in effect on ${dateStr}; and
(c) Anonymized enforcement logs for comparable violations within the community over the past 24 months to confirm uniform, non-selective enforcement.

3. REQUESTED RESOLUTION
Within fourteen (14) calendar days of receipt of this letter, please confirm in writing that: (1) the disputed ${amountStr} charge is waived or suspended pending a compliant hearing; (2) no lien, collection referral, or credit reporting will occur while this dispute is pending; and (3) all requested records are made available for inspection.

If this matter is not resolved through the Association's internal dispute resolution (IDR) process, I reserve all rights to seek statutory remedies, fee-shifting, and administrative review without further notice.

Sincerely,

${homeowner}
${p.advisorFirm ? `c/o ${p.advisorFirm}` : address}
`;
}
__name(buildFallbackLetter, "buildFallbackLetter");
var onRequestOptions = /* @__PURE__ */ __name(async () => {
  return new Response(null, { status: 204, headers: CORS_HEADERS });
}, "onRequestOptions");
var onRequestPost = /* @__PURE__ */ __name(async (context) => {
  let payload = {};
  try {
    payload = await context.request.json();
  } catch {
    return new Response(
      JSON.stringify({ ok: false, error: "Invalid JSON request body." }),
      { status: 400, headers: CORS_HEADERS }
    );
  }
  const tier = (payload.tier || "standard").toLowerCase();
  const stateCode = (payload.state || "CA").toUpperCase();
  const statute = STATE_STATUTE_HINTS[stateCode] || `applicable ${stateCode} HOA / Common Interest Community statutes`;
  if (context.env?.AI) {
    try {
      const systemPrompt = "You are an HOA statutory compliance and homeowner defense letter drafter. Write a crisp, formal, Certified-Mail-ready demand letter citing the relevant state HOA statute (such as California Davis-Stirling Act, Florida Stat. \xA7 720.305, Texas Prop. Code Ch. 209, etc.), addressing HOA Architectural Review (ARC) denials, fine disputes, or special assessment audits. Include a clear disclaimer at the bottom noting it is an educational template, not legal advice. Do not use markdown code fences.";
      const userPrompt = [
        `Tier: ${tier} (tier1/standard = polite hearing & cure request; tier2/escalation = formal statutory defect & records inspection demand; tier3/executive = final pre-litigation IDR/small-claims demand)`,
        `Category: ${payload.category || "HOA Fine Dispute / Special Assessment Audit"}`,
        `State: ${stateCode} (${statute})`,
        `Disputed Amount: ${payload.amount || "$1,250"}`,
        `Homeowner: ${payload.homeownerName || "[HOMEOWNER NAME]"}`,
        `Association: ${payload.associationName || "[HOA NAME]"}`,
        `Property Address: ${payload.propertyAddress || "[PROPERTY ADDRESS]"}`,
        `Notice / Assessment Date: ${payload.violationDate || "[DATE]"}`,
        payload.advisorFirm ? `Prepared on White-Label Letterhead for Advisor Firm: ${payload.advisorFirm} (Advisor: ${payload.advisorName || "Compliance Specialist"})` : "",
        `Case Details: ${payload.details || "Procedural notice defect, statutory fine cap exceeded, and demand for itemized ledger & records."}`
      ].filter(Boolean).join("\n");
      const aiRes = await context.env.AI.run("@cf/meta/llama-3.1-8b-instruct", {
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt }
        ],
        max_tokens: 1100,
        temperature: 0.3
      });
      if (aiRes?.response && aiRes.response.trim().length > 120) {
        return new Response(
          JSON.stringify({
            ok: true,
            letter: aiRes.response.trim(),
            source: "workers-ai",
            tier,
            state: stateCode
          }),
          { status: 200, headers: CORS_HEADERS }
        );
      }
    } catch {
    }
  }
  return new Response(
    JSON.stringify({
      ok: true,
      letter: buildFallbackLetter(payload),
      source: "template-fallback",
      tier,
      state: stateCode
    }),
    { status: 200, headers: CORS_HEADERS }
  );
}, "onRequestPost");

// api/geo.ts
var onRequestGet = /* @__PURE__ */ __name(async (context) => {
  const { request } = context;
  const country = (request.cf?.country || request.headers.get("CF-IPCountry") || "").toUpperCase();
  const regionCode = (request.cf?.regionCode || "").toUpperCase();
  return new Response(JSON.stringify({ country, regionCode }), {
    status: 200,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store, max-age=0"
    }
  });
}, "onRequestGet");

// ../.wrangler/tmp/pages-oBB7Pp/functionsRoutes-0.6559233286648192.mjs
var routes = [
  {
    routePath: "/api/ai-letter",
    mountPath: "/api",
    method: "OPTIONS",
    middlewares: [],
    modules: [onRequestOptions]
  },
  {
    routePath: "/api/ai-letter",
    mountPath: "/api",
    method: "POST",
    middlewares: [],
    modules: [onRequestPost]
  },
  {
    routePath: "/api/geo",
    mountPath: "/api",
    method: "GET",
    middlewares: [],
    modules: [onRequestGet]
  }
];

// ../../../node/lib/node_modules/wrangler/node_modules/path-to-regexp/dist.es2015/index.js
function lexer(str) {
  var tokens = [];
  var i = 0;
  while (i < str.length) {
    var char = str[i];
    if (char === "*" || char === "+" || char === "?") {
      tokens.push({ type: "MODIFIER", index: i, value: str[i++] });
      continue;
    }
    if (char === "\\") {
      tokens.push({ type: "ESCAPED_CHAR", index: i++, value: str[i++] });
      continue;
    }
    if (char === "{") {
      tokens.push({ type: "OPEN", index: i, value: str[i++] });
      continue;
    }
    if (char === "}") {
      tokens.push({ type: "CLOSE", index: i, value: str[i++] });
      continue;
    }
    if (char === ":") {
      var name = "";
      var j = i + 1;
      while (j < str.length) {
        var code = str.charCodeAt(j);
        if (
          // `0-9`
          code >= 48 && code <= 57 || // `A-Z`
          code >= 65 && code <= 90 || // `a-z`
          code >= 97 && code <= 122 || // `_`
          code === 95
        ) {
          name += str[j++];
          continue;
        }
        break;
      }
      if (!name)
        throw new TypeError("Missing parameter name at ".concat(i));
      tokens.push({ type: "NAME", index: i, value: name });
      i = j;
      continue;
    }
    if (char === "(") {
      var count = 1;
      var pattern = "";
      var j = i + 1;
      if (str[j] === "?") {
        throw new TypeError('Pattern cannot start with "?" at '.concat(j));
      }
      while (j < str.length) {
        if (str[j] === "\\") {
          pattern += str[j++] + str[j++];
          continue;
        }
        if (str[j] === ")") {
          count--;
          if (count === 0) {
            j++;
            break;
          }
        } else if (str[j] === "(") {
          count++;
          if (str[j + 1] !== "?") {
            throw new TypeError("Capturing groups are not allowed at ".concat(j));
          }
        }
        pattern += str[j++];
      }
      if (count)
        throw new TypeError("Unbalanced pattern at ".concat(i));
      if (!pattern)
        throw new TypeError("Missing pattern at ".concat(i));
      tokens.push({ type: "PATTERN", index: i, value: pattern });
      i = j;
      continue;
    }
    tokens.push({ type: "CHAR", index: i, value: str[i++] });
  }
  tokens.push({ type: "END", index: i, value: "" });
  return tokens;
}
__name(lexer, "lexer");
function parse(str, options) {
  if (options === void 0) {
    options = {};
  }
  var tokens = lexer(str);
  var _a = options.prefixes, prefixes = _a === void 0 ? "./" : _a, _b = options.delimiter, delimiter = _b === void 0 ? "/#?" : _b;
  var result = [];
  var key = 0;
  var i = 0;
  var path = "";
  var tryConsume = /* @__PURE__ */ __name(function(type) {
    if (i < tokens.length && tokens[i].type === type)
      return tokens[i++].value;
  }, "tryConsume");
  var mustConsume = /* @__PURE__ */ __name(function(type) {
    var value2 = tryConsume(type);
    if (value2 !== void 0)
      return value2;
    var _a2 = tokens[i], nextType = _a2.type, index = _a2.index;
    throw new TypeError("Unexpected ".concat(nextType, " at ").concat(index, ", expected ").concat(type));
  }, "mustConsume");
  var consumeText = /* @__PURE__ */ __name(function() {
    var result2 = "";
    var value2;
    while (value2 = tryConsume("CHAR") || tryConsume("ESCAPED_CHAR")) {
      result2 += value2;
    }
    return result2;
  }, "consumeText");
  var isSafe = /* @__PURE__ */ __name(function(value2) {
    for (var _i = 0, delimiter_1 = delimiter; _i < delimiter_1.length; _i++) {
      var char2 = delimiter_1[_i];
      if (value2.indexOf(char2) > -1)
        return true;
    }
    return false;
  }, "isSafe");
  var safePattern = /* @__PURE__ */ __name(function(prefix2) {
    var prev = result[result.length - 1];
    var prevText = prefix2 || (prev && typeof prev === "string" ? prev : "");
    if (prev && !prevText) {
      throw new TypeError('Must have text between two parameters, missing text after "'.concat(prev.name, '"'));
    }
    if (!prevText || isSafe(prevText))
      return "[^".concat(escapeString(delimiter), "]+?");
    return "(?:(?!".concat(escapeString(prevText), ")[^").concat(escapeString(delimiter), "])+?");
  }, "safePattern");
  while (i < tokens.length) {
    var char = tryConsume("CHAR");
    var name = tryConsume("NAME");
    var pattern = tryConsume("PATTERN");
    if (name || pattern) {
      var prefix = char || "";
      if (prefixes.indexOf(prefix) === -1) {
        path += prefix;
        prefix = "";
      }
      if (path) {
        result.push(path);
        path = "";
      }
      result.push({
        name: name || key++,
        prefix,
        suffix: "",
        pattern: pattern || safePattern(prefix),
        modifier: tryConsume("MODIFIER") || ""
      });
      continue;
    }
    var value = char || tryConsume("ESCAPED_CHAR");
    if (value) {
      path += value;
      continue;
    }
    if (path) {
      result.push(path);
      path = "";
    }
    var open = tryConsume("OPEN");
    if (open) {
      var prefix = consumeText();
      var name_1 = tryConsume("NAME") || "";
      var pattern_1 = tryConsume("PATTERN") || "";
      var suffix = consumeText();
      mustConsume("CLOSE");
      result.push({
        name: name_1 || (pattern_1 ? key++ : ""),
        pattern: name_1 && !pattern_1 ? safePattern(prefix) : pattern_1,
        prefix,
        suffix,
        modifier: tryConsume("MODIFIER") || ""
      });
      continue;
    }
    mustConsume("END");
  }
  return result;
}
__name(parse, "parse");
function match(str, options) {
  var keys = [];
  var re = pathToRegexp(str, keys, options);
  return regexpToFunction(re, keys, options);
}
__name(match, "match");
function regexpToFunction(re, keys, options) {
  if (options === void 0) {
    options = {};
  }
  var _a = options.decode, decode = _a === void 0 ? function(x) {
    return x;
  } : _a;
  return function(pathname) {
    var m = re.exec(pathname);
    if (!m)
      return false;
    var path = m[0], index = m.index;
    var params = /* @__PURE__ */ Object.create(null);
    var _loop_1 = /* @__PURE__ */ __name(function(i2) {
      if (m[i2] === void 0)
        return "continue";
      var key = keys[i2 - 1];
      if (key.modifier === "*" || key.modifier === "+") {
        params[key.name] = m[i2].split(key.prefix + key.suffix).map(function(value) {
          return decode(value, key);
        });
      } else {
        params[key.name] = decode(m[i2], key);
      }
    }, "_loop_1");
    for (var i = 1; i < m.length; i++) {
      _loop_1(i);
    }
    return { path, index, params };
  };
}
__name(regexpToFunction, "regexpToFunction");
function escapeString(str) {
  return str.replace(/([.+*?=^!:${}()[\]|/\\])/g, "\\$1");
}
__name(escapeString, "escapeString");
function flags(options) {
  return options && options.sensitive ? "" : "i";
}
__name(flags, "flags");
function regexpToRegexp(path, keys) {
  if (!keys)
    return path;
  var groupsRegex = /\((?:\?<(.*?)>)?(?!\?)/g;
  var index = 0;
  var execResult = groupsRegex.exec(path.source);
  while (execResult) {
    keys.push({
      // Use parenthesized substring match if available, index otherwise
      name: execResult[1] || index++,
      prefix: "",
      suffix: "",
      modifier: "",
      pattern: ""
    });
    execResult = groupsRegex.exec(path.source);
  }
  return path;
}
__name(regexpToRegexp, "regexpToRegexp");
function arrayToRegexp(paths, keys, options) {
  var parts = paths.map(function(path) {
    return pathToRegexp(path, keys, options).source;
  });
  return new RegExp("(?:".concat(parts.join("|"), ")"), flags(options));
}
__name(arrayToRegexp, "arrayToRegexp");
function stringToRegexp(path, keys, options) {
  return tokensToRegexp(parse(path, options), keys, options);
}
__name(stringToRegexp, "stringToRegexp");
function tokensToRegexp(tokens, keys, options) {
  if (options === void 0) {
    options = {};
  }
  var _a = options.strict, strict = _a === void 0 ? false : _a, _b = options.start, start = _b === void 0 ? true : _b, _c = options.end, end = _c === void 0 ? true : _c, _d = options.encode, encode = _d === void 0 ? function(x) {
    return x;
  } : _d, _e = options.delimiter, delimiter = _e === void 0 ? "/#?" : _e, _f = options.endsWith, endsWith = _f === void 0 ? "" : _f;
  var endsWithRe = "[".concat(escapeString(endsWith), "]|$");
  var delimiterRe = "[".concat(escapeString(delimiter), "]");
  var route = start ? "^" : "";
  for (var _i = 0, tokens_1 = tokens; _i < tokens_1.length; _i++) {
    var token = tokens_1[_i];
    if (typeof token === "string") {
      route += escapeString(encode(token));
    } else {
      var prefix = escapeString(encode(token.prefix));
      var suffix = escapeString(encode(token.suffix));
      if (token.pattern) {
        if (keys)
          keys.push(token);
        if (prefix || suffix) {
          if (token.modifier === "+" || token.modifier === "*") {
            var mod = token.modifier === "*" ? "?" : "";
            route += "(?:".concat(prefix, "((?:").concat(token.pattern, ")(?:").concat(suffix).concat(prefix, "(?:").concat(token.pattern, "))*)").concat(suffix, ")").concat(mod);
          } else {
            route += "(?:".concat(prefix, "(").concat(token.pattern, ")").concat(suffix, ")").concat(token.modifier);
          }
        } else {
          if (token.modifier === "+" || token.modifier === "*") {
            throw new TypeError('Can not repeat "'.concat(token.name, '" without a prefix and suffix'));
          }
          route += "(".concat(token.pattern, ")").concat(token.modifier);
        }
      } else {
        route += "(?:".concat(prefix).concat(suffix, ")").concat(token.modifier);
      }
    }
  }
  if (end) {
    if (!strict)
      route += "".concat(delimiterRe, "?");
    route += !options.endsWith ? "$" : "(?=".concat(endsWithRe, ")");
  } else {
    var endToken = tokens[tokens.length - 1];
    var isEndDelimited = typeof endToken === "string" ? delimiterRe.indexOf(endToken[endToken.length - 1]) > -1 : endToken === void 0;
    if (!strict) {
      route += "(?:".concat(delimiterRe, "(?=").concat(endsWithRe, "))?");
    }
    if (!isEndDelimited) {
      route += "(?=".concat(delimiterRe, "|").concat(endsWithRe, ")");
    }
  }
  return new RegExp(route, flags(options));
}
__name(tokensToRegexp, "tokensToRegexp");
function pathToRegexp(path, keys, options) {
  if (path instanceof RegExp)
    return regexpToRegexp(path, keys);
  if (Array.isArray(path))
    return arrayToRegexp(path, keys, options);
  return stringToRegexp(path, keys, options);
}
__name(pathToRegexp, "pathToRegexp");

// ../../../node/lib/node_modules/wrangler/templates/pages-template-worker.ts
var escapeRegex = /[.+?^${}()|[\]\\]/g;
function getOriginalPathPrefix(requestPath, normalizedPrefix) {
  let end = 0;
  for (let index = 0; index < normalizedPrefix.length; index++) {
    end++;
    if (normalizedPrefix[index] === "/") {
      while (requestPath[end] === "/") {
        end++;
      }
    }
  }
  return requestPath.slice(0, end);
}
__name(getOriginalPathPrefix, "getOriginalPathPrefix");
function* executeRequest(request) {
  const requestPath = new URL(request.url).pathname;
  const normalizedRequestPath = requestPath.replace(/\/+/g, "/");
  for (const route of [...routes].reverse()) {
    if (route.method && route.method !== request.method) {
      continue;
    }
    const routeMatcher = match(route.routePath.replace(escapeRegex, "\\$&"), {
      end: false
    });
    const mountMatcher = match(route.mountPath.replace(escapeRegex, "\\$&"), {
      end: false
    });
    const matchResult = routeMatcher(requestPath) || routeMatcher(normalizedRequestPath);
    const originalMountMatch = mountMatcher(requestPath);
    const mountMatchResult = originalMountMatch || mountMatcher(normalizedRequestPath);
    if (matchResult && mountMatchResult) {
      const path = originalMountMatch ? originalMountMatch.path : getOriginalPathPrefix(requestPath, mountMatchResult.path);
      for (const handler of route.middlewares.flat()) {
        yield {
          handler,
          params: matchResult.params,
          path
        };
      }
    }
  }
  for (const route of routes) {
    if (route.method && route.method !== request.method) {
      continue;
    }
    const routeMatcher = match(route.routePath.replace(escapeRegex, "\\$&"), {
      end: true
    });
    const mountMatcher = match(route.mountPath.replace(escapeRegex, "\\$&"), {
      end: false
    });
    const matchResult = routeMatcher(requestPath);
    const mountMatchResult = mountMatcher(requestPath);
    if (matchResult && mountMatchResult && route.modules.length) {
      for (const handler of route.modules.flat()) {
        yield {
          handler,
          params: matchResult.params,
          path: matchResult.path
        };
      }
      break;
    }
  }
}
__name(executeRequest, "executeRequest");
var pages_template_worker_default = {
  async fetch(originalRequest, env, workerContext) {
    let request = originalRequest;
    const handlerIterator = executeRequest(request);
    let data = {};
    let isFailOpen = false;
    const next = /* @__PURE__ */ __name(async (input, init) => {
      if (input !== void 0) {
        let url = input;
        if (typeof input === "string") {
          url = new URL(input, request.url).toString();
        }
        request = new Request(url, init);
      }
      const result = handlerIterator.next();
      if (result.done === false) {
        const { handler, params, path } = result.value;
        const context = {
          request: new Request(request.clone()),
          functionPath: path,
          next,
          params,
          get data() {
            return data;
          },
          set data(value) {
            if (typeof value !== "object" || value === null) {
              throw new Error("context.data must be an object");
            }
            data = value;
          },
          env,
          waitUntil: workerContext.waitUntil.bind(workerContext),
          passThroughOnException: /* @__PURE__ */ __name(() => {
            isFailOpen = true;
          }, "passThroughOnException")
        };
        const response = await handler(context);
        if (!(response instanceof Response)) {
          throw new Error("Your Pages function should return a Response");
        }
        return cloneResponse(response);
      } else if ("ASSETS") {
        const response = await env["ASSETS"].fetch(request);
        return cloneResponse(response);
      } else {
        const response = await fetch(request);
        return cloneResponse(response);
      }
    }, "next");
    try {
      return await next();
    } catch (error) {
      if (isFailOpen) {
        const response = await env["ASSETS"].fetch(request);
        return cloneResponse(response);
      }
      throw error;
    }
  }
};
var cloneResponse = /* @__PURE__ */ __name((response) => (
  // https://fetch.spec.whatwg.org/#null-body-status
  new Response(
    [101, 204, 205, 304].includes(response.status) ? null : response.body,
    response
  )
), "cloneResponse");
export {
  pages_template_worker_default as default
};
