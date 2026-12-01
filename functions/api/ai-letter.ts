interface AiBinding {
  run: (
    model: string,
    input: {
      messages: { role: 'system' | 'user' | 'assistant'; content: string }[];
      max_tokens?: number;
      temperature?: number;
    }
  ) => Promise<{ response?: string }>;
}

interface Env {
  AI?: AiBinding;
}

interface AiLetterPayload {
  tier?: string;
  category?: string;
  state?: string;
  amount?: string | number;
  homeownerName?: string;
  associationName?: string;
  propertyAddress?: string;
  violationDate?: string;
  details?: string;
  advisorFirm?: string;
  advisorName?: string;
}

const CORS_HEADERS: Record<string, string> = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Content-Type': 'application/json; charset=utf-8',
};

const STATE_STATUTE_HINTS: Record<string, string> = {
  CA: 'California Davis-Stirling Common Interest Development Act (Cal. Civ. Code §§ 4000–6150, including § 5855 hearing notice, § 5850 fine schedule, and § 5605 special assessment caps)',
  FL: 'Florida Homeowners Association Act (Fla. Stat. § 720.305 14-day hearing & independent fining committee, § 720.303 records inspection)',
  TX: 'Texas Residential Property Owners Protection Act (Tex. Prop. Code § 209.006 written notice & cure period, § 209.007 board hearing)',
  AZ: 'Arizona Planned Communities Act (A.R.S. § 33-1803 notice, opportunity to be heard, and appeal rights)',
  CO: 'Colorado Common Interest Ownership Act (CCIOA, C.R.S. § 38-33.3-209.5 written notice, cure window, and $500 fine cap for certain violations)',
  NC: 'North Carolina Planned Community Act (N.C.G.S. § 47F-3-107.1 hearing & $100/day fine cap)',
  NV: 'Nevada Common-Interest Ownership Act (NRS § 116.31031 $100 per violation / $1,000 cap & hearing notice)',
};

