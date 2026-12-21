import { useEffect } from 'react';
import {
  ASSETS,
  DOCUMENTARIES,
  MONOGRAPHS,
  PODCASTS,
  SPECIMENS,
  type MonographItem,
  type SpecimenItem,
} from '../data/archiveData';

export const SITE_NAME = 'BEYOND EARTH';
export const DEFAULT_ORIGIN =
  'https://ais-pre-2eexl2dpx7ztbukcckpdpk-827494075893.asia-east1.run.app';

export interface FaqItem {
  question: string;
  answer: string;
}

export interface PageSEOConfig {
  title: string;
  description: string;
  canonicalPath: string;
  ogType?: 'website' | 'article';
  imagePath?: string;
  imageAlt?: string;
  jsonLd: Record<string, unknown>[];
}

export const CATALOGUE_FAQS: FaqItem[] = [
  {
    question: 'What is included in the BEYOND EARTH Space Catalogue?',
    answer:
      'The catalogue indexes six curated dossiers spanning planets and worlds (Mars & Jezero Crater, TRAPPIST-1e), deep-space objects (Sagittarius A*, Andromeda Galaxy M31), and human spaceflight milestones (Orbital EVA Suit, Apollo 11 Saturn V).',
  },
  {
    question: 'Are BEYOND EARTH research articles and datasets free to explore?',
    answer:
      'Yes. Every specimen dossier, monograph, documentary chapter preview, and quiz is openly browsable with no paywalls or checkout screens. Universities and educators can request high-resolution figures or classroom packs via the Partner & Enquiry Hub.',
  },
  {
    question: 'How quickly does the curatorial desk respond to partnership enquiries?',
    answer:
      'Academic, institutional, and media partnership enquiries receive a response within 2 business days through the Enquiry Hub.',
  },
];

export const MEDIA_FAQS: FaqItem[] = [
  {
    question: 'Which documentaries are featured in the BEYOND EARTH video archive?',
    answer:
      'The video archive features three original programs: Galaxies Beyond the Milky Way (42 min 4K documentary), Inside the Orbital Suit (28 min interview series), and Ignition: The Saturn V Story (18 min archival short film).',
  },
  {
    question: 'Can educators license films or quizzes for classroom use?',
    answer:
      'Yes. Educators and institutions can request documentary screening links, speaker sessions, or classroom quiz packs directly through the Partner & Enquiry Hub.',
  },
  {
    question: 'How far from Earth is Voyager 1?',
    answer:
      'Voyager 1 is operating beyond the heliopause in interstellar space at approximately 165.4 AU from Earth, corresponding to a one-way radio signal travel time of 22 hours and 54 minutes.',
  },
];

export const ENQUIRY_FAQS: FaqItem[] = [
  {
    question: 'Which enquiry tracks are available at BEYOND EARTH?',
    answer:
      'Six tracks are supported: Educational Partnerships, Research Collaborations, Media & Content Partnerships, Advertising & Sponsorships, Events & Webinars, and General Enquiries.',
  },
  {
    question: 'What is the response time for institutional or media enquiries?',
    answer:
      'The academic, institutional, and media partnership desks respond within 2 business days.',
  },
  {
    question: 'Where are submitted enquiries stored in this web application?',
    answer:
      'Submitted enquiries generate a confirmation reference ID and are logged locally in your browser storage so you can review your recent brief history during future visits.',
  },
];

export function getSpecimenFaqs(specimen: SpecimenItem): FaqItem[] {
  const firstMetric = specimen.telemetry[0];
  const secondMetric = specimen.telemetry[1];
  const firstMilestone = specimen.milestones[0];

  return [
    {
      question: `What are the key verified telemetry parameters for ${specimen.title}?`,
      answer: `${firstMetric.label.toLowerCase()} is ${firstMetric.value} and ${secondMetric.label.toLowerCase()} is ${secondMetric.value}. Primary archive observations rely on ${specimen.keyInstrument}.`,
    },
    {
      question: `What major mission milestone is tracked for ${specimen.shortName}?`,
      answer: `${firstMilestone.title} (${firstMilestone.status}): ${firstMilestone.description}`,
    },
    {
      question: `How can educators request datasets or imagery for ${specimen.shortName}?`,
      answer: `${specimen.enquiryCopy} Use the Partner & Enquiry Hub and select Research Collaborations or Educational Partnerships.`,
    },
  ];
}

