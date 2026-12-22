import { useEffect, useRef, useState } from "react";
import { CONTENT, SECTIONS, type CertificateItem } from "../data/content";
import { ArchivalImage, RevealBlock, SectionHeader } from "./Ornaments";
import { TechLogo } from "./TechIcons";

interface CredentialsAndItineraryProps {
  reducedEffects: boolean;
  activeCompanyId: string;
  onSelectCertificate: (cert: CertificateItem) => void;
  onSelectCompanyFromItinerary: (companyId: string) => void;
}

export function CredentialsAndItinerary({
  reducedEffects,
  activeCompanyId,
  onSelectCertificate,
  onSelectCompanyFromItinerary,
}: CredentialsAndItineraryProps) {
  const techSectionRef = useRef<HTMLDivElement | null>(null);
  const [techInView, setTechInView] = useState(true);

  const itineraryRef = useRef<HTMLDivElement | null>(null);
  const spineBarRef = useRef<HTMLDivElement | null>(null);
  const routePathRef = useRef<SVGPathElement | null>(null);

  // Pause floating Tech Stack medallions automatically when scrolled off-screen
  useEffect(() => {
    const el = techSectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        setTechInView(Boolean(entries[0]?.isIntersecting));
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Scroll-drawn molten-gold timeline spine & SVG Davao route path (direct-DOM RAF)
  useEffect(() => {
    const container = itineraryRef.current;
    if (!container) return;

    const pathEl = routePathRef.current;
    const pathLen = pathEl ? pathEl.getTotalLength() : 420;
    if (pathEl) {
      pathEl.style.strokeDasharray = `${pathLen}`;
    }

    if (reducedEffects) {
      if (spineBarRef.current) spineBarRef.current.style.transform = "scaleY(1)";
      if (pathEl) pathEl.style.strokeDashoffset = "0";
      return;
    }

    let rafId = 0;
    let inView = false;
    let lastProgress = -1;

    const updateDraw = () => {
      rafId = 0;
      const rect = container.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const start = vh * 0.84;
      const end = vh * 0.22;
      const raw = (start - rect.top) / Math.max(1, rect.height * 0.65 + (start - end));
      const progress = Math.min(1, Math.max(0.08, raw));

      if (Math.abs(progress - lastProgress) < 0.004) return;
      lastProgress = progress;

      if (spineBarRef.current) {
        spineBarRef.current.style.transform = `scaleY(${progress.toFixed(4)})`;
      }
      if (pathEl) {
        pathEl.style.strokeDashoffset = `${(pathLen * (1 - progress)).toFixed(2)}`;
      }
    };

    const onScroll = () => {
      if (!inView) return;
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateDraw);
      }
    };

    const observer =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            (entries) => {
              inView = Boolean(entries[0]?.isIntersecting);
              if (inView) onScroll();
            },
            { rootMargin: "160px 0px" }
          )
        : null;

    if (observer) {
      observer.observe(container);
    } else {
      inView = true;
    }

    updateDraw();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      observer?.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [reducedEffects]);

  const credMeta = SECTIONS[2];
  const expMeta = SECTIONS[3];

  return (
    <>
      {/* ========================================================
          SECTION III — CREDENTIALS & TOOLKIT
          ======================================================== */}
      <section
        id="credentials"
        aria-labelledby="credentials-heading"
        className="archival-section relative z-10 py-24 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#100408]/72 border-y border-[#E8A872]/12"
      >
        <div className="max-w-[1200px] mx-auto">
          <SectionHeader
            id={credMeta.id}
            roman={credMeta.roman}
            title={credMeta.title}
            subtitle={credMeta.subtitle}
            reducedEffects={reducedEffects}
          />

          {/* Part I · Tech Stack (Compact Floating Logo + Name Showcase, exact 15 technologies) */}
          <div ref={techSectionRef} className={!techInView ? "anim-paused" : ""}>
            <div className="flex items-baseline justify-between gap-4 mb-8">
              <h3 className="font-cinzel text-sm sm:text-base uppercase tracking-[0.18em] text-[#F5CCA0]">
                Part I · Tech Stack
              </h3>
              <span className="font-mono-meta text-[10px] uppercase tracking-[0.2em] text-[#BFA59B] tabular-nums">
                {CONTENT.techStack.length} Core Technologies
              </span>
            </div>

            <ul
              data-testid="tech-stack-list"
              className="flex flex-wrap justify-center gap-x-6 sm:gap-x-7 lg:gap-x-8 gap-y-8 lg:gap-y-10"
            >
              {CONTENT.techStack.map((tech, idx) => (
                <li
                  key={tech.id}
                  className="flex flex-col items-center text-center w-[92px] sm:w-[98px] lg:w-[100px] group"
                >
                  <div
                    className={`${
                      idx % 2 === 0 ? "tech-float" : "tech-float-alt"
                    } p-[4px] rounded-full border border-[#E8A872]/50 bg-[#110408] group-hover:border-[#FAD4AE] group-hover:bg-[#230610] transition-colors duration-250`}
                    style={{
                      animationDelay: `${(idx % 6) * 0.34}s`,
                    }}
                  >
                    <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full border border-[#E8A872]/28 bg-[#19050B]/95 flex items-center justify-center transition-transform duration-250 ease-out group-hover:scale-110">
                      <TechLogo id={tech.id} />
                    </div>
                  </div>
                  <span className="mt-3 font-sans-body text-[13px] sm:text-[13.5px] font-medium text-[#DDD0C6] group-hover:text-[#FAD4AE] transition-colors leading-snug">
                    {tech.name}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Part II · Certificates (Directly beneath Tech Stack) */}
          <div className="mt-16 pt-12 border-t border-[#E8A872]/18">
            <div className="flex items-baseline justify-between gap-4 mb-8">
              <h3 className="font-cinzel text-sm sm:text-base uppercase tracking-[0.18em] text-[#F5CCA0]">
                Part II · Certificates
              </h3>
              <span className="font-mono-meta text-[10px] uppercase tracking-[0.2em] text-[#BFA59B]">
                Select to Inspect &amp; Zoom
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
              {CONTENT.certificates.map((cert, idx) => (
                <RevealBlock
                  key={cert.id}
                  reducedEffects={reducedEffects}
                  delayMs={idx * 80}
                >
                  <button
                    type="button"
                    data-cursor="inspect"
                    onClick={() => onSelectCertificate(cert)}
                    aria-label={`Inspect certificate: ${cert.title} from ${cert.issuer}`}
                    className="quiet-card gold-sweep-card w-full text-left p-5 sm:p-6 block cursor-pointer focus-visible:outline-[#FAD4AE]"
                  >
                    <ArchivalImage
                      src={cert.previewUrl}
                      alt={`${cert.title} certificate issued by ${cert.issuer}`}
                      plateLabel={`CERTIFICATE · ${idx === 0 ? "I" : "II"}`}
                      title={cert.title}
                      aspectClass="aspect-[16/10]"
                    />

                    <div className="mt-5">
                      <div className="flex items-baseline justify-between gap-3">
                        <h4 className="font-cinzel text-base sm:text-lg font-semibold text-[#F5CCA0] tracking-[0.06em]">
                          {cert.title}
                        </h4>
                        <span className="font-mono-meta text-[10px] uppercase tracking-[0.16em] text-[#E8A872] whitespace-nowrap shrink-0">
                          {cert.date}
                        </span>
                      </div>

                      <p className="font-cormorant italic text-lg text-[#E8A872]/95 mt-0.5">
                        {cert.issuer}
                      </p>

                      {cert.credentialId && (
                        <p className="mt-2 font-mono-meta text-[10px] text-[#BFA59B] break-all">
                          ID: {cert.credentialId}
                        </p>
                      )}

                      <div className="mt-3 pt-3 border-t border-[#E8A872]/16 flex items-center justify-between gap-3">
                        <p className="text-xs sm:text-[13px] text-[#BFA59B]">
                          {cert.note}
                        </p>
                        <span className="font-mono-meta text-[10px] uppercase tracking-[0.18em] text-[#FAD4AE] whitespace-nowrap shrink-0">
                          Inspect ↗
                        </span>
                      </div>
                    </div>
                  </button>
                </RevealBlock>
              ))}
            </div>

            {/* Honors: Hidden automatically when CONTENT.honors is empty */}
            {CONTENT.honors.length > 0 && (
              <div className="mt-12 pt-8 border-t border-[#E8A872]/18">
                <h3 className="font-cinzel text-sm uppercase tracking-[0.18em] text-[#F5CCA0] mb-4">
                  Honors &amp; Distinctions
                </h3>
                <ul className="space-y-2 text-sm text-[#F7EFE6]/90">
                  {CONTENT.honors.map((honor) => (
                    <li key={honor.title}>
                      <strong className="text-[#FAD4AE]">{honor.title}</strong> — {honor.detail}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION IV — THE EXPEDITION (THE ITINERARY)
          ======================================================== */}
      <section
        id="expedition"
        aria-labelledby="expedition-heading"
        className="archival-section relative z-10 py-24 sm:py-28 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-[1200px] mx-auto">
          <SectionHeader
            id={expMeta.id}
            roman={expMeta.roman}
            title={expMeta.title}
            subtitle={expMeta.subtitle}
            reducedEffects={reducedEffects}
          />

          {/* Overview Card (.quiet-card) */}
          <RevealBlock reducedEffects={reducedEffects} className="mb-12">
            <div className="quiet-card p-6 sm:p-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
                <div className="lg:col-span-5">
                  <p className="font-mono-meta text-[11px] uppercase tracking-[0.22em] text-[#FAD4AE]">
                    {CONTENT.expedition.heading}
                  </p>
                  <dl className="mt-4 space-y-2.5 text-[15px]">
                    <div>
                      <dt className="inline font-mono-meta text-[10px] uppercase tracking-[0.18em] text-[#E8A872] mr-2">
                        Organized by:
                      </dt>
                      <dd className="inline text-[#F7EFE6]">
                        {CONTENT.expedition.organizer}
                      </dd>
                    </div>
                    <div>
                      <dt className="inline font-mono-meta text-[10px] uppercase tracking-[0.18em] text-[#E8A872] mr-2">
                        Guide:
                      </dt>
                      <dd className="inline text-[#F7EFE6]">
                        {CONTENT.expedition.guide}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="lg:col-span-7 lg:border-l lg:border-[#E8A872]/20 lg:pl-8">
                  <p className="font-mono-meta text-[10px] uppercase tracking-[0.22em] text-[#E8A872] mb-3">
                    Tour Objectives
                  </p>
                  <ul className="space-y-2 text-[15px] text-[#F7EFE6]/92">
                    {CONTENT.expedition.objectives.map((obj) => (
                      <li key={obj} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 w-1.5 h-1.5 rotate-45 bg-[#E8A872] shrink-0"
                        />
                        <span>{obj}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </RevealBlock>

          {/* Two-Column Itinerary Timeline + Inline SVG DavaoRouteMap */}
          <div
            ref={itineraryRef}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-start"
          >
            {/* Left Column (6 cols): Minimal Timeline along Scroll-Drawn Molten-Gold Spine */}
            <div className="lg:col-span-6 relative pl-6 sm:pl-8">
              {/* Background Track */}
              <div
                aria-hidden="true"
                className="absolute left-[11px] sm:left-[15px] top-2 bottom-2 w-px bg-[#E8A872]/20"
              />
              {/* Scroll-Drawn Molten-Gold Spine */}
              <div
                ref={spineBarRef}
                aria-hidden="true"
                className="absolute left-[11px] sm:left-[15px] top-2 bottom-2 w-[1.5px] origin-top"
                style={{
                  transform: "scaleY(0.15)",
                  background:
                    "linear-gradient(180deg, #FAD4AE 0%, #E8A872 55%, #99142E 100%)",
                  willChange: "transform",
                }}
              />

              <ol className="space-y-5">
                {CONTENT.expedition.itinerary.map((stop) => {
                  const isCompany = Boolean(stop.companyId);
                  const isSelected = stop.companyId === activeCompanyId;
                  return (
                    <li key={stop.id} className="relative pl-5 sm:pl-6">
                      {/* Timeline Node */}
                      <span
                        aria-hidden="true"
                        className={`absolute -left-[18px] sm:-left-[22px] top-2.5 inline-block w-2.5 h-2.5 rotate-45 transition-colors ${
                          isCompany
                            ? isSelected
                              ? "bg-[#FAD4AE] shadow-[0_0_10px_rgba(250,212,174,0.85)]"
                              : "bg-[#6E0D20] border border-[#E8A872]"
                            : "bg-[#140409] border border-[#E8A872]/50"
                        }`}
                      />

                      {isCompany && stop.companyId ? (
                        <button
                          type="button"
                          onClick={() =>
                            onSelectCompanyFromItinerary(stop.companyId!)
                          }
                          className={`group w-full min-h-[44px] py-2 px-3 -mx-3 text-left flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4 transition-colors cursor-pointer border-b border-[#E8A872]/15 ${
                            isSelected
                              ? "bg-[#6E0D20]/28 text-[#FAD4AE]"
                              : "hover:bg-[#1A050C]/80 text-[#F7EFE6]"
                          }`}
                        >
                          <div className="flex items-baseline gap-3.5">
                            <span className="font-mono-meta text-[11px] uppercase tracking-[0.14em] text-[#E8A872] w-[72px] shrink-0 tabular-nums">
                              {stop.time}
                            </span>
                            <span className="font-cinzel text-sm sm:text-[15px] font-medium tracking-[0.04em] text-[#F5CCA0] group-hover:text-[#FAD4AE]">
                              {stop.title}
                            </span>
                          </div>
                          <span className="font-mono-meta text-[10px] uppercase tracking-[0.16em] text-[#FAD4AE] pl-[86px] sm:pl-0 shrink-0">
                            Folio ↗
                          </span>
                        </button>
                      ) : (
                        <div className="py-2 flex items-baseline gap-3.5 border-b border-[#E8A872]/10">
                          <span className="font-mono-meta text-[11px] uppercase tracking-[0.14em] text-[#BFA59B] w-[72px] shrink-0 tabular-nums">
                            {stop.time}
                          </span>
                          <span className="text-[15px] text-[#BFA59B]">
                            {stop.title}
                          </span>
                        </div>
                      )}
                    </li>
                  );
                })}
              </ol>
            </div>

            {/* Right Column (6 cols): Inline SVG DavaoRouteMap (.quiet-card) */}
            <div className="lg:col-span-6">
              <div className="quiet-card p-5 sm:p-6">
                <div className="flex items-center justify-between gap-3 pb-4 mb-4 border-b border-[#E8A872]/20">
                  <div>
                    <h3 className="font-cinzel text-sm uppercase tracking-[0.16em] text-[#F5CCA0]">
                      Davao Corridor Route
                    </h3>
                    <p className="font-mono-meta text-[10px] uppercase tracking-[0.2em] text-[#E8A872] mt-0.5">
                      SCHEMATIC · CLICK A PIN
                    </p>
                  </div>
                  <span className="font-mono-meta text-[10px] uppercase tracking-[0.16em] text-[#BFA59B]">
                    7.07° N · 125.61° E
                  </span>
                </div>

                <div className="relative w-full">
                  <svg
                    viewBox="0 0 420 370"
                    role="img"
                    aria-label="Schematic route map of Davao City showing four educational tour institutional stops"
                    className="w-full h-auto block"
                  >
                    {/* Subtle Latitude / Longitude Grid */}
                    <g stroke="#E8A872" strokeOpacity="0.1" strokeWidth="0.7">
                      {[70, 140, 210, 280, 350].map((x) => (
                        <line key={`v-${x}`} x1={x} y1="16" x2={x} y2="354" />
                      ))}
                      {[65, 135, 205, 275, 345].map((y) => (
                        <line key={`h-${y}`} x1="16" y1={y} x2="404" y2={y} />
                      ))}
                    </g>

                    {/* Davao Gulf Silhouette (East/Southeast coastline) */}
                    <path
                      d="M 332 22 C 316 66, 304 114, 294 156 C 284 198, 258 242, 224 282 C 194 316, 174 340, 152 356 L 404 356 L 404 22 Z"
                      fill="rgba(110, 13, 32, 0.24)"
                      stroke="#E8A872"
                      strokeOpacity="0.32"
                      strokeWidth="1"
                    />
                    <text
                      x="340"
                      y="255"
                      textAnchor="middle"
                      fill="#E8A872"
                      fillOpacity="0.52"
                      fontFamily="Cormorant Garamond, Georgia, serif"
                      fontStyle="italic"
                      fontSize="14"
                      letterSpacing="2"
                      transform="rotate(-48 340 255)"
                    >
                      Davao Gulf
                    </text>

                    {/* Compass Rose (Top-Left) */}
                    <g transform="translate(56 58)" stroke="#E8A872" strokeOpacity="0.55" fill="none">
                      <circle cx="0" cy="0" r="22" strokeWidth="0.8" strokeDasharray="2 3" />
                      <line x1="0" y1="-26" x2="0" y2="26" strokeWidth="0.9" />
                      <line x1="-26" y1="0" x2="26" y2="0" strokeWidth="0.9" />
                      <polygon points="0,-24 3.5,-6 0,-10 -3.5,-6" fill="#FAD4AE" stroke="none" />
                      <text
                        x="0"
                        y="-30"
                        textAnchor="middle"
                        fill="#FAD4AE"
                        stroke="none"
                        fontFamily="IBM Plex Mono, monospace"
                        fontSize="9"
                      >
                        N
                      </text>
                    </g>

                    {/* Faint Base Route Guide */}
                    <path
                      d="M 248 84 C 244 126, 232 146, 220 172 C 196 220, 162 246, 132 266 C 120 278, 110 296, 102 312"
                      fill="none"
                      stroke="#E8A872"
                      strokeOpacity="0.22"
                      strokeWidth="2"
                      strokeDasharray="4 4"
                    />

                    {/* Scroll-Drawn Molten-Gold Route Path */}
                    <path
                      ref={routePathRef}
                      d="M 248 84 C 244 126, 232 146, 220 172 C 196 220, 162 246, 132 266 C 120 278, 110 296, 102 312"
                      fill="none"
                      stroke="#FAD4AE"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />

                    {/* Interactive Keyboard-Accessible Pins (I–IV) */}
                    {CONTENT.expedition.mapPins.map((pin) => {
                      const isActive = pin.companyId === activeCompanyId;
                      return (
                        <g
                          key={pin.companyId}
                          role="button"
                          tabIndex={0}
                          aria-label={`Select Folio ${pin.roman}: ${pin.label} (${pin.district})`}
                          onClick={() => onSelectCompanyFromItinerary(pin.companyId)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              onSelectCompanyFromItinerary(pin.companyId);
                            }
                          }}
                          className="group cursor-pointer focus:outline-none"
                        >
                          {/* Generous Transparent Hit Target covering Pin + Label */}
                          <rect
                            x={pin.x - 18}
                            y={pin.y - 18}
                            width="165"
                            height="38"
                            rx="4"
                            fill="transparent"
                          />
                          {/* Subtle Outer Pulse Ring when Active */}
                          <circle
                            cx={pin.x}
                            cy={pin.y}
                            r={isActive ? 21 : 16}
                            fill={isActive ? "rgba(184, 29, 58, 0.28)" : "transparent"}
                            stroke="#E8A872"
                            strokeOpacity={isActive ? "0.85" : "0.32"}
                            strokeWidth="1"
                            className={`transition-[stroke-opacity,fill] duration-200 group-hover:stroke-opacity-80 ${
                              isActive ? "map-pin-pulse" : ""
                            }`}
                          />
                          {/* Pin Medallion */}
                          <circle
                            cx={pin.x}
                            cy={pin.y}
                            r="12"
                            fill={isActive ? "#6E0D20" : "#18040A"}
                            stroke={isActive ? "#FAD4AE" : "#E8A872"}
                            strokeWidth="1.5"
                            className="transition-colors duration-200 group-hover:fill-[#4D0918] group-hover:stroke-[#FAD4AE]"
                          />
                          <text
                            x={pin.x}
                            y={pin.y + 4}
                            textAnchor="middle"
                            fill="#FAD4AE"
                            fontFamily="Cinzel, Georgia, serif"
                            fontSize="10"
                            fontWeight="700"
                          >
                            {pin.roman}
                          </text>

                          {/* Pin Label */}
                          <text
                            x={pin.x + 18}
                            y={pin.y - 2}
                            fill={isActive ? "#FAD4AE" : "#F5CCA0"}
                            fontFamily="Cinzel, Georgia, serif"
                            fontSize="11"
                            fontWeight="600"
                          >
                            {pin.label}
                          </text>
                          <text
                            x={pin.x + 18}
                            y={pin.y + 12}
                            fill="#BFA59B"
                            fontFamily="IBM Plex Mono, monospace"
                            fontSize="8.8"
                          >
                            {pin.district}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