function buildFallbackLetter(p: AiLetterPayload): string {
  const today = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
  const stateCode = (p.state || 'CA').toUpperCase();
  const statute =
    STATE_STATUTE_HINTS[stateCode] ||
    `applicable ${stateCode} Homeowners Association / Common Interest Community statutes and governing CC&Rs`;
  const amountStr = p.amount ? `$${String(p.amount).replace(/[^0-9.,]/g, '')}` : '$1,250';
  const tier = (p.tier || 'standard').toLowerCase();
  const category = p.category || 'HOA Violation Fine & Statutory Hearing Demand';
  const homeowner = p.homeownerName || '[HOMEOWNER NAME]';
  const hoa = p.associationName || '[HOA / COMMUNITY ASSOCIATION NAME]';
  const address = p.propertyAddress || '[PROPERTY ADDRESS / LOT #]';
  const dateStr = p.violationDate || '[DATE OF NOTICE]';
  const details = p.details || 'Disputed fine assessment, missing statutory cure period, and demand for ledger/records inspection.';

  const headerBlock = p.advisorFirm
    ? `${p.advisorFirm}\nPrepared by: ${p.advisorName || 'Property & Compliance Advisor'}\nOn behalf of: ${homeowner}\n`
    : `${homeowner}\n${address}\n`;

  const tierTone =
    tier === 'executive' || tier === 'tier3'
      ? 'FINAL PRE-LITIGATION STATUTORY DEMAND & NOTICE OF INTENT TO FILE REGULATORY / SMALL CLAIMS ACTION'
      : tier === 'escalation' || tier === 'tier2'
        ? 'FORMAL NOTICE OF PROCEDURAL DEFECT, FINE-CAP VIOLATION & DEMAND FOR RECORDS INSPECTION'
        : 'FORMAL REQUEST FOR BOARD HEARING, CURE VERIFICATION & FINE WAIVER';

  return `${headerBlock}${today}

VIA CERTIFIED MAIL — RETURN RECEIPT REQUESTED

Board of Directors & Community Association Manager
${hoa}
Re: ${tierTone}
Property: ${address}
Matter: ${category} | Disputed Amount: ${amountStr} | Notice Date: ${dateStr}

Dear Board of Directors and Managing Agent:

Please accept this formal written correspondence regarding the above-referenced ${category} and disputed assessment of ${amountStr}. Pursuant to ${statute} and the Association's recorded Declaration of Covenants, Conditions, and Restrictions (CC&Rs), I formally object to the imposition of this charge and demand an immediate administrative stay of all daily accruals, late fees, and collection activity.

1. STATUTORY & PROCEDURAL OBJECTIONS
Under ${statute}, an association may not impose a monetary penalty or special assessment without strict compliance with statutory notice, an opportunity to cure, and a duly noticed hearing before the Board or an independent fining committee. Specifically:
• Facts & Audit Summary: ${details}
• Disputed Exposure: ${amountStr}
• Demand for Ledger Audit: Please provide a complete, itemized account ledger showing principal assessments separately from any fines, interest, or administrative fees to verify compliance with statutory payment-priority waterfalls.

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

export const onRequestOptions = async () => {
  return new Response(null, { status: 204, headers: CORS_HEADERS });
};

export const onRequestPost = async (context: { request: Request; env: Env }) => {
  let payload: AiLetterPayload = {};
  try {
    payload = (await context.request.json()) as AiLetterPayload;
  } catch {
    return new Response(
      JSON.stringify({ ok: false, error: 'Invalid JSON request body.' }),
      { status: 400, headers: CORS_HEADERS }
    );
  }

  const tier = (payload.tier || 'standard').toLowerCase();
  const stateCode = (payload.state || 'CA').toUpperCase();
  const statute =
    STATE_STATUTE_HINTS[stateCode] ||
    `applicable ${stateCode} HOA / Common Interest Community statutes`;

  if (context.env?.AI) {
    try {
      const systemPrompt =
        'You are an HOA statutory compliance and homeowner defense letter drafter. ' +
        'Write a crisp, formal, Certified-Mail-ready demand letter citing the relevant state HOA statute (such as California Davis-Stirling Act, Florida Stat. § 720.305, Texas Prop. Code Ch. 209, etc.), ' +
        'addressing HOA Architectural Review (ARC) denials, fine disputes, or special assessment audits. ' +
        'Include a clear disclaimer at the bottom noting it is an educational template, not legal advice. Do not use markdown code fences.';

      const userPrompt = [
        `Tier: ${tier} (tier1/standard = polite hearing & cure request; tier2/escalation = formal statutory defect & records inspection demand; tier3/executive = final pre-litigation IDR/small-claims demand)`,
        `Category: ${payload.category || 'HOA Fine Dispute / Special Assessment Audit'}`,
        `State: ${stateCode} (${statute})`,
        `Disputed Amount: ${payload.amount || '$1,250'}`,
        `Homeowner: ${payload.homeownerName || '[HOMEOWNER NAME]'}`,
        `Association: ${payload.associationName || '[HOA NAME]'}`,
        `Property Address: ${payload.propertyAddress || '[PROPERTY ADDRESS]'}`,
        `Notice / Assessment Date: ${payload.violationDate || '[DATE]'}`,
        payload.advisorFirm
          ? `Prepared on White-Label Letterhead for Advisor Firm: ${payload.advisorFirm} (Advisor: ${payload.advisorName || 'Compliance Specialist'})`
          : '',
        `Case Details: ${payload.details || 'Procedural notice defect, statutory fine cap exceeded, and demand for itemized ledger & records.'}`,
      ]
        .filter(Boolean)
        .join('\n');

      const aiRes = await context.env.AI.run('@cf/meta/llama-3.1-8b-instruct', {
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt },
        ],
        max_tokens: 1100,
        temperature: 0.3,
      });

      if (aiRes?.response && aiRes.response.trim().length > 120) {
        return new Response(
          JSON.stringify({
            ok: true,
            letter: aiRes.response.trim(),
            source: 'workers-ai',
            tier,
            state: stateCode,
          }),
          { status: 200, headers: CORS_HEADERS }
        );
      }
    } catch {
      // Fall through to deterministic statutory template
    }
  }

  return new Response(
    JSON.stringify({
      ok: true,
      letter: buildFallbackLetter(payload),
      source: 'template-fallback',
      tier,
      state: stateCode,
    }),
    { status: 200, headers: CORS_HEADERS }
  );
};