export function getMonographFaqs(mono: MonographItem): FaqItem[] {
  return [
    {
      question: `Who authored ${mono.shortTitle} and what is its primary target?`,
      answer: `${mono.shortTitle} is authored by ${mono.author} (${mono.published.toLowerCase()}), focusing on ${mono.primaryTarget} using observations from ${mono.keyInstrument} at a reference scale of ${mono.referenceScale}.`,
    },
    {
      question: `What is the main finding of ${mono.code}?`,
      answer: mono.keyFindings[0],
    },
    {
      question: `How do I cite ${mono.shortTitle} in academic work?`,
      answer: mono.citationApa,
    },
  ];
}

function getBaseOrigin(): string {
  if (typeof window !== 'undefined' && window.location.origin) {
    return window.location.origin;
  }
  return DEFAULT_ORIGIN;
}

function toAbsoluteUrl(pathOrUrl: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  const origin = getBaseOrigin().replace(/\/$/, '');
  const normalized = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`;
  return `${origin}${normalized}`;
}

function buildOrgAndWebsiteNodes(): Record<string, unknown>[] {
  const origin = getBaseOrigin().replace(/\/$/, '');
  return [
    {
      '@type': 'Organization',
      '@id': `${origin}/#organization`,
      name: SITE_NAME,
      url: `${origin}/`,
      description:
        'Open space catalogue, peer-reviewed research monographs, documentary briefings, and institutional partnership desk.',
      logo: toAbsoluteUrl(ASSETS.mars),
    },
    {
      '@type': 'WebSite',
      '@id': `${origin}/#website`,
      name: SITE_NAME,
      url: `${origin}/`,
      description:
        'Explore verified celestial specimens, peer-reviewed astrophysics monographs, documentaries, and space mission dossiers.',
      publisher: { '@id': `${origin}/#organization` },
      inLanguage: 'en',
    },
  ];
}

function buildBreadcrumbNode(
  items: { name: string; path: string }[]
): Record<string, unknown> {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: toAbsoluteUrl(item.path),
    })),
  };
}

function buildFaqNode(faqs: FaqItem[]): Record<string, unknown> {
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function buildCatalogueSEO(): PageSEOConfig {
  const origin = getBaseOrigin().replace(/\/$/, '');
  return {
    title: 'BEYOND EARTH — Space Catalogue & Research Hub',
    description:
      'Explore verified celestial specimens, peer-reviewed astrophysics monographs, documentaries, and space mission dossiers in the BEYOND EARTH archive.',
    canonicalPath: '/',
    ogType: 'website',
    imagePath: ASSETS.mars,
    imageAlt: 'Mars Jezero Crater orbital survey featuring an ancient braided river delta',
    jsonLd: [
      ...buildOrgAndWebsiteNodes(),
      {
        '@type': 'CollectionPage',
        name: 'BEYOND EARTH Space Catalogue',
        url: toAbsoluteUrl('/'),
        description:
          'Curated celestial and mission dossiers spanning planets, black holes, galaxies, and human spaceflight.',
        isPartOf: { '@id': `${origin}/#website` },
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: SPECIMENS.map((s, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: s.title,
            url: toAbsoluteUrl(`/specimen/${s.slug}`),
          })),
        },
      },
      buildBreadcrumbNode([{ name: 'Catalogue', path: '/' }]),
      buildFaqNode(CATALOGUE_FAQS),
    ],
  };
}

export function buildSpecimenSEO(specimen: SpecimenItem): PageSEOConfig {
  const origin = getBaseOrigin().replace(/\/$/, '');
  const titleMap: Record<string, string> = {
    mars: 'Mars & Jezero Crater Dossier — BEYOND EARTH',
    'sagittarius-a': 'Sagittarius A* Black Hole — BEYOND EARTH',
    'trappist-1e': 'TRAPPIST-1e & Ocean Worlds — BEYOND EARTH',
    andromeda: 'Andromeda Galaxy (M31) Dossier — BEYOND EARTH',
    'orbital-suit': 'Inside the Orbital EVA Suit — BEYOND EARTH',
    'apollo-11': 'Apollo 11 & Saturn V Launch — BEYOND EARTH',
  };
  const descMap: Record<string, string> = {
    mars: 'Inspect Mars Jezero Crater orbital imagery, verified telemetry (1.52 AU, 3.72 m/s²), Perseverance Rover logs, and MOXIE oxygen milestones.',
    'sagittarius-a':
      'Examine Sagittarius A* telemetry (4.15M solar masses, 26,670 ly), Event Horizon Telescope polarized imaging, and S2 stellar orbit milestones.',
    'trappist-1e':
      'Explore TRAPPIST-1e habitable-zone telemetry (40.7 ly), JWST NIRSpec transit spectroscopy, and Europa subsurface ocean mission briefings.',
    andromeda:
      'Review Andromeda Galaxy (M31) parameters (2.54M ly, 152,000 ly disk), PHAT stellar survey data, and dark matter halo mapping research.',
    'orbital-suit':
      'Explore human spaceflight EVA suit specifications (29.6 kPa, 8-hour oxygen endurance), station repair logs, and lunar surface mobility tests.',
    'apollo-11':
      'Study Apollo 11 Saturn V launch specifications (34.5 MN thrust, 110.6 m height), stage separation logs, and restored archival telemetry.',
  };
  const canonicalPath = `/specimen/${specimen.slug}`;
  const faqs = getSpecimenFaqs(specimen);

  return {
    title: titleMap[specimen.slug] ?? `${specimen.title} — BEYOND EARTH`,
    description: descMap[specimen.slug] ?? specimen.description.slice(0, 158),
    canonicalPath,
    ogType: 'article',
    imagePath: specimen.image,
    imageAlt: specimen.imageAlt,
    jsonLd: [
      ...buildOrgAndWebsiteNodes(),
      {
        '@type': 'Article',
        headline: specimen.title,
        description: specimen.description,
        image: toAbsoluteUrl(specimen.image),
        mainEntityOfPage: toAbsoluteUrl(canonicalPath),
        articleSection: specimen.category,
        publisher: { '@id': `${origin}/#organization` },
        isPartOf: { '@id': `${origin}/#website` },
      },
      buildBreadcrumbNode([
        { name: 'Catalogue', path: '/' },
        { name: specimen.shortName, path: canonicalPath },
      ]),
      buildFaqNode(faqs),
    ],
  };
}

