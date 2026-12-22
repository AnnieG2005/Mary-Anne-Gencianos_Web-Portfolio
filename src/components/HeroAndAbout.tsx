import { useEffect, useRef, useState } from "react";
import { CONTENT, SECTIONS } from "../data/content";
import {
  FiligreeCorners,
  IlluminatedQuote,
  MbgSeal,
  PortraitArchHolder,
  RevealBlock,
  SectionHeader,
} from "./Ornaments";
import { ValueIcon } from "./TechIcons";

interface HeroAndAboutProps {
  reducedEffects: boolean;
  archiveEntered: boolean;
  onNavigate: (sectionId: string) => void;
}

export function HeroAndAbout({
  reducedEffects,
  archiveEntered,
  onNavigate,
}: HeroAndAboutProps) {
  const heroRef = useRef<HTMLElement | null>(null);
  const tickerRef = useRef<HTMLDivElement | null>(null);
  const [heroInView, setHeroInView] = useState(true);
  const [tickerInView, setTickerInView] = useState(true);

  // Pause Hero gold shimmer & astrolabe rings automatically when scrolled off-screen
  useEffect(() => {
    const el = heroRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        setHeroInView(Boolean(entries[0]?.isIntersecting));
      },
      { threshold: 0.01 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Pause pure-CSS GPU marquee ticker automatically when scrolled off-screen
  useEffect(() => {
    const el = tickerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        setTickerInView(Boolean(entries[0]?.isIntersecting));
      },
      { threshold: 0.01 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const aboutMeta = SECTIONS[1];
  let letterCounter = 0;

  return (
    <>
      {/* ========================================================
          SECTION I — INTRODUCTION (FRONTISPIECE)
          ======================================================== */}
      <section
        ref={heroRef}
        id="introduction"
        aria-labelledby="introduction-heading"
        className={`archival-section relative z-10 pt-24 sm:pt-28 pb-12 px-4 sm:px-6 lg:px-8 ${
          !heroInView ? "anim-paused" : ""
        }`}
      >
        <div className="max-w-[1260px] mx-auto">
          <div
            className="imperial-frame"
            style={{
              background:
                "radial-gradient(ellipse at 68% 24%, rgba(88, 11, 27, 0.36) 0%, rgba(16, 4, 8, 0.94) 58%, rgba(7, 4, 6, 0.98) 100%)",
            }}
          >
            <div className="imperial-frame-inner px-6 sm:px-10 lg:px-14 py-9 sm:py-12 lg:py-16">
              <FiligreeCorners />

              {/* Top Strip */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-6 mb-9 sm:mb-11 border-b border-[#E8A872]/22 font-mono-meta text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#C2ACA1]">
                <span className="text-[#E8A872]">{CONTENT.heroStripLeft}</span>
                <span>{CONTENT.heroStripRight}</span>
              </div>

              {/* Asymmetric Frontispiece Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
                {/* Left Column (7 cols) */}
                <div className="lg:col-span-7 text-left">
                  <h1
                    id="introduction-heading"
                    className="leading-[1.03] tracking-[0.04em]"
                  >
                    <span className="sr-only">Mary Anne Gencianos</span>
                    <span
                      aria-hidden="true"
                      className="block font-decorative font-bold text-[2.55rem] sm:text-[3.75rem] xl:text-[4.55rem] leading-[1.06]"
                    >
                      {CONTENT.profile.firstNameLines.map((word) => (
                        <span
                          key={word}
                          className="inline-block whitespace-nowrap mr-3 sm:mr-5 last:mr-0"
                        >
                          {word.split("").map((char) => {
                            const idx = letterCounter++;
                            return (
                              <span
                                key={`${word}-${idx}`}
                                className={`${
                                  archiveEntered ? "hero-letter" : "hero-awaiting"
                                } gold-shimmer`}
                                style={{
                                  animationDelay: reducedEffects
                                    ? "0ms, 0ms"
                                    : `${60 + idx * 45}ms, ${950 + idx * 32}ms`,
                                }}
                              >
                                {char}
                              </span>
                            );
                          })}
                        </span>
                      ))}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`${
                        archiveEntered && !reducedEffects ? "gate-reveal" : ""
                      } block font-cormorant italic font-medium text-[2.45rem] sm:text-[3.45rem] xl:text-[4rem] text-[#F5EDE4] mt-1 tracking-[0.015em]`}
                      style={{
                        animationDelay: reducedEffects ? "0ms" : "240ms",
                        opacity: archiveEntered || reducedEffects ? undefined : 0,
                      }}
                    >
                      {CONTENT.profile.lastName}
                    </span>
                  </h1>

                  {/* Filigree Diamond + Hairline Divider */}
                  <div
                    aria-hidden="true"
                    className={`${
                      archiveEntered && !reducedEffects ? "gate-reveal" : ""
                    } flex items-center gap-3 my-6 sm:my-7 max-w-md`}
                    style={{
                      animationDelay: reducedEffects ? "0ms" : "340ms",
                      opacity: archiveEntered || reducedEffects ? undefined : 0,
                    }}
                  >
                    <span className="h-px flex-1 bg-gradient-to-r from-[#E8A872]/75 to-[#E8A872]/15" />
                    <span className="w-2 h-2 rotate-45 bg-[#FAD4AE]" />
                    <span className="h-px w-12 bg-[#E8A872]/35" />
                  </div>

                  {/* Role */}
                  <p
                    className={`${
                      archiveEntered && !reducedEffects ? "gate-reveal" : ""
                    } font-cormorant italic text-[1.35rem] sm:text-[1.6rem] text-[#F4CCA1] leading-snug`}
                    style={{
                      animationDelay: reducedEffects ? "0ms" : "410ms",
                      opacity: archiveEntered || reducedEffects ? undefined : 0,
                    }}
                  >
                    {CONTENT.profile.role}
                  </p>

                  {/* Cover Line (Mono, subtle gold left hairline) */}
                  <p
                    className={`${
                      archiveEntered && !reducedEffects ? "gate-reveal" : ""
                    } mt-4 pl-3.5 border-l border-[#E8A872]/60 font-mono-meta text-[11px] uppercase tracking-[0.19em] text-[#E8A872]`}
                    style={{
                      animationDelay: reducedEffects ? "0ms" : "480ms",
                      opacity: archiveEntered || reducedEffects ? undefined : 0,
                    }}
                  >
                    {CONTENT.profile.coverLine}
                  </p>

                  {/* Tagline */}
                  <p
                    className={`${
                      archiveEntered && !reducedEffects ? "gate-reveal" : ""
                    } mt-5 max-w-[50ch] font-sans-body text-[15.5px] font-normal leading-[1.78] tracking-[0.005em] text-[#DDD0C6] sm:text-[16.5px]`}
                    style={{
                      animationDelay: reducedEffects ? "0ms" : "550ms",
                      opacity: archiveEntered || reducedEffects ? undefined : 0,
                    }}
                  >
                    {CONTENT.profile.tagline}
                  </p>

                  {/* Dual CTAs */}
                  <div
                    className={`${
                      archiveEntered && !reducedEffects ? "gate-reveal" : ""
                    } mt-9 flex flex-wrap items-center gap-4`}
                    style={{
                      animationDelay: reducedEffects ? "0ms" : "630ms",
                      opacity: archiveEntered || reducedEffects ? undefined : 0,
                    }}
                  >
                    <a
                      href="#companies"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate("companies");
                      }}
                      className="cta-silk min-h-[48px] px-7 py-3 inline-flex items-center justify-center font-cinzel text-xs sm:text-[12.5px] font-semibold uppercase tracking-[0.22em] whitespace-nowrap"
                    >
                      VIEW THE FOLIOS ✦
                    </a>
                    <a
                      href="#gallery"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate("gallery");
                      }}
                      className="min-h-[48px] px-7 py-3 inline-flex items-center justify-center border border-[#E8A872]/50 text-[#F4CCA1] hover:border-[#FAD4AE] hover:bg-[#E8A872]/[0.08] transition-colors font-cinzel text-xs sm:text-[12.5px] font-medium uppercase tracking-[0.22em] whitespace-nowrap"
                    >
                      VIEW GALLERY
                    </a>
                  </div>
                </div>

                {/* Right Column (5 cols): Portrait Arch over Dramatic Multi-Tier Celestial Astrolabe */}
                <div className="lg:col-span-5 relative flex items-center justify-center py-4">
                  {/* Blur-Free Breathing Imperial Crimson-Gold Aura (GPU scale + opacity only) */}
                  <div
                    aria-hidden="true"
                    className="portrait-halo-breath pointer-events-none absolute w-[94%] max-w-[400px] aspect-square rounded-full"
                    style={{
                      background:
                        "radial-gradient(circle at 50% 48%, rgba(232, 168, 114, 0.22) 0%, rgba(153, 20, 46, 0.26) 40%, rgba(92, 11, 27, 0.08) 64%, transparent 76%)",
                    }}
                  />

                  {/* Dramatic 3-Tier Counter-Rotating SVG Celestial Astrolabe (3 stacked GPU-promoted SVGs) */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 460 460"
                    className="astrolabe-hero-outer pointer-events-none absolute w-[112%] max-w-[450px] aspect-square opacity-58"
                  >
                    <circle
                      cx="230"
                      cy="230"
                      r="216"
                      fill="none"
                      stroke="#E8A872"
                      strokeOpacity="0.72"
                      strokeWidth="0.95"
                      strokeDasharray="7 6"
                    />
                    <circle
                      cx="230"
                      cy="230"
                      r="200"
                      fill="none"
                      stroke="#E8A872"
                      strokeOpacity="0.46"
                      strokeWidth="0.7"
                    />
                    {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map(
                      (deg) => (
                        <line
                          key={deg}
                          x1="230"
                          y1="14"
                          x2="230"
                          y2={deg % 90 === 0 ? "36" : "27"}
                          stroke="#FAD4AE"
                          strokeOpacity={deg % 90 === 0 ? "0.9" : "0.52"}
                          strokeWidth={deg % 90 === 0 ? "1.2" : "0.8"}
                          transform={`rotate(${deg} 230 230)`}
                        />
                      )
                    )}
                    {[0, 90, 180, 270].map((deg) => (
                      <polygon
                        key={`star-${deg}`}
                        points="230,6 234.5,14 230,22 225.5,14"
                        fill="#FAD4AE"
                        fillOpacity="0.88"
                        transform={`rotate(${deg} 230 230)`}
                      />
                    ))}
                  </svg>

                  <svg
                    aria-hidden="true"
                    viewBox="0 0 460 460"
                    className="astrolabe-hero-mid pointer-events-none absolute w-[112%] max-w-[450px] aspect-square opacity-58"
                  >
                    <circle
                      cx="230"
                      cy="230"
                      r="176"
                      fill="none"
                      stroke="#FAD4AE"
                      strokeOpacity="0.58"
                      strokeWidth="0.9"
                      strokeDasharray="2 6"
                    />
                    <circle
                      cx="230"
                      cy="230"
                      r="162"
                      fill="none"
                      stroke="#E8A872"
                      strokeOpacity="0.3"
                      strokeWidth="0.7"
                    />
                    {[0, 90, 180, 270].map((deg) => (
                      <polygon
                        key={`spire-${deg}`}
                        points="230,44 234.5,58 225.5,58"
                        fill="#FAD4AE"
                        fillOpacity="0.85"
                        transform={`rotate(${deg} 230 230)`}
                      />
                    ))}
                    <circle cx="230" cy="54" r="3.6" fill="#FFF0D6" />
                    <circle
                      cx="230"
                      cy="54"
                      r="7.5"
                      fill="none"
                      stroke="#E8A872"
                      strokeOpacity="0.65"
                      strokeWidth="0.8"
                    />
                    <circle cx="230" cy="406" r="3.2" fill="#FAD4AE" />
                    <circle
                      cx="230"
                      cy="406"
                      r="6.5"
                      fill="none"
                      stroke="#E8A872"
                      strokeOpacity="0.55"
                      strokeWidth="0.8"
                    />
                  </svg>

                  <svg
                    aria-hidden="true"
                    viewBox="0 0 460 460"
                    className="astrolabe-hero-inner pointer-events-none absolute w-[112%] max-w-[450px] aspect-square opacity-58"
                  >
                    <circle
                      cx="230"
                      cy="230"
                      r="142"
                      fill="none"
                      stroke="#E8A872"
                      strokeOpacity="0.42"
                      strokeWidth="0.75"
                      strokeDasharray="10 8"
                    />
                    {Array.from({ length: 16 }).map((_, i) => (
                      <line
                        key={`ray-${i}`}
                        x1="230"
                        y1="86"
                        x2="230"
                        y2={i % 2 === 0 ? "98" : "93"}
                        stroke="#FAD4AE"
                        strokeOpacity={i % 2 === 0 ? "0.6" : "0.32"}
                        strokeWidth="0.85"
                        transform={`rotate(${(i * 360) / 16} 230 230)`}
                      />
                    ))}
                    <circle cx="372" cy="230" r="2.8" fill="#FFF3DF" />
                    <circle cx="88" cy="230" r="2.2" fill="#E8A872" />
                  </svg>

                  <PortraitArchHolder
                    src={CONTENT.profile.portraitUrl}
                    alt="Portrait of Mary Anne Gencianos"
                    reducedEffects={reducedEffects}
                    entered={archiveEntered}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pure-GPU Marquee Ticker Below Hero (pauses off-screen, zero JS loop) */}
      <div
        ref={tickerRef}
        aria-hidden="true"
        className={`ticker-strip relative z-10 w-full overflow-hidden border-y border-[#E8A872]/20 bg-[#100408]/92 py-3.5 my-2 no-print ${
          !tickerInView ? "anim-paused" : ""
        }`}
      >
        <div className="imperial-ticker-track items-center whitespace-nowrap">
          {[0, 1, 2, 3].map((copyIdx) => (
            <div
              key={copyIdx}
              className="flex items-center shrink-0 font-mono-meta text-[11px] uppercase tracking-[0.24em] text-[#E8A872]/85"
            >
              {CONTENT.tickerItems.map((item) => (
                <span key={`${copyIdx}-${item}`} className="inline-flex items-center">
                  <span className="px-5">{item}</span>
                  <span className="text-[#FAD4AE]/70">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ========================================================
          SECTION II — ABOUT ME (THE PREFACE)
          ======================================================== */}
      <section
        id="about"
        aria-labelledby="about-heading"
        className="archival-section relative z-10 py-24 sm:py-28 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-[1200px] mx-auto">
          <SectionHeader
            id={aboutMeta.id}
            roman={aboutMeta.roman}
            title={aboutMeta.title}
            subtitle={aboutMeta.subtitle}
            reducedEffects={reducedEffects}
          />

          {/* Quick-Facts Strip (Clean unboxed mono metadata) */}
          <RevealBlock reducedEffects={reducedEffects} className="mb-12">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 py-3.5 border-y border-[#E8A872]/18 font-mono-meta text-[11px] uppercase tracking-[0.2em] text-[#E8A872]">
              {CONTENT.profile.quickFacts.map((fact, idx) => (
                <span key={fact} className="inline-flex items-center gap-4">
                  <span>{fact}</span>
                  {idx < CONTENT.profile.quickFacts.length - 1 && (
                    <span aria-hidden="true" className="text-[#E8A872]/40">
                      ·
                    </span>
                  )}
                </span>
              ))}
            </div>
          </RevealBlock>

          {/* Asymmetric 4/8 Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-9 lg:gap-12 items-start">
            {/* Left (4 cols): Quiet Card with Seal, Identity & 3 Focus bullets */}
            <RevealBlock
              reducedEffects={reducedEffects}
              delayMs={50}
              className="lg:col-span-4"
            >
              <div className="quiet-card p-6 sm:p-7">
                <div className="flex items-center gap-4 pb-5 border-b border-[#E8A872]/18">
                  <MbgSeal size={52} className="shrink-0" />
                  <div>
                    <h3 className="font-cinzel text-base font-semibold tracking-[0.07em] text-[#F4CCA1]">
                      {CONTENT.profile.fullName}
                    </h3>
                    <p className="font-cormorant italic text-[1.2rem] text-[#E8A872] leading-snug">
                      {CONTENT.profile.identityTitle}
                    </p>
                  </div>
                </div>

                <div className="mt-5">
                  <p className="font-mono-meta text-[10px] uppercase tracking-[0.24em] text-[#E8A872] mb-3.5">
                    Focus
                  </p>
                  <ul className="space-y-3 text-[15px] text-[#DDD0C6]">
                    {CONTENT.profile.focusAreas.map((area) => (
                      <li key={area} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 w-1.5 h-1.5 rotate-45 bg-[#E8A872] shrink-0"
                        />
                        <span>{area}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </RevealBlock>

            {/* Right (8 cols): Drop-Cap Bio & 3 Roman-Numeral Education Rows */}
            <RevealBlock
              reducedEffects={reducedEffects}
              delayMs={110}
              className="lg:col-span-8 space-y-10"
            >
              <p className="editorial-drop-cap text-[#DDD0C6] text-[16px] sm:text-[17px] leading-[1.82] max-w-[64ch]">
                {CONTENT.profile.bio}
              </p>

              <div className="pt-1">
                <h3 className="font-mono-meta text-[11px] uppercase tracking-[0.24em] text-[#E8A872] mb-4">
                  Education
                </h3>
                <ol className="divide-y divide-[#E8A872]/16 border-t border-b border-[#E8A872]/16">
                  {CONTENT.profile.education.map((edu) => (
                    <li
                      key={edu.roman}
                      className="py-4.5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 transition-colors hover:bg-[#19050B]/40 -mx-2 px-2"
                    >
                      <div className="flex items-baseline gap-4">
                        <span className="font-cinzel text-sm font-semibold text-[#E8A872] w-7 shrink-0">
                          {edu.roman}
                        </span>
                        <div>
                          <p className="font-cinzel text-sm sm:text-[15.5px] font-medium text-[#F4CCA1] tracking-[0.04em]">
                            {edu.level}
                          </p>
                          <p className="text-sm text-[#C2ACA1] mt-0.5">
                            {edu.institution}
                          </p>
                        </div>
                      </div>
                      <span className="font-mono-meta text-[11px] uppercase tracking-[0.14em] text-[#E8A872]/90 sm:text-right pl-11 sm:pl-0 tabular-nums">
                        {edu.period}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            </RevealBlock>
          </div>

          {/* Centerpiece Epigraph (Tier 2 .imperial-centerpiece, word-by-word scroll illumination) */}
          <IlluminatedQuote
            quote={CONTENT.profile.epigraph.quote}
            attribution={CONTENT.profile.epigraph.attribution}
            reducedEffects={reducedEffects}
          />

          {/* Values Strip (Open 3-column layout with top gold hairline only) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-9 pt-2">
            {CONTENT.profile.values.map((val, idx) => (
              <RevealBlock
                key={val.id}
                reducedEffects={reducedEffects}
                delayMs={idx * 70}
                className="border-t border-[#E8A872]/30 pt-5"
              >
                <div className="flex items-center gap-3 mb-2.5">
                  <ValueIcon id={val.id} />
                  <h3 className="font-cinzel text-base font-semibold uppercase tracking-[0.12em] text-[#F4CCA1]">
                    {val.title}
                  </h3>
                </div>
                <p className="text-[15px] text-[#C2ACA1] leading-relaxed">
                  {val.description}
                </p>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
