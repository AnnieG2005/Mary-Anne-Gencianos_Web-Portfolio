import React, { useEffect, useLayoutEffect, useRef, useState } from "react";

const loadedArchivalCache = new Set<string>();

interface MbgSealProps {
  size?: number;
  className?: string;
  animateDraw?: boolean;
}

export function MbgSeal({
  size = 44,
  className = "",
  animateDraw = false,
}: MbgSealProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <polygon
        points="20,4 44,4 60,20 60,44 44,60 20,60 4,44 4,20"
        fill="#19040A"
        stroke="#E8A872"
        strokeWidth="1.6"
        className={animateDraw ? "seal-stroke-draw" : undefined}
      />
      <polygon
        points="22.5,9 41.5,9 55,22.5 55,41.5 41.5,55 22.5,55 9,41.5 9,22.5"
        fill="none"
        stroke="#E8A872"
        strokeOpacity="0.42"
        strokeWidth="1"
      />
      <text
        x="32"
        y="36.5"
        textAnchor="middle"
        fill="#FAD4AE"
        fontFamily="Cinzel, Georgia, serif"
        fontSize="12.5"
        fontWeight="600"
        letterSpacing="1.2"
      >
        M·B·G
      </text>
    </svg>
  );
}

/**
 * Delicate interior L-bracket + dot SVG corner ornaments.
 * Reserved STRICTLY for the 3 centerpiece chambers: Sections I, V, VIII.
 */
export function FiligreeCorners() {
  const cornerPositions = [
    "top-2.5 left-2.5",
    "top-2.5 right-2.5 rotate-90",
    "bottom-2.5 right-2.5 rotate-180",
    "bottom-2.5 left-2.5 -rotate-90",
  ];
  return (
    <div aria-hidden="true" className="pointer-events-none">
      {cornerPositions.map((pos, idx) => (
        <svg
          key={idx}
          width="22"
          height="22"
          viewBox="0 0 22 22"
          fill="none"
          className={`absolute ${pos}`}
        >
          <path
            d="M1 18V1H18"
            stroke="#E8A872"
            strokeOpacity="0.72"
            strokeWidth="1.15"
          />
          <circle cx="5.5" cy="5.5" r="1.4" fill="#FAD4AE" />
        </svg>
      ))}
    </div>
  );
}

/**
 * 4 SVG corner diamond brackets reserved STRICTLY for the 2 illuminated centerpiece quotes.
 */
export function CenterpieceCorners() {
  const positions = [
    "top-2 left-2",
    "top-2 right-2 rotate-90",
    "bottom-2 right-2 rotate-180",
    "bottom-2 left-2 -rotate-90",
  ];
  return (
    <div aria-hidden="true" className="pointer-events-none">
      {positions.map((pos, idx) => (
        <svg
          key={idx}
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          className={`absolute ${pos}`}
        >
          <path
            d="M1 18V1H18"
            stroke="#E8A872"
            strokeOpacity="0.56"
            strokeWidth="1.15"
          />
          <polygon
            points="6.5,3.5 9.2,6.2 6.5,8.9 3.8,6.2"
            fill="#FAD4AE"
            fillOpacity="0.78"
          />
        </svg>
      ))}
    </div>
  );
}

interface RevealSectionProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
  reducedEffects?: boolean;
}