function monthYearToIso(publishedText: string): string {
  const map: Record<string, string> = {
    DEC: '12',
    NOV: '11',
    OCT: '10',
  };
  const match = publishedText.match(/([A-Z]{3})\s+(\d{4})/);
  if (!match) return '2026-12-01';
  return `${match[2]}-${map[match[1]] ?? '01'}-01`;
}

export function buildResearchSEO(mono: MonographItem, isHubPath: boolean): PageSEOConfig {
  const origin = getBaseOrigin().replace(/\/$/, '');
  const titleMap: Record<string, string> = {
    'black-holes': 'Mysteries of Black Holes Monograph — BEYOND EARTH',
    'extraterrestrial-life': 'Extraterrestrial Life Monograph — BEYOND EARTH',
    'mars-exploration': 'Future of Mars Exploration — BEYOND EARTH',
  };
  const descMap: Record<string, string> = {
    'black-holes':
      "Read Dr. Elena Vance's monograph on Sagittarius A*, event horizons, Hawking radiation, and polarized EHT radio interferometry findings.",
    'extraterrestrial-life':
      "Read Dr. Marcus Chen's astrobiology monograph on TRAPPIST-1e atmospheric biosignatures, JWST spectroscopy, and Europa's subsurface ocean.",
    'mars-exploration':
      "Read Dr. Sara Al-Mansoor's planetary science monograph on Jezero Crater sample return, MOXIE oxygen production, and orbital habitats.",
  };

  const canonicalPath = isHubPath ? '/research' : `/research/${mono.id}`;
  const title = isHubPath
    ? 'Space Research Monographs — BEYOND EARTH'
    : titleMap[mono.id] ?? `${mono.shortTitle} — BEYOND EARTH`;
  const description = isHubPath
    ? 'Read peer-reviewed BEYOND EARTH monographs on black holes, astrobiology, and Mars exploration with copyable APA and BibTeX citation kits.'
    : descMap[mono.id] ?? mono.lead.slice(0, 158);
  const faqs = getMonographFaqs(mono);

  return {
    title,
    description,
    canonicalPath,
    ogType: 'article',
    imagePath: mono.image,
    imageAlt: mono.imageAlt,
    jsonLd: [
      ...buildOrgAndWebsiteNodes(),
      {
        '@type': 'ScholarlyArticle',
        headline: mono.title,
        description: mono.lead,
        image: toAbsoluteUrl(mono.image),
        datePublished: monthYearToIso(mono.published),
        author: {
          '@type': 'Person',
          name: mono.author,
        },
        publisher: { '@id': `${origin}/#organization` },
        mainEntityOfPage: toAbsoluteUrl(canonicalPath),
        citation: mono.citationApa,
        about: mono.primaryTarget,
      },
      buildBreadcrumbNode([
        { name: 'Catalogue', path: '/' },
        { name: 'Research', path: '/research' },
        ...(isHubPath ? [] : [{ name: mono.shortTitle, path: canonicalPath }]),
      ]),
      buildFaqNode(faqs),
    ],
  };
}

