import { useCallback, useEffect, useState } from "react";
import {
  CONTENT,
  SECTIONS,
  type CertificateItem,
  type CompanyFolio,
  type GalleryFolder,
} from "./data/content";
import {
  ARCHIVE_ENTRY_CONFIRMED_KEY,
  findFolioIndexById,
  findGalleryFolderById,
  resolveCompanyJournalTarget,
} from "./utils/archive";
import { ImperialBackdrop, ImperialCursor } from "./components/Atmosphere";
import { Navigation } from "./components/Navigation";
import { ImperialSplitPreloader } from "./components/Ornaments";
import { HeroAndAbout } from "./components/HeroAndAbout";
import { CredentialsAndItinerary } from "./components/CredentialsAndItinerary";
import { CompanyFolios } from "./components/CompanyFolios";
import { GalleryAndReflections } from "./components/GalleryAndReflections";
import { ContactAndFooter } from "./components/ContactAndFooter";
import { CertificateModal, GalleryLightbox } from "./components/Modals";

function isConfirmedContactReturn(): boolean {
  if (typeof window === "undefined") return false;
  if (new URLSearchParams(window.location.search).get("contact") !== "sent") {
    return false;
  }
  try {
    return window.sessionStorage.getItem(ARCHIVE_ENTRY_CONFIRMED_KEY) === "1";
  } catch {
    return false;
  }
}

export default function App() {
  const [reducedEffects, setReducedEffects] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });

  const [showPreloader, setShowPreloader] = useState(
    () => !isConfirmedContactReturn()
  );
  const [activeSection, setActiveSection] = useState<string>(SECTIONS[0].id);
  const [activeFolioIndex, setActiveFolioIndex] = useState<number>(0);
  const [expandAllFolios, setExpandAllFolios] = useState<boolean>(false);

  const [activeCertificate, setActiveCertificate] =
    useState<CertificateItem | null>(null);
  const [lightboxState, setLightboxState] = useState<{
    folder: GalleryFolder;
    index: number;
  } | null>(null);

  // Sync reduced-effects class on <html>
  useEffect(() => {
    document.documentElement.classList.toggle("reduced-effects", reducedEffects);
  }, [reducedEffects]);

  useEffect(() => {
    if (!showPreloader) return;
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    setActiveSection(SECTIONS[0].id);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [showPreloader]);

  // Listen for OS prefers-reduced-motion changes
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (e: MediaQueryListEvent) => setReducedEffects(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Active section tracking via IntersectionObserver
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const sectionElements = SECTIONS.map((s) =>
      document.getElementById(s.id)
    ).filter((el): el is HTMLElement => Boolean(el));

    if (sectionElements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-22% 0px -55% 0px",
        threshold: [0.05, 0.25, 0.5],
      }
    );

    sectionElements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handlePreloaderComplete = useCallback(() => {
    setShowPreloader(false);
    setActiveSection(SECTIONS[0].id);
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    window.requestAnimationFrame(() => {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
      setActiveSection(SECTIONS[0].id);
    });
    try {
      window.sessionStorage.setItem(ARCHIVE_ENTRY_CONFIRMED_KEY, "1");
    } catch {
      // The archive remains usable if session storage is unavailable.
    }
  }, []);

  const handleNavigate = useCallback(
    (sectionId: string) => {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({
          behavior: reducedEffects ? "auto" : "smooth",
          block: "start",
        });
        setActiveSection(sectionId);
      }
    },
    [reducedEffects]
  );

  const handleSelectCompanyFromItinerary = useCallback(
    (companyId: string) => {
      const idx = findFolioIndexById(CONTENT.companies, companyId);
      setActiveFolioIndex(idx);
      setExpandAllFolios(false);
      handleNavigate("companies");
    },
    [handleNavigate]
  );

  const handleOpenJournalPage = useCallback((company: CompanyFolio) => {
    const target = resolveCompanyJournalTarget(company);
    const folder = findGalleryFolderById(CONTENT.galleryFolders, target.folderId);
    if (folder) {
      setLightboxState({ folder, index: target.plateIndex });
    }
  }, []);

  const handleOpenCompanyPhotos = useCallback((company: CompanyFolio) => {
    const folder = findGalleryFolderById(
      CONTENT.galleryFolders,
      company.galleryFolderId
    );
    if (folder) {
      setLightboxState({ folder, index: 0 });
    }
  }, []);

  const handleOpenGalleryFolder = useCallback(
    (folder: GalleryFolder, plateIndex = 0) => {
      setLightboxState({ folder, index: plateIndex });
    },
    []
  );

  const handleScrollTop = useCallback(() => {
    window.scrollTo({
      top: 0,
      behavior: reducedEffects ? "auto" : "smooth",
    });
  }, [reducedEffects]);

  const activeCompanyId =
    CONTENT.companies[activeFolioIndex]?.id ?? CONTENT.companies[0].id;

  return (
    <div className="relative min-h-screen bg-[#070406] text-[#F7EFE6]">
      {/* Fixed Atmospheric Backdrop */}
      <ImperialBackdrop reducedEffects={reducedEffects} paused={showPreloader} />

      {/* Desktop Imperial Custom Cursor */}
      <ImperialCursor reducedEffects={reducedEffects} />

      {/* Archive entrance gate; the portfolio opens only after explicit activation. */}
      {showPreloader && (
        <ImperialSplitPreloader
          onComplete={handlePreloaderComplete}
          reducedEffects={reducedEffects}
        />
      )}

      {/* Fixed Header, Mobile Drawer & Right Progress Rail */}
      <Navigation activeSection={activeSection} onNavigate={handleNavigate} />

      {/* Main Museum Archive Landmarks (Sections I–VIII) */}
      <main id="main-content" className="relative z-10">
        <HeroAndAbout
          reducedEffects={reducedEffects}
          archiveEntered={!showPreloader}
          onNavigate={handleNavigate}
        />

        <CredentialsAndItinerary
          reducedEffects={reducedEffects}
          activeCompanyId={activeCompanyId}
          onSelectCertificate={setActiveCertificate}
          onSelectCompanyFromItinerary={handleSelectCompanyFromItinerary}
        />

        <CompanyFolios
          activeIndex={activeFolioIndex}
          expandAll={expandAllFolios}
          reducedEffects={reducedEffects}
          onSelectIndex={setActiveFolioIndex}
          onToggleExpandAll={() => setExpandAllFolios((prev) => !prev)}
          onOpenJournalPage={handleOpenJournalPage}
          onOpenCompanyPhotos={handleOpenCompanyPhotos}
        />

        <GalleryAndReflections
          reducedEffects={reducedEffects}
          onOpenFolder={handleOpenGalleryFolder}
        />

        <ContactAndFooter
          reducedEffects={reducedEffects}
          onToggleReducedEffects={() => setReducedEffects((prev) => !prev)}
          onScrollTop={handleScrollTop}
        />
      </main>

      {/* Modals */}
      <CertificateModal
        certificate={activeCertificate}
        onClose={() => setActiveCertificate(null)}
      />

      <GalleryLightbox
        folder={lightboxState?.folder ?? null}
        initialIndex={lightboxState?.index ?? 0}
        onClose={() => setLightboxState(null)}
      />
    </div>
  );
}
