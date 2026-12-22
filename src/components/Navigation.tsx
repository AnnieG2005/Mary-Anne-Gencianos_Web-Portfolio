import { useEffect, useRef, useState } from "react";
import { CONTENT, SECTIONS } from "../data/content";
import { MbgSeal } from "./Ornaments";

interface NavigationProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export function Navigation({ activeSection, onNavigate }: NavigationProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  // Direct-DOM RAF reading progress bar (zero React re-renders on scroll)
  useEffect(() => {
    let rafId = 0;
    let docHeight = Math.max(
      0,
      document.documentElement.scrollHeight - window.innerHeight
    );

    const updateProgress = () => {
      rafId = 0;
      const bar = progressBarRef.current;
      if (!bar) return;
      const progress =
        docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
      bar.style.transform = `scaleX(${progress.toFixed(4)})`;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    const measure = () => {
      docHeight = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight
      );
      onScroll();
    };

    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(measure)
        : null;
    resizeObserver?.observe(document.body);

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      resizeObserver?.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
    };
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [drawerOpen]);

  const handleLinkClick = (sectionId: string) => {
    setDrawerOpen(false);
    onNavigate(sectionId);
  };

  return (
    <>
      {/* Accessible Skip-to-Content Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[95] focus:px-4 focus:py-2.5 focus:bg-[#6E0D20] focus:text-[#FAD4AE] focus:border focus:border-[#FAD4AE] font-mono-meta text-xs uppercase tracking-widest"
      >
        Skip to content
      </a>

      {/* Fixed Obsidian Header (no live backdrop-blur) */}
      <header className="fixed top-0 inset-x-0 z-50 bg-[#070406]/[0.97] border-b border-[#E8A872]/18 no-print">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-6">
          {/* Left: M·B·G seal + Archive title / ADV 103 · BSIT */}
          <a
            href="#introduction"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick("introduction");
            }}
            className="flex items-center gap-3 shrink-0 group"
          >
            <MbgSeal size={38} className="shrink-0 transition-transform duration-200 group-hover:scale-105" />
            <div className="leading-tight">
              <span className="block font-cinzel text-sm sm:text-[15px] font-semibold tracking-[0.12em] text-[#F4CCA1] whitespace-nowrap">
                {CONTENT.archiveTitle}
              </span>
              <span className="block font-mono-meta text-[10px] uppercase tracking-[0.22em] text-[#C2ACA1] whitespace-nowrap">
                {CONTENT.courseBadge}
              </span>
            </div>
          </a>

          {/* Right (Desktop lg:): 8 spacious links (I. Intro -> VIII. Contact) */}
          <nav
            aria-label="Primary Archive Navigation"
            className="hidden lg:flex items-center gap-1 xl:gap-2"
          >
            {SECTIONS.map((sec) => {
              const isActive = activeSection === sec.id;
              return (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(sec.id);
                  }}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative px-2.5 xl:px-3 py-2 font-mono-meta text-[11px] uppercase tracking-[0.14em] whitespace-nowrap shrink-0 transition-colors ${
                    isActive
                      ? "text-[#FAD4AE]"
                      : "text-[#C2ACA1] hover:text-[#F5EDE4]"
                  }`}
                >
                  <span
                    className={`mr-1 transition-colors ${
                      isActive ? "text-[#FAD4AE]" : "text-[#E8A872]/70"
                    }`}
                  >
                    {sec.roman}.
                  </span>
                  {sec.navLabel}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-2 -bottom-0.5 h-[1.5px]"
                      style={{
                        background:
                          "linear-gradient(90deg, transparent, #FAD4AE, transparent)",
                      }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Mobile Menu Button (>=44x44px tap target) */}
          <button
            type="button"
            onClick={() => setDrawerOpen((prev) => !prev)}
            aria-expanded={drawerOpen}
            aria-controls="mobile-archive-drawer"
            aria-label={drawerOpen ? "Close archive menu" : "Open archive menu"}
            className="lg:hidden min-w-[44px] min-h-[44px] flex items-center justify-center border border-[#E8A872]/35 bg-[#120409] text-[#FAD4AE] hover:border-[#FAD4AE] transition-colors"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              {drawerOpen ? (
                <path
                  d="M4.5 4.5L15.5 15.5M15.5 4.5L4.5 15.5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d="M3 5.5H17M3 10H17M3 14.5H17"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Bottom Edge: 2px Molten-Gold Reading Progress Bar */}
        <div
          aria-hidden="true"
          className="h-[2px] w-full bg-[#E8A872]/10 overflow-hidden"
        >
          <div
            ref={progressBarRef}
            className="h-full w-full origin-left"
            style={{
              transform: "scaleX(0)",
              background:
                "linear-gradient(90deg, #99142E 0%, #E8A872 50%, #FAD4AE 100%)",
              willChange: "transform",
            }}
          />
        </div>
      </header>

      {/* Accessible Mobile Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-40 lg:hidden no-print">
          <div
            aria-hidden="true"
            onClick={() => setDrawerOpen(false)}
            className="absolute inset-0 bg-[#070406]/85"
          />
          <nav
            id="mobile-archive-drawer"
            aria-label="Mobile Archive Index"
            className="relative z-10 mt-16 mx-4 p-5 bg-[#120408] border border-[#E8A872]/45 shadow-2xl max-h-[calc(100vh-5.5rem)] overflow-y-auto"
          >
            <p className="font-mono-meta text-[10px] uppercase tracking-[0.22em] text-[#E8A872] pb-3 border-b border-[#E8A872]/20">
              Archive Index · I – VIII
            </p>
            <ul className="mt-2 divide-y divide-[#E8A872]/12">
              {SECTIONS.map((sec) => {
                const isActive = activeSection === sec.id;
                return (
                  <li key={sec.id}>
                    <a
                      href={`#${sec.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleLinkClick(sec.id);
                      }}
                      className={`min-h-[48px] py-2.5 px-2 flex items-center justify-between gap-3 transition-colors ${
                        isActive
                          ? "bg-[#6E0D20]/30 text-[#FAD4AE]"
                          : "text-[#F7EFE6] hover:bg-[#1E060E]"
                      }`}
                    >
                      <div className="flex items-baseline gap-3">
                        <span className="font-cinzel text-sm font-semibold text-[#E8A872] w-8">
                          {sec.roman}.
                        </span>
                        <div>
                          <span className="block font-cinzel text-sm uppercase tracking-[0.12em]">
                            {sec.title}
                          </span>
                          <span className="block font-cormorant italic text-base text-[#E8A872]/90 leading-tight">
                            {sec.subtitle}
                          </span>
                        </div>
                      </div>
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="w-2 h-2 rotate-45 bg-[#FAD4AE] shrink-0"
                        />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      )}

      {/* Persistent Right-Edge Progress Rail (xl: desktop only) */}
      <aside
        aria-label="Section Progress Rail"
        className="hidden xl:flex fixed right-4 top-1/2 -translate-y-1/2 z-40 flex-col items-center gap-2 no-print"
      >
        <div aria-hidden="true" className="w-px h-7 bg-[#E8A872]/25" />
        {SECTIONS.map((sec) => {
          const isActive = activeSection === sec.id;
          return (
            <a
              key={sec.id}
              href={`#${sec.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(sec.id);
              }}
              aria-label={`Jump to Section ${sec.roman}: ${sec.title}`}
              aria-current={isActive ? "location" : undefined}
              className="group relative flex items-center justify-end gap-2 py-1 px-1.5"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-full mr-2 whitespace-nowrap border border-[#E8A872]/35 bg-[#100408] px-2.5 py-1 font-mono-meta text-[9.5px] uppercase tracking-[0.16em] text-[#F4CCA1] opacity-0 translate-x-1 transition-[opacity,transform] duration-200 group-hover:opacity-100 group-hover:translate-x-0"
              >
                {sec.navLabel}
              </span>
              <span
                className={`font-cinzel text-[10px] tracking-[0.12em] transition-colors ${
                  isActive
                    ? "text-[#FAD4AE] font-semibold"
                    : "text-[#C2ACA1]/60 group-hover:text-[#F4CCA1]"
                }`}
              >
                {sec.roman}
              </span>
              <span
                aria-hidden="true"
                className={`inline-block transition-[transform,background-color,border-color] duration-200 ${
                  isActive
                    ? "w-2 h-2 rotate-45 bg-[#FAD4AE] shadow-[0_0_8px_rgba(250,212,174,0.85)]"
                    : "w-1.5 h-1.5 rotate-45 border border-[#E8A872]/45 group-hover:border-[#FAD4AE]"
                }`}
              />
            </a>
          );
        })}
        <div aria-hidden="true" className="w-px h-7 bg-[#E8A872]/25" />
      </aside>
    </>
  );
}