export function buildMediaSEO(): PageSEOConfig {
  const origin = getBaseOrigin().replace(/\/$/, '');
  return {
    title: 'Watch, Listen & Space Quizzes — BEYOND EARTH',
    description:
      'Watch space documentaries, stream scientist interview podcasts, and test your knowledge with interactive astronomy quizzes on BEYOND EARTH.',
    canonicalPath: '/watch-and-listen',
    ogType: 'website',
    imagePath: ASSETS.andromeda,
    imageAlt: 'Deep-field telescope view of the Andromeda spiral galaxy M31',
    jsonLd: [
      ...buildOrgAndWebsiteNodes(),
      {
        '@type': 'CollectionPage',
        name: 'Watch, Listen & Explore — BEYOND EARTH',
        url: toAbsoluteUrl('/watch-and-listen'),
        description:
          'Documentaries, mission scientist podcast interviews, and interactive astronomy knowledge quizzes.',
        isPartOf: { '@id': `${origin}/#website` },
        hasPart: [
          ...DOCUMENTARIES.map((doc) => ({
            '@type': 'VideoObject',
            name: doc.title,
            description: doc.summary,
            thumbnailUrl: toAbsoluteUrl(doc.image),
            uploadDate: `${doc.releaseYear}-01-01`,
            duration: `PT${Math.round(doc.durationSeconds / 60)}M`,
            director: { '@type': 'Person', name: doc.director },
          })),
          ...PODCASTS.map((ep) => ({
            '@type': 'PodcastEpisode',
            name: ep.title,
            description: ep.summary,
            timeRequired: `PT${Math.round(ep.durationSeconds / 60)}M`,
            partOfSeries: {
              '@type': 'PodcastSeries',
              name: 'BEYOND EARTH Audio Feed',
            },
          })),
        ],
      },
      buildBreadcrumbNode([
        { name: 'Catalogue', path: '/' },
        { name: 'Watch & Listen', path: '/watch-and-listen' },
      ]),
      buildFaqNode(MEDIA_FAQS),
    ],
  };
}

export function buildEnquirySEO(): PageSEOConfig {
  const origin = getBaseOrigin().replace(/\/$/, '');
  return {
    title: 'Partner & Enquiry Hub — BEYOND EARTH',
    description:
      'Connect with BEYOND EARTH for educational curriculum kits, research datasets, documentary screenings, sponsorships, and live science webinars.',
    canonicalPath: '/enquiry',
    ogType: 'website',
    imagePath: ASSETS.astronaut,
    imageAlt: 'Astronaut commander in an orbital EVA suit helmet reflecting Earth',
    jsonLd: [
      ...buildOrgAndWebsiteNodes(),
      {
        '@type': 'ContactPage',
        name: 'Partner & Enquiry Hub — BEYOND EARTH',
        url: toAbsoluteUrl('/enquiry'),
        description:
          'Direct partnership and enquiry desk connecting educators, researchers, broadcasters, and sponsors with BEYOND EARTH.',
        isPartOf: { '@id': `${origin}/#website` },
      },
      buildBreadcrumbNode([
        { name: 'Catalogue', path: '/' },
        { name: 'Partner & Enquiry', path: '/enquiry' },
      ]),
      buildFaqNode(ENQUIRY_FAQS),
    ],
  };
}

function setMetaTag(attr: 'name' | 'property', key: string, content: string): void {
  let el = document.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setCanonicalLink(href: string): void {
  let el = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function usePageSEO(config: PageSEOConfig): void {
  useEffect(() => {
    const canonicalUrl = toAbsoluteUrl(config.canonicalPath);
    const ogImage = toAbsoluteUrl(config.imagePath ?? ASSETS.mars);

    document.title = config.title;
    setMetaTag('name', 'description', config.description);
    setMetaTag('name', 'robots', 'index, follow');

    setCanonicalLink(canonicalUrl);

    setMetaTag('property', 'og:type', config.ogType ?? 'website');
    setMetaTag('property', 'og:site_name', SITE_NAME);
    setMetaTag('property', 'og:title', config.title);
    setMetaTag('property', 'og:description', config.description);
    setMetaTag('property', 'og:url', canonicalUrl);
    setMetaTag('property', 'og:image', ogImage);
    if (config.imageAlt) {
      setMetaTag('property', 'og:image:alt', config.imageAlt);
    }

    setMetaTag('name', 'twitter:card', 'summary_large_image');
    setMetaTag('name', 'twitter:title', config.title);
    setMetaTag('name', 'twitter:description', config.description);
    setMetaTag('name', 'twitter:image', ogImage);

    const scriptId = 'beyond-earth-jsonld';
    let script = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': config.jsonLd,
    });
  }, [config]);
}

export const MONOGRAPH_LIST_COUNT = MONOGRAPHS.length;
