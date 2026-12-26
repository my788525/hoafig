import React from 'react';

const BASE = 'https://hoafig.com';

export function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export interface PersonEntity {
  '@type': 'Person';
  name: string;
  jobTitle: string;
  url: string;
  knowsAbout?: string[];
}

export const ELENA_VANCE_PERSON: PersonEntity = {
  '@type': 'Person',
  name: 'Elena Vance, J.D.',
  jobTitle: 'Statutory Research Lead, HOAFig',
  url: `${BASE}/about/#elena-vance`,
  knowsAbout: [
    'HOA Fine Statutory Caps',
    'Community Association Due Process',
    'Davis-Stirling Common Interest Development Act',
    'Federal FCC OTARD Preemption'
  ]
};

export const MARCUS_DELGADO_PERSON: PersonEntity = {
  '@type': 'Person',
  name: 'Marcus Delgado, CPA',
  jobTitle: 'HOA Reserve & Ledger Audit Reviewer, HOAFig',
  url: `${BASE}/about/#marcus-delgado`,
  knowsAbout: [
    'HOA Reserve Studies & Percent-Funded Modeling',
    'Special Assessment Voting Thresholds',
    'HUD/FHA Condominium Reserve Guidelines',
    'Statutory Payment-Priority Waterfalls'
  ]
};

export function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'HOAFig',
    url: BASE,
    logo: `${BASE}/favicon.svg`,
    description:
      'US HOA Fine Compliance, Special Assessment & Board Hearing Defense Platform covering 50 states and D.C. Statutory summary with direct .gov citations.',
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'Editorial & Statutory Corrections',
      email: 'support@hoafig.com',
      url: `${BASE}/contact/`
    }
  };
}

export function webSiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'HOAFig',
    url: BASE,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${BASE}/states/?q={search_term_string}`,
      'query-input': 'required name=search_term_string'
    }
  };
}

const DEFAULT_STATUTORY_CITATIONS = [
  'https://leginfo.legislature.ca.gov/',
  'https://www.leg.state.fl.us/',
  'https://statutes.capitol.texas.gov/'
];

export function webApplicationJsonLd(opts: {
  name: string;
  description: string;
  url: string;
  category?: string;
  citation?: string[];
  datePublished?: string;
  dateModified?: string;
  author?: PersonEntity;
  reviewedBy?: PersonEntity | string;
}) {
  const reviewer =
    typeof opts.reviewedBy === 'object' && opts.reviewedBy !== null
      ? opts.reviewedBy
      : MARCUS_DELGADO_PERSON;

  return {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: opts.name,
    description: opts.description,
    url: `${BASE}${opts.url}`,
    applicationCategory: opts.category || 'Legal & Financial Compliance Utility',
    operatingSystem: 'All',
    datePublished: opts.datePublished || '2026-01-15',
    dateModified: opts.dateModified || '2026-12-17',
    citation: opts.citation && opts.citation.length > 0 ? opts.citation : DEFAULT_STATUTORY_CITATIONS,
    author: opts.author || ELENA_VANCE_PERSON,
    reviewedBy: reviewer,
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD'
    }
  };
}

export function datasetJsonLd(opts: {
  name: string;
  description: string;
  url: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Dataset',
    name: opts.name,
    description: opts.description,
    url: `${BASE}${opts.url}`,
    license: 'https://hoafig.com/terms/',
    creator: {
      '@type': 'Organization',
      name: 'HOAFig'
    },
    temporalCoverage: '2026',
    spatialCoverage: {
      '@type': 'Country',
      name: 'United States'
    }
  };
}

export function breadcrumbJsonLd(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url.startsWith('http') ? item.url : `${BASE}${item.url}`
    }))
  };
}

export function faqJsonLd(items: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a
      }
    }))
  };
}

export function articleJsonLd(opts: {
  headline: string;
  description: string;
  url: string;
  datePublished?: string;
  dateModified?: string;
  author?: PersonEntity;
  reviewedBy?: PersonEntity;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: opts.headline,
    description: opts.description,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${BASE}${opts.url}`
    },
    datePublished: opts.datePublished || '2026-01-15',
    dateModified: opts.dateModified || '2026-12-17',
    author: opts.author || ELENA_VANCE_PERSON,
    reviewedBy: opts.reviewedBy || MARCUS_DELGADO_PERSON,
    publisher: {
      '@type': 'Organization',
      name: 'HOAFig',
      url: BASE,
      logo: {
        '@type': 'ImageObject',
        url: `${BASE}/favicon.svg`
      }
    }
  };
}