export function RevealBlock({
  children,
  className = "",
  delayMs = 0,
  reducedEffects = false,
}: RevealSectionProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(reducedEffects);

  useEffect(() => {
    if (reducedEffects) {
      setVisible(true);
      return;
    }
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -32px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [reducedEffects]);

  return (
    <div
      ref={ref}
      className={className}
      style={
        reducedEffects
          ? undefined
          : {
              opacity: visible ? 1 : 0,
              transform: visible ? "translate3d(0, 0, 0)" : "translate3d(0, 18px, 0)",
              transition: `opacity 620ms cubic-bezier(0.16, 1, 0.3, 1) ${delayMs}ms, transform 620ms cubic-bezier(0.16, 1, 0.3, 1) ${delayMs}ms`,
            }
      }
    >
      {children}
    </div>
  );
}

interface SectionHeaderProps {
  id: string;
  roman: string;
  title: string;
  subtitle: string;
  reducedEffects: boolean;
  rightSlot?: React.ReactNode;
}

export function SectionHeader({
  id,
  roman,
  title,
  subtitle,
  reducedEffects,
  rightSlot,
}: SectionHeaderProps) {
  const headerRef = useRef<HTMLDivElement | null>(null);
  const [drawn, setDrawn] = useState(reducedEffects);

  useEffect(() => {
    if (reducedEffects) {
      setDrawn(true);
      return;
    }
    const el = headerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setDrawn(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setDrawn(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [reducedEffects]);

  return (
    <div ref={headerRef} className="mb-12 sm:mb-14">
      <div className="flex items-end justify-between gap-4">
        <div className="min-w-0">
          <p className="font-mono-meta text-[10px] uppercase tracking-[0.26em] text-[#E8A872]/85 mb-2">
            Section {roman}
          </p>
          <h2
            id={`${id}-heading`}
            className="font-cinzel text-2xl sm:text-3xl lg:text-[2.2rem] font-semibold uppercase tracking-[0.13em] text-[#F4CCA1] leading-[1.15]"
          >
            {title}
          </h2>
          <p className="font-cormorant italic text-[1.35rem] sm:text-[1.6rem] text-[#E8A872]/95 mt-1.5 tracking-[0.015em] leading-snug">
            {subtitle}
          </p>
        </div>

        <div className="flex items-end gap-4 shrink-0">
          {rightSlot && <div className="mb-1">{rightSlot}</div>}
          <span aria-hidden="true" className="roman-numeral-outline leading-none">
            {roman}
          </span>
        </div>
      </div>

      {/* Scroll-drawn bottom gold hairline with diamond finial */}
      <div className="relative mt-5 flex items-center">
        <div
          className="h-px flex-1 origin-left"
          style={{
            background:
              "linear-gradient(90deg, rgba(232,168,114,0.72) 0%, rgba(232,168,114,0.3) 62%, rgba(232,168,114,0.06) 100%)",
            transform: drawn ? "scaleX(1)" : "scaleX(0)",
            transition: reducedEffects
              ? "none"
              : "transform 880ms cubic-bezier(0.16, 1, 0.3, 1)",
          }}
        />
        <span
          aria-hidden="true"
          className="ml-2.5 inline-block w-2 h-2 rotate-45 border border-[#E8A872]/75 bg-[#140408] shrink-0"
          style={{
            opacity: drawn ? 1 : 0,
            transition: reducedEffects ? "none" : "opacity 500ms ease 420ms",
          }}
        />
      </div>
    </div>
  );
}

interface IlluminatedQuoteProps {
  quote: string;
  attribution?: string;
  reducedEffects: boolean;
}

export function IlluminatedQuote({
  quote,
  attribution,
  reducedEffects,
}: IlluminatedQuoteProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const words = quote.split(" ");

  useEffect(() => {
    if (reducedEffects) {
      wordRefs.current.forEach((span) => {
        if (span) {
          span.style.opacity = "1";
          span.style.transform = "translate3d(0, 0, 0)";
        }
      });
      return;
    }

    let rafId = 0;
    let inView = false;
    let targetProgress = 0;
    let currentProgress = 0;
    let initialized = false;

    const computeTarget = () => {
      const el = containerRef.current;
      if (!el) return 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      // Smoothly illuminates between lower 90% and upper 42% of viewport
      const start = vh * 0.9;
      const end = vh * 0.42;
      return Math.min(1, Math.max(0, (start - rect.top) / Math.max(1, start - end)));
    };

    const renderWords = (progress: number) => {
      const total = wordRefs.current.length;
      for (let i = 0; i < total; i++) {
        const span = wordRefs.current[i];
        if (!span) continue;
        const wordThreshold = i / Math.max(1, total);
        const rawLocal = (progress - wordThreshold * 0.68) / 0.32;
        const clamped = Math.min(1, Math.max(0, rawLocal));
        // Smoothstep easing per word for velvety candlelight fade-in
        const eased = clamped * clamped * (3 - 2 * clamped);
        const opacity = (0.28 + eased * 0.72).toFixed(3);
        const liftY = ((1 - eased) * 3).toFixed(2);
        span.style.opacity = opacity;
        span.style.transform = `translate3d(0, ${liftY}px, 0)`;
      }
    };

    const tick = () => {
      const delta = targetProgress - currentProgress;
      currentProgress += delta * 0.14;
      if (Math.abs(delta) < 0.002) {
        currentProgress = targetProgress;
        renderWords(currentProgress);
        rafId = 0;
        return;
      }
      renderWords(currentProgress);
      rafId = window.requestAnimationFrame(tick);
    };

    const wake = () => {
      targetProgress = computeTarget();
      if (!initialized) {
        initialized = true;
        currentProgress = targetProgress;
        renderWords(currentProgress);
        return;
      }
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onScroll = () => {
      if (!inView) return;
      wake();
    };

    const container = containerRef.current;
    const observer =
      container && typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            (entries) => {
              inView = Boolean(entries[0]?.isIntersecting);
              if (inView) wake();
            },
            { rootMargin: "140px 0px" }
          )
        : null;

    if (observer && container) {
      observer.observe(container);
    } else {
      inView = true;
    }

    wake();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      observer?.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [reducedEffects, quote]);

  return (
    <div
      ref={containerRef}
      className="imperial-centerpiece my-8 sm:my-10 w-full"
    >
      <div className="imperial-centerpiece-inner text-center">
        <CenterpieceCorners />
        <blockquote className="font-cormorant italic font-medium text-[1.3rem] sm:text-[1.5rem] lg:text-[1.65rem] leading-[1.46] text-[#F5EDE4] max-w-[56ch] mx-auto text-balance">
          <span aria-hidden="true" className="text-[#E8A872]/90 mr-0.5">
            “
          </span>
          {words.map((word, idx) => (
            <React.Fragment key={`${word}-${idx}`}>
              <span
                ref={(el) => {
                  wordRefs.current[idx] = el;
                }}
                className="inline-block"
                style={{
                  opacity: reducedEffects ? 1 : 0.28,
                }}
              >
                {word}
              </span>
              {idx < words.length - 1 ? " " : ""}
            </React.Fragment>
          ))}
          <span aria-hidden="true" className="text-[#E8A872]/90 ml-0.5">
            ”
          </span>
        </blockquote>
        {attribution && (
          <p className="mt-3 font-mono-meta text-[10px] uppercase tracking-[0.22em] text-[#E8A872]/90">
            ✦ {attribution}
          </p>
        )}
      </div>
    </div>
  );
}

interface ArchivalImageProps {
  src: string;
  alt: string;
  plateLabel: string;
  title: string;
  aspectClass?: string;
  roundedClass?: string;
  className?: string;
  compact?: boolean;
}

export function ArchivalImage({
  src,
  alt,
  plateLabel,
  title,
  aspectClass = "aspect-[4/3]",
  roundedClass = "",
  className = "",
  compact = false,
}: ArchivalImageProps) {
  const [status, setStatus] = useState<"idle" | "loaded" | "error">(() =>
    loadedArchivalCache.has(src) ? "loaded" : "idle"
  );
  const imgRef = useRef<HTMLImageElement | null>(null);

  useLayoutEffect(() => {
    if (loadedArchivalCache.has(src)) {
      setStatus("loaded");
      return;
    }
    const imgEl = imgRef.current;
    if (imgEl && imgEl.complete && imgEl.naturalWidth > 0) {
      loadedArchivalCache.add(src);
      setStatus("loaded");
      return;
    }
    setStatus("idle");
  }, [src]);

  return (
    <div
      className={`relative p-[4px] border border-[#E8A872]/50 bg-[#120408] overflow-hidden group ${roundedClass} ${className}`}
    >
      <div
        className={`relative w-full ${aspectClass} overflow-hidden border border-[#E8A872]/25 bg-[#0B0306] ${roundedClass}`}
      >
        {/* Engraved Offline-Safe Archival Plate Fallback (crimson glow fades out with the seal once loaded) */}
        <div
          className={`absolute inset-0 flex flex-col items-center justify-center ${
            compact ? "p-3" : "p-5"
          } text-center transition-opacity duration-300 ${
            status === "loaded" ? "opacity-0 pointer-events-none" : "opacity-100"
          }`}
          style={{
            background:
              "radial-gradient(ellipse at 50% 35%, #3B0917 0%, #1C040B 56%, #0D0205 100%)",
          }}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 200 150"
            className="absolute inset-0 w-full h-full opacity-20 pointer-events-none"
            preserveAspectRatio="none"
          >
            <rect
              x="12"
              y="12"
              width="176"
              height="126"
              fill="none"
              stroke="#E8A872"
              strokeWidth="0.6"
              strokeDasharray="3 4"
            />
            <line x1="12" y1="12" x2="188" y2="138" stroke="#E8A872" strokeWidth="0.35" />
            <line x1="188" y1="12" x2="12" y2="138" stroke="#E8A872" strokeWidth="0.35" />
          </svg>
          <MbgSeal
            size={compact ? 32 : 42}
            className={compact ? "mb-2 opacity-90" : "mb-3 opacity-90"}
          />
          <span
            className={`font-mono-meta ${
              compact ? "text-[9px] tracking-[0.18em]" : "text-[10px] tracking-[0.22em]"
            } uppercase text-[#E8A872]`}
          >
            {plateLabel}
          </span>
          <span
            className={`font-cinzel ${
              compact ? "text-[11px] sm:text-xs mt-1" : "text-xs sm:text-sm mt-1.5"
            } text-[#F5CCA0] tracking-[0.06em] max-w-[18ch] leading-snug`}
          >
            {title}
          </span>
        </div>

        {/* True-color archival photograph (no sepia/crimson filters) */}
        {status !== "error" && (
          <img
            ref={imgRef}
            src={src}
            alt={status === "loaded" ? alt : ""}
            aria-hidden={status !== "loaded"}
            referrerPolicy="no-referrer"
            loading="lazy"
            onLoad={() => {
              loadedArchivalCache.add(src);
              setStatus("loaded");
            }}
            onError={() => setStatus("error")}
            className={`relative z-10 w-full h-full object-contain transition-opacity duration-500 ${
              status === "loaded" ? "opacity-100" : "opacity-0"
            }`}
          />
        )}

        {/* Subtle inner dark vignette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20"
          style={{
            boxShadow: "inset 0 0 36px rgba(7, 4, 6, 0.58)",
          }}
        />
      </div>
    </div>
  );
}

interface PortraitArchHolderProps {
  src: string;
  alt: string;
  reducedEffects: boolean;
  entered?: boolean;
}

export function PortraitArchHolder({
  src,
  alt,
  reducedEffects,
  entered = true,
}: PortraitArchHolderProps) {
  const [status, setStatus] = useState<"idle" | "loaded" | "error">("idle");
  const tiltRef = useRef<HTMLDivElement | null>(null);
  const sheenRef = useRef<HTMLDivElement | null>(null);
  const tiltRafRef = useRef<number>(0);
  const tiltTargetRef = useRef({ rx: 0, ry: 0, sx: 0, sy: 0, active: false });

  useEffect(() => {
    return () => {
      if (tiltRafRef.current) window.cancelAnimationFrame(tiltRafRef.current);
    };
  }, []);

  const flushTilt = () => {
    tiltRafRef.current = 0;
    const el = tiltRef.current;
    const sheen = sheenRef.current;
    const { rx, ry, sx, sy, active } = tiltTargetRef.current;
    if (el) {
      el.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
    }
    if (sheen) {
      sheen.style.opacity = active ? "1" : "0";
      if (active) {
        sheen.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0)`;
      }
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedEffects || window.innerWidth < 1024) return;
    const el = tiltRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    tiltTargetRef.current = {
      ry: (px - 0.5) * 9,
      rx: (0.5 - py) * 7,
      sx: (px - 0.5) * rect.width * 0.85,
      sy: (py - 0.5) * rect.height * 0.85,
      active: true,
    };
    if (!tiltRafRef.current) {
      tiltRafRef.current = window.requestAnimationFrame(flushTilt);
    }
  };

  const handleMouseLeave = () => {
    tiltTargetRef.current = { rx: 0, ry: 0, sx: 0, sy: 0, active: false };
    if (!tiltRafRef.current) {
      tiltRafRef.current = window.requestAnimationFrame(flushTilt);
    }
  };

  return (
    <div
      ref={tiltRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`${
        entered ? "hero-arch-reveal" : "hero-awaiting"
      } relative w-full max-w-[310px] sm:max-w-[340px] mx-auto transition-transform duration-300 ease-out`}
      style={{ willChange: "transform" }}
    >
      {/* Outer Roman Arch Frame (1.5px outer gold border, 7px gap) */}
      <div
        className="relative p-[7px] border-[1.5px] border-[#E8A872]/75 bg-[#120308]/90 shadow-[0_24px_60px_rgba(0,0,0,0.65)]"
        style={{
          borderRadius: "999px 999px 0 0",
          aspectRatio: "3 / 4.05",
        }}
      >
        {/* Inner Roman Arch Frame (1px inner gold border) */}
        <div
          className="relative w-full h-full overflow-hidden border border-[#E8A872]/45"
          style={{
            borderRadius: "999px 999px 0 0",
            background:
              "radial-gradient(ellipse at 50% 32%, #44091B 0%, #21040D 52%, #0C0205 100%)",
          }}
        >
          {/* Engraved Imperial Alcove Fallback (visible when /portrait.webp is absent) */}
          <div
            className={`absolute inset-0 transition-opacity duration-300 ${
              status === "loaded" ? "opacity-0 pointer-events-none" : "opacity-100"
            }`}
          >
            {/* Classical Fluted Arch Lines + 16-ray Sunburst + Concentric Rings + Keystone Crown */}
            <svg
              aria-hidden="true"
              viewBox="0 0 300 405"
              className="absolute inset-0 w-full h-full pointer-events-none"
            >
              {/* Fluted vertical arch columns */}
              {[38, 62, 86, 214, 238, 262].map((x) => (
                <line
                  key={x}
                  x1={x}
                  y1="138"
                  x2={x}
                  y2="316"
                  stroke="#E8A872"
                  strokeOpacity="0.11"
                  strokeWidth="0.9"
                />
              ))}
              {/* Inner architectural arch */}
              <path
                d="M 28 390 L 28 152 A 122 122 0 0 1 272 152 L 272 390"
                fill="none"
                stroke="#E8A872"
                strokeOpacity="0.28"
                strokeWidth="1"
              />
              {/* Diamond Keystone Crown */}
              <polygon
                points="150,18 159,30 150,42 141,30"
                fill="#FAD4AE"
                fillOpacity="0.82"
              />
              <circle
                cx="150"
                cy="30"
                r="16"
                fill="none"
                stroke="#E8A872"
                strokeOpacity="0.4"
                strokeWidth="0.8"
              />

              {/* 16-Ray Celestial Sunburst */}
              <g transform="translate(150 182)" stroke="#E8A872" strokeOpacity="0.28">
                {Array.from({ length: 16 }).map((_, i) => {
                  const angle = (i * 360) / 16;
                  const len = i % 2 === 0 ? 92 : 64;
                  return (
                    <line
                      key={i}
                      x1="0"
                      y1="-42"
                      x2="0"
                      y2={-len}
                      strokeWidth={i % 2 === 0 ? "1" : "0.65"}
                      transform={`rotate(${angle})`}
                    />
                  );
                })}
              </g>

              {/* Dashed & Solid Concentric Rings */}
              <circle
                cx="150"
                cy="182"
                r="88"
                fill="none"
                stroke="#E8A872"
                strokeOpacity="0.28"
                strokeWidth="0.85"
                strokeDasharray="4 5"
              />
              <circle
                cx="150"
                cy="182"
                r="68"
                fill="none"
                stroke="#E8A872"
                strokeOpacity="0.4"
                strokeWidth="1"
              />

              {/* Pedestal hairline */}
              <line
                x1="46"
                y1="318"
                x2="254"
                y2="318"
                stroke="#E8A872"
                strokeOpacity="0.38"
                strokeWidth="0.9"
              />
            </svg>

            {/* Embossed Double-Octagon M·B·G Crest centered on the sunburst */}
            <div className="absolute left-1/2 top-[44.9%] -translate-x-1/2 -translate-y-1/2 z-10">
              <div className="alcove-crest-pulse p-2 rounded-full border border-[#E8A872]/35 bg-[#140308]/85 shadow-[0_0_32px_rgba(110,13,32,0.75)]">
                <MbgSeal size={76} />
              </div>
            </div>

            {/* Clean Pedestal Caption anchored neatly below the pedestal hairline */}
            <div className="absolute inset-x-4 bottom-5 z-10 text-center">
              <p className="font-mono-meta text-[10px] uppercase tracking-[0.28em] text-[#FAD4AE]">
                PORTRAIT · I
              </p>
              <p className="font-cormorant italic text-[17px] text-[#E8A872]/95 mt-0.5">
                Mary Anne Gencianos
              </p>
            </div>
          </div>

          {/* True-color Portrait Photo */}
          {status !== "error" && (
            <img
              src={src}
              alt={status === "loaded" ? alt : ""}
              aria-hidden={status !== "loaded"}
              referrerPolicy="no-referrer"
              decoding="async"
              fetchPriority="high"
              onLoad={() => setStatus("loaded")}
              onError={() => setStatus("error")}
              className={`w-full h-full object-cover transition-opacity duration-500 ${
                status === "loaded" ? "opacity-100" : "opacity-0"
              }`}
            />
          )}

          {/* Pre-rendered Golden Specular Sheen (pure GPU translate3d, zero gradient repaints) */}
          <div
            ref={sheenRef}
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 h-[320px] w-[320px] -ml-[160px] -mt-[160px] rounded-full opacity-0 transition-opacity duration-300"
            style={{
              background:
                "radial-gradient(circle at center, rgba(250, 212, 174, 0.22) 0%, rgba(232, 168, 114, 0.05) 36%, transparent 65%)",
              willChange: "transform, opacity",
            }}
          />

          {/* Inner Vignette */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              boxShadow: "inset 0 0 46px rgba(7, 4, 6, 0.65)",
            }}
          />
        </div>
      </div>
    </div>
  );
}

interface ImperialSplitPreloaderProps {
  onComplete: () => void;
  reducedEffects: boolean;
}

export function ImperialSplitPreloader({
  onComplete,
  reducedEffects,
}: ImperialSplitPreloaderProps) {
  const [phase, setPhase] = useState<"idle" | "unsealing" | "splitting">("idle");
  const enterButtonRef = useRef<HTMLButtonElement | null>(null);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    const previousFocus =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    enterButtonRef.current?.focus();
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      previousFocus?.focus();
    };
  }, []);

  const handleEnterNow = () => {
    if (phase !== "idle") return;
    if (reducedEffects) {
      onComplete();
      return;
    }
    setPhase("unsealing");
    const t1 = window.setTimeout(() => setPhase("splitting"), 240);
    const t2 = window.setTimeout(onComplete, 1080);
    timersRef.current.push(t1, t2);
  };

  const isBusy = phase !== "idle";
  const isSplitting = phase === "splitting";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="archive-gate-title"
      onKeyDown={(event) => {
        if (event.key === "Tab") {
          event.preventDefault();
          enterButtonRef.current?.focus();
        } else if (event.key === "Enter" && !isBusy) {
          event.preventDefault();
          handleEnterNow();
        }
      }}
      className="preloader-layer fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-transparent no-print"
    >
      {/* Left Architectural Obsidian-Oxblood Door */}
      <div
        aria-hidden="true"
        className={`absolute inset-y-0 left-0 w-1/2 overflow-hidden border-r border-[#E8A872]/35 ${
          reducedEffects
            ? ""
            : "transition-transform duration-[840ms] ease-[cubic-bezier(0.76,0,0.24,1)]"
        }`}
        style={{
          background:
            "radial-gradient(circle at 100% 48%, rgba(88, 11, 27, 0.42) 0%, rgba(16, 4, 8, 0.98) 54%, #070406 100%)",
          transform: isSplitting
            ? "translate3d(-102%, 0, 0)"
            : "translate3d(0, 0, 0)",
          willChange: "transform",
        }}
      >
        {/* Subtle Etched Classical Door Panel Molding */}
        <div className="pointer-events-none absolute inset-y-8 left-6 right-5 sm:inset-y-12 sm:left-10 sm:right-8 border border-[#E8A872]/[0.09]" />
        <div className="pointer-events-none absolute inset-y-11 left-9 right-8 sm:inset-y-16 sm:left-14 sm:right-12 border border-[#E8A872]/[0.05]" />
      </div>

      {/* Right Architectural Obsidian-Oxblood Door */}
      <div
        aria-hidden="true"
        className={`absolute inset-y-0 right-0 w-1/2 overflow-hidden border-l border-[#E8A872]/35 ${
          reducedEffects
            ? ""
            : "transition-transform duration-[840ms] ease-[cubic-bezier(0.76,0,0.24,1)]"
        }`}
        style={{
          background:
            "radial-gradient(circle at 0% 48%, rgba(88, 11, 27, 0.42) 0%, rgba(16, 4, 8, 0.98) 54%, #070406 100%)",
          transform: isSplitting
            ? "translate3d(102%, 0, 0)"
            : "translate3d(0, 0, 0)",
          willChange: "transform",
        }}
      >
        {/* Subtle Etched Classical Door Panel Molding */}
        <div className="pointer-events-none absolute inset-y-8 left-5 right-6 sm:inset-y-12 sm:left-8 sm:right-10 border border-[#E8A872]/[0.09]" />
        <div className="pointer-events-none absolute inset-y-11 left-8 right-9 sm:inset-y-16 sm:left-12 sm:right-14 border border-[#E8A872]/[0.05]" />
      </div>

      {/* Molten-Gold Vertical Center Seam Light (ignites smoothly as doors unseal) */}
      {isBusy && !reducedEffects && (
        <div
          aria-hidden="true"
          className="gate-seam-ignite pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 z-10 w-[2px]"
          style={{
            background:
              "linear-gradient(180deg, transparent 4%, rgba(232, 168, 114, 0.75) 28%, #FAD4AE 50%, rgba(232, 168, 114, 0.75) 72%, transparent 96%)",
            boxShadow: "0 0 28px 4px rgba(232, 168, 114, 0.35)",
          }}
        />
      )}

      {/* Center Imperial Frontispiece Crest Plate (Solid obsidian-oxblood velvet, zero glassmorphism) */}
      <div
        className={`relative z-20 w-full max-w-[540px] px-5 sm:px-6 ${
          reducedEffects
            ? ""
            : "transition-[opacity,transform] duration-[380ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
        }`}
        style={{
          opacity: isBusy ? 0 : 1,
          transform: isBusy
            ? "translate3d(0, -10px, 0) scale(0.975)"
            : "translate3d(0, 0, 0) scale(1)",
          willChange: "opacity, transform",
        }}
      >
        <div
          className="imperial-frame"
          style={{
            background:
              "radial-gradient(ellipse at 50% 14%, rgba(92, 11, 27, 0.44) 0%, rgba(16, 4, 8, 0.98) 62%, #0A0306 100%)",
          }}
        >
          <div className="imperial-frame-inner relative overflow-hidden px-6 py-10 text-center sm:px-12 sm:py-12">
            <FiligreeCorners />

            {/* Subtle Roman Arch Architectural Etching behind the Crest */}
            <svg
              aria-hidden="true"
              viewBox="0 0 420 460"
              className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
              preserveAspectRatio="xMidYMin slice"
            >
              <path
                d="M 42 452 L 42 184 A 168 168 0 0 1 378 184 L 378 452"
                fill="none"
                stroke="#E8A872"
                strokeOpacity="0.22"
                strokeWidth="0.9"
                className="gate-arch-draw"
              />
              <path
                d="M 54 452 L 54 186 A 156 156 0 0 1 366 186 L 366 452"
                fill="none"
                stroke="#E8A872"
                strokeOpacity="0.1"
                strokeWidth="0.7"
                strokeDasharray="3 5"
              />
              <polygon
                points="210,12 215,19 210,26 205,19"
                fill="#FAD4AE"
                fillOpacity="0.7"
              />
            </svg>

            {/* Astrolabe Halo + Octagonal Wax Seal */}
            <div className="relative mx-auto flex h-32 w-32 items-center justify-center">
              <svg
                aria-hidden="true"
                viewBox="0 0 140 140"
                className="pointer-events-none absolute inset-0 h-full w-full"
              >
                <g
                  className="astrolabe-ccw"
                  style={{ transformOrigin: "70px 70px" }}
                >
                  <circle
                    cx="70"
                    cy="70"
                    r="62"
                    fill="none"
                    stroke="#E8A872"
                    strokeOpacity="0.34"
                    strokeWidth="0.8"
                    strokeDasharray="4 6"
                  />
                  {[0, 90, 180, 270].map((deg) => (
                    <line
                      key={deg}
                      x1="70"
                      y1="4"
                      x2="70"
                      y2="13"
                      stroke="#FAD4AE"
                      strokeOpacity="0.65"
                      strokeWidth="0.9"
                      transform={`rotate(${deg} 70 70)`}
                    />
                  ))}
                </g>
                <g
                  className="astrolabe-cw"
                  style={{ transformOrigin: "70px 70px" }}
                >
                  <circle
                    cx="70"
                    cy="70"
                    r="50"
                    fill="none"
                    stroke="#E8A872"
                    strokeOpacity="0.24"
                    strokeWidth="0.75"
                  />
                </g>
              </svg>
              <div className="relative z-10 flex h-24 w-24 items-center justify-center rounded-full border border-[#E8A872]/28 bg-[radial-gradient(circle,rgba(92,11,27,0.44),rgba(12,3,6,0.92)_74%)]">
                <MbgSeal size={74} animateDraw />
              </div>
            </div>

            {/* Provenance Eyebrow */}
            <p
              className="gate-reveal mt-6 font-mono-meta text-[10px] uppercase tracking-[0.28em] text-[#E8A872]"
              style={{ animationDelay: "140ms" }}
            >
              MMXXVI · Digital Field Chronicle · Davao City
            </p>

            {/* Monumental Archive Title */}
            <h1
              id="archive-gate-title"
              className="gate-reveal mt-3.5 font-decorative text-[1.75rem] sm:text-[2.15rem] font-bold leading-[1.15] tracking-[0.045em] text-[#FAD4AE]"
              style={{ animationDelay: "260ms" }}
            >
              The Expedition Archive
            </h1>

            {/* Editorial Subtitle */}
            <p
              className="gate-reveal mx-auto mt-3.5 max-w-[34ch] font-cormorant text-[1.2rem] sm:text-[1.35rem] italic leading-[1.45] text-[#F5EDE4]/88"
              style={{ animationDelay: "380ms" }}
            >
              A record of places, people, and technology encountered along the way.
            </p>

            {/* Classical Diamond Rule */}
            <div
              aria-hidden="true"
              className="gate-reveal mx-auto mt-6 flex max-w-[210px] items-center gap-3"
              style={{ animationDelay: "470ms" }}
            >
              <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#E8A872]/70" />
              <span className="h-1.5 w-1.5 rotate-45 bg-[#FAD4AE]" />
              <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#E8A872]/70" />
            </div>

            {/* Institutional Metadata */}
            <p
              className="gate-reveal mt-5 font-mono-meta text-[10px] uppercase tracking-[0.22em] text-[#C2ACA1]"
              style={{ animationDelay: "540ms" }}
            >
              Mary Anne Gencianos · ADV 103 · Nov 25, 2026
            </p>

            {/* Explicit Imperial Entrance Action */}
            <div
              className="gate-reveal mt-8"
              style={{ animationDelay: "640ms" }}
            >
              <button
                ref={enterButtonRef}
                type="button"
                onClick={handleEnterNow}
                disabled={isBusy}
                className="cta-silk group inline-flex min-h-[48px] items-center justify-center gap-3 px-8 py-3 font-cinzel text-[11.5px] font-semibold uppercase tracking-[0.24em] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FAD4AE] disabled:cursor-wait cursor-pointer"
              >
                <span>{isBusy ? "Opening Archive" : "Enter Archive"}</span>
                <span
                  aria-hidden="true"
                  className="text-[#FAD4AE] transition-transform duration-300 group-hover:translate-x-1"
                >
                  ✦
                </span>
              </button>
              <p className="mt-3 font-mono-meta text-[9px] uppercase tracking-[0.24em] text-[#C2ACA1]/65">
                Press Enter or Click to Unseal
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
