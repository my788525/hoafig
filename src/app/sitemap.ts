import type { MetadataRoute } from 'next';
import { HOA_STATUTES_2026 } from '@/data/hoa_statutes_2026';
import { HOA_CASES } from '@/data/cases';
import { HOA_GUIDES } from '@/data/guides';

export const dynamic = 'force-static';

const BASE = 'https://hoafig.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    '',
    '/wizard/',
    '/calculators/',
    '/calculators/hoa-fine-compliance/',
    '/calculators/special-assessment-calculator/',
    '/calculators/hoa-reserve-study-calculator/',
    '/calculators/non-warrantable-condo-calculator/',
    '/calculators/hoa-late-fee-auditor/',
    '/calculators/arc-override-checker/',
    '/calculators/selective-enforcement-analyzer/',
    '/calculators/ccr-preemption-checker/',
    '/calculators/ca-hoa-partial-outsourcing-calculator/',
    '/calculators/2027-hoa-rule-fine-audit/',
    '/states/',
    '/research/2026-2027-50-state-hoa-fine-cap-and-hearing-index/',
    '/reports/2026-us-50-state-hoa-fine-and-hearing-index/',
    '/embed/',
    '/cases/',
    '/guides/',
    '/guides/2027-hoa-fine-caps-special-assessments-audit/',
    '/guides/hoa-ignored-objection/',
    '/guides/hoa-special-assessment-reserve-audit-checklist/',
    '/guides/road-to-housing-act-1001-hoa-rental-caps/',
    '/pitfalls/',
    '/toolkits/',
    '/statutes/',
    '/methodology/',
    '/editorial-policy/',
    '/changelog/',
    '/about/',
    '/contact/',
    '/privacy/',
    '/terms/',
    '/disclaimer/'
  ];

  const updatedRoutes20261217 = new Set([
    '/calculators/hoa-fine-compliance/',
    '/calculators/special-assessment-calculator/',
    '/about/'
  ]);

  const routes: MetadataRoute.Sitemap = staticRoutes.map((r) => ({
    url: BASE + (r || '/'),
    lastModified: r === '/guides/road-to-housing-act-1001-hoa-rental-caps/' ? '2027-01-01' : r === '/calculators/non-warrantable-condo-calculator/' ? '2026-12-23' : updatedRoutes20261217.has(r) ? '2026-12-17' : '2026-11-01',
    changeFrequency: r === '' ? 'daily' : r === '/wizard/' || r.startsWith('/calculators/') || r === '/pitfalls/' || r === '/toolkits/' ? 'weekly' : 'monthly',
    priority: r === '' ? 1.0 : r === '/wizard/' ? 0.95 : r.startsWith('/calculators/') || r === '/pitfalls/' || r === '/toolkits/' ? 0.9 : 0.8
  }));

  const stateRoutes: MetadataRoute.Sitemap = HOA_STATUTES_2026.map((s) => ({
    url: `${BASE}/states/${s.slug}/`,
    lastModified: '2026-11-01',
    changeFrequency: 'weekly',
    priority: 0.85
  }));

  const top10AppealSlugs = [
    'california',
    'florida',
    'texas',
    'arizona',
    'colorado',
    'north-carolina',
    'georgia',
    'virginia',
    'illinois',
    'washington'
  ];

  const appealRoutes: MetadataRoute.Sitemap = top10AppealSlugs.map((slug) => ({
    url: `${BASE}/states/${slug}/fine-appeal/`,
    lastModified: '2026-11-30',
    changeFrequency: 'monthly',
    priority: 0.85
  }));

  const caseRoutes: MetadataRoute.Sitemap = HOA_CASES.map((c) => ({
    url: `${BASE}/cases/${c.slug}/`,
    lastModified: '2026-11-01',
    changeFrequency: 'monthly',
    priority: 0.8
  }));

  const guideRoutes: MetadataRoute.Sitemap = HOA_GUIDES.map((g) => ({
    url: `${BASE}/guides/${g.slug}/`,
    lastModified: g.updated,
    changeFrequency: 'monthly',
    priority: 0.8
  }));

  return [...routes, ...stateRoutes, ...appealRoutes, ...caseRoutes, ...guideRoutes];
}
