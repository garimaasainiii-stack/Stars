import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  SPECIMENS,
  MONOGRAPHS,
  type RoutePage,
  type EnquiryTrack,
} from './data/archiveData';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CatalogueView } from './components/CatalogueView';
import { SpecimenDetailView } from './components/SpecimenDetailView';
import { ResearchView } from './components/ResearchView';
import { MediaView } from './components/MediaView';
import { EnquiryView } from './components/EnquiryView';
import {
  buildCatalogueSEO,
  buildEnquirySEO,
  buildMediaSEO,
  buildResearchSEO,
  buildSpecimenSEO,
  usePageSEO,
} from './utils/seo';

interface ParsedRoute {
  page: RoutePage;
  specimenSlug: string;
  monographIndex: number;
  isResearchHub: boolean;
}

function normalizePath(rawPath: string): string {
  const clean = rawPath.split('?')[0].replace(/\/+$/, '');
  return clean === '' ? '/' : clean;
}

function parseLocation(): ParsedRoute {
  // Support migrating legacy hash bookmarks seamlessly into clean History API paths
  const hash = window.location.hash.replace(/^#\/?/, '').trim();
  if (hash) {
    let targetPath = '/';
    if (hash === 'catalogue') targetPath = '/';
    else if (hash === 'specimen') targetPath = `/specimen/${SPECIMENS[0].slug}`;
    else if (hash.startsWith('specimen/')) targetPath = `/${hash}`;
    else if (hash === 'research') targetPath = '/research';
    else if (hash.startsWith('research/')) targetPath = `/${hash}`;
    else if (hash === 'media') targetPath = '/watch-and-listen';
    else if (hash === 'enquiry') targetPath = '/enquiry';

    window.history.replaceState({}, '', targetPath);
  }

  const pathname = normalizePath(window.location.pathname);

  if (pathname === '/catalogue') {
    window.history.replaceState({}, '', '/');
    return {
      page: 'catalogue',
      specimenSlug: SPECIMENS[0].slug,
      monographIndex: 0,
      isResearchHub: false,
    };
  }

  if (pathname === '/' ) {
    return {
      page: 'catalogue',
      specimenSlug: SPECIMENS[0].slug,
      monographIndex: 0,
      isResearchHub: false,
    };
  }

  if (pathname === '/specimen') {
    return {
      page: 'specimen',
      specimenSlug: SPECIMENS[0].slug,
      monographIndex: 0,
      isResearchHub: false,
    };
  }

  if (pathname.startsWith('/specimen/')) {
    const slug = pathname.slice('/specimen/'.length);
    const exists = SPECIMENS.some((s) => s.slug === slug);
    return {
      page: 'specimen',
      specimenSlug: exists ? slug : SPECIMENS[0].slug,
      monographIndex: 0,
      isResearchHub: false,
    };
  }

  if (pathname === '/research') {
    return {
      page: 'research',
      specimenSlug: SPECIMENS[0].slug,
      monographIndex: 0,
      isResearchHub: true,
    };
  }

  if (pathname.startsWith('/research/')) {
    const id = pathname.slice('/research/'.length);
    const idx = MONOGRAPHS.findIndex((m) => m.id === id);
    return {
      page: 'research',
      specimenSlug: SPECIMENS[0].slug,
      monographIndex: idx >= 0 ? idx : 0,
      isResearchHub: idx < 0,
    };
  }

  if (pathname === '/watch-and-listen' || pathname === '/media') {
    if (pathname === '/media') {
      window.history.replaceState({}, '', '/watch-and-listen');
    }
    return {
      page: 'media',
      specimenSlug: SPECIMENS[0].slug,
      monographIndex: 0,
      isResearchHub: false,
    };
  }

  if (pathname === '/enquiry') {
    return {
      page: 'enquiry',
      specimenSlug: SPECIMENS[0].slug,
      monographIndex: 0,
      isResearchHub: false,
    };
  }

  return {
    page: 'catalogue',
    specimenSlug: SPECIMENS[0].slug,
    monographIndex: 0,
    isResearchHub: false,
  };
}

export default function App() {
  const [route, setRoute] = useState<ParsedRoute>(() => parseLocation());
  const [enquiryTrack, setEnquiryTrack] = useState<EnquiryTrack | undefined>(undefined);
  const [enquiryContext, setEnquiryContext] = useState<string | undefined>(undefined);

  useEffect(() => {
    const onPopState = () => {
      setRoute(parseLocation());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((page: RoutePage, pathOverride?: string) => {
    const defaultPath =
      page === 'catalogue'
        ? '/'
        : page === 'media'
          ? '/watch-and-listen'
          : page === 'specimen'
            ? `/specimen/${SPECIMENS[0].slug}`
            : `/${page}`;
    const targetPath = normalizePath(pathOverride ?? defaultPath);
    if (normalizePath(window.location.pathname) !== targetPath || window.location.hash) {
      window.history.pushState({}, '', targetPath);
    }
    setRoute(parseLocation());
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleOpenSpecimen = useCallback(
    (slug: string) => {
      navigate('specimen', `/specimen/${slug}`);
    },
    [navigate]
  );

  const handleOpenResearch = useCallback(
    (monographIndex = 0) => {
      const mono = MONOGRAPHS[monographIndex] ?? MONOGRAPHS[0];
      navigate('research', `/research/${mono.id}`);
    },
    [navigate]
  );

  const handleOpenEnquiry = useCallback(
    (track?: EnquiryTrack, context?: string) => {
      setEnquiryTrack(track);
      setEnquiryContext(context);
      navigate('enquiry', '/enquiry');
    },
    [navigate]
  );

  const activeSpecimen =
    SPECIMENS.find((s) => s.slug === route.specimenSlug) ?? SPECIMENS[0];
  const activeMonograph =
    MONOGRAPHS[route.monographIndex] ?? MONOGRAPHS[0];

  const seoConfig = useMemo(() => {
    if (route.page === 'specimen') return buildSpecimenSEO(activeSpecimen);
    if (route.page === 'research') {
      return buildResearchSEO(activeMonograph, route.isResearchHub);
    }
    if (route.page === 'media') return buildMediaSEO();
    if (route.page === 'enquiry') return buildEnquirySEO();
    return buildCatalogueSEO();
  }, [route.page, route.isResearchHub, activeSpecimen, activeMonograph]);

  usePageSEO(seoConfig);

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface font-body overflow-x-hidden">
      <Header
        activePage={route.page}
        onNavigate={(page, path) => navigate(page, path)}
        onEnquire={() => handleOpenEnquiry('Educational Partnerships')}
      />

      {route.page === 'catalogue' && (
        <CatalogueView
          onOpenSpecimen={handleOpenSpecimen}
          onOpenResearch={handleOpenResearch}
          onOpenMedia={() => navigate('media', '/watch-and-listen')}
          onOpenEnquiry={handleOpenEnquiry}
        />
      )}

      {route.page === 'specimen' && (
        <SpecimenDetailView
          specimen={activeSpecimen}
          onBackToCatalogue={() => navigate('catalogue', '/')}
          onSelectSpecimen={handleOpenSpecimen}
          onOpenResearch={handleOpenResearch}
          onOpenEnquiry={handleOpenEnquiry}
        />
      )}

      {route.page === 'research' && (
        <ResearchView
          activeIndex={route.monographIndex}
          onSelectIndex={handleOpenResearch}
          onOpenSpecimen={handleOpenSpecimen}
          onOpenEnquiry={handleOpenEnquiry}
        />
      )}

      {route.page === 'media' && <MediaView onOpenEnquiry={handleOpenEnquiry} />}

      {route.page === 'enquiry' && (
        <EnquiryView
          initialTrack={enquiryTrack}
          initialContext={enquiryContext}
          onClearContext={() => setEnquiryContext(undefined)}
        />
      )}

      <Footer onNavigate={(page, path) => navigate(page, path)} />
    </div>
  );
}
