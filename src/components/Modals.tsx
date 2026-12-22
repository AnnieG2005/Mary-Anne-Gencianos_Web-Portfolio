import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { type CertificateItem, type GalleryFolder } from "../data/content";
import { clampZoom } from "../utils/archive";
import { MbgSeal } from "./Ornaments";

// Tracks image URLs already decoded in memory so cached/preloaded plates reveal instantly without unnecessary loading flashes
const loadedPlateCache = new Set<string>();

function useDialogFocusTrap(
  isOpen: boolean,
  dialogRef: React.RefObject<HTMLDivElement | null>,
  onClose: () => void
) {
  useEffect(() => {
    if (!isOpen) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusFirst = () => {
      const container = dialogRef.current;
      if (!container) return;
      const focusables = container.querySelectorAll<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      if (focusables.length > 0) {
        focusables[0].focus();
      } else {
        container.focus();
      }
    };

    const timer = window.setTimeout(focusFirst, 20);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === "Tab") {
        const container = dialogRef.current;
        if (!container) return;
        const focusables = Array.from(
          container.querySelectorAll<HTMLElement>(
            'button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
      previouslyFocused?.focus();
    };
  }, [isOpen, dialogRef, onClose]);
}

/* ============================================================
   ZOOMABLE CERTIFICATE VIEWER MODAL (100% – 200%)
   ============================================================ */
interface CertificateModalProps {
  certificate: CertificateItem | null;
  onClose: () => void;
}

export function CertificateModal({
  certificate,
  onClose,
}: CertificateModalProps) {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const [zoom, setZoom] = useState(100);
  const [imgStatus, setImgStatus] = useState<"idle" | "loaded" | "error">("idle");

  useDialogFocusTrap(Boolean(certificate), dialogRef, onClose);

  useEffect(() => {
    setZoom(100);
    setImgStatus("idle");
  }, [certificate]);

  if (!certificate) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="certificate-modal-title"
      className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6 bg-[#070406]/95 no-print"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        className="relative w-full max-w-4xl max-h-[92vh] flex flex-col border border-[#E8A872]/55 bg-[#120408] shadow-2xl overflow-hidden"
      >
        {/* Top Control Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3.5 border-b border-[#E8A872]/25 bg-[#0B0205]">
          <div className="min-w-0">
            <h3
              id="certificate-modal-title"
              className="font-cinzel text-sm sm:text-base font-semibold text-[#F5CCA0] truncate"
            >
              {certificate.title}
            </h3>
            <p className="font-mono-meta text-[10px] uppercase tracking-[0.16em] text-[#BFA59B]">
              {certificate.issuer} · {certificate.date}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setZoom((z) => clampZoom(z - 25))}
              disabled={zoom <= 100}
              aria-label="Zoom out certificate"
              className="min-h-[40px] min-w-[40px] px-2.5 border border-[#E8A872]/35 text-[#FAD4AE] hover:border-[#FAD4AE] disabled:opacity-40 font-mono-meta text-xs cursor-pointer"
            >
              −
            </button>
            <span
              data-testid="certificate-zoom-level"
              className="font-mono-meta text-[11px] text-[#F5CCA0] w-12 text-center tabular-nums"
            >
              {zoom}%
            </span>
            <button
              type="button"
              onClick={() => setZoom((z) => clampZoom(z + 25))}
              disabled={zoom >= 200}
              aria-label="Zoom in certificate"
              className="min-h-[40px] min-w-[40px] px-2.5 border border-[#E8A872]/35 text-[#FAD4AE] hover:border-[#FAD4AE] disabled:opacity-40 font-mono-meta text-xs cursor-pointer"
            >
              +
            </button>

            <a
              href={certificate.fileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[40px] px-3 inline-flex items-center border border-[#E8A872]/45 text-[#FAD4AE] hover:bg-[#6E0D20]/60 font-mono-meta text-[10px] uppercase tracking-[0.15em]"
            >
              Open original ↗
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close certificate viewer"
              className="min-h-[40px] min-w-[40px] px-3 border border-[#E8A872]/45 bg-[#6E0D20]/45 text-[#FAD4AE] hover:bg-[#6E0D20] font-mono-meta text-xs cursor-pointer"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Zoomable Stage */}
        <div className="flex-1 overflow-auto p-5 sm:p-8 flex items-center justify-center bg-[#090205]">
          <div
            className="transition-transform duration-200 origin-center w-full max-w-2xl"
            style={{ transform: `scale(${zoom / 100})` }}
          >
            <div
              className="relative aspect-[16/11] w-full border border-[#E8A872]/50 overflow-hidden"
              style={{
                background:
                  "radial-gradient(ellipse at 50% 35%, #3C0918 0%, #1C040B 56%, #0D0205 100%)",
              }}
            >
              {/* Engraved Fallback Document */}
              <div
                className={`absolute inset-0 flex flex-col items-center justify-center p-8 text-center ${
                  imgStatus === "loaded" ? "opacity-0 pointer-events-none" : "opacity-100"
                }`}
              >
                <MbgSeal size={58} className="mb-4" />
                <p className="font-mono-meta text-[10px] uppercase tracking-[0.26em] text-[#E8A872]">
                  Archival Credential Record
                </p>
                <h4 className="font-cinzel text-xl sm:text-2xl text-[#FAD4AE] mt-2">
                  {certificate.title}
                </h4>
                <p className="font-cormorant italic text-xl text-[#F5CCA0] mt-1">
                  {certificate.issuer}
                </p>
                <p className="font-mono-meta text-[11px] text-[#BFA59B] mt-3">
                  Issued {certificate.date}
                </p>
                {certificate.credentialId && (
                  <p className="font-mono-meta text-[10px] text-[#E8A872]/85 mt-1.5 break-all">
                    Credential ID: {certificate.credentialId}
                  </p>
                )}
                <p className="text-xs text-[#BFA59B] mt-4 max-w-md">
                  {certificate.note} Place file at{" "}
                  <span className="font-mono-meta text-[#FAD4AE]">
                    public{certificate.previewUrl}
                  </span>{" "}
                  to display scan.
                </p>
              </div>

              {imgStatus !== "error" && (
                <img
                  src={certificate.previewUrl}
                  alt={`${certificate.title} certificate issued by ${certificate.issuer}`}
                  referrerPolicy="no-referrer"
                  decoding="async"
                  onLoad={() => setImgStatus("loaded")}
                  onError={() => setImgStatus("error")}
                  className={`w-full h-full object-contain ${
                    imgStatus === "loaded" ? "opacity-100" : "opacity-0"
                  }`}
                />
              )}
            </div>
          </div>
        </div>

        {/* Footer Note */}
        <div className="px-5 py-3 border-t border-[#E8A872]/20 bg-[#0B0205] flex flex-wrap items-center justify-between gap-2 text-xs text-[#BFA59B]">
          <span>{certificate.note}</span>
          {certificate.credentialId && (
            <span className="font-mono-meta text-[10px] text-[#E8A872]">
              ID: {certificate.credentialId}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   ACCESSIBLE GALLERY LIGHTBOX (Focus Trap, Swipe, Preload)
   ============================================================ */
interface GalleryLightboxProps {
  folder: GalleryFolder | null;
  initialIndex: number;
  onClose: () => void;
}

export function GalleryLightbox({
  folder,
  initialIndex,
  onClose,
}: GalleryLightboxProps) {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const [plateIndex, setPlateIndex] = useState(initialIndex);
  const total = folder?.plates.length ?? 0;
  const activePlate = folder?.plates[plateIndex];

  const [imgStatus, setImgStatus] = useState<"idle" | "loaded" | "error">(() =>
    activePlate && loadedPlateCache.has(activePlate.src) ? "loaded" : "idle"
  );
  const imgRef = useRef<HTMLImageElement | null>(null);
  const touchStartX = useRef<number | null>(null);

  useDialogFocusTrap(Boolean(folder), dialogRef, onClose);

  useEffect(() => {
    setPlateIndex(initialIndex);
  }, [folder, initialIndex]);

  // Synchronously check cache / decoded image before paint so already-loaded plates never flash the loading screen
  useLayoutEffect(() => {
    if (!activePlate) return;
    if (loadedPlateCache.has(activePlate.src)) {
      setImgStatus("loaded");
      return;
    }
    const imgEl = imgRef.current;
    if (imgEl && imgEl.complete && imgEl.naturalWidth > 0) {
      loadedPlateCache.add(activePlate.src);
      setImgStatus("loaded");
      return;
    }
    setImgStatus("idle");
  }, [activePlate?.id, activePlate?.src]);

  // Preload neighboring plates into memory cache for instant transitions
  useEffect(() => {
    if (!folder || folder.plates.length <= 1) return;
    const prevIdx = (plateIndex - 1 + folder.plates.length) % folder.plates.length;
    const nextIdx = (plateIndex + 1) % folder.plates.length;
    [prevIdx, nextIdx].forEach((idx) => {
      const src = folder.plates[idx].src;
      if (loadedPlateCache.has(src)) return;
      const img = new Image();
      img.onload = () => loadedPlateCache.add(src);
      img.src = src;
    });
  }, [folder, plateIndex]);

  const showImage = imgStatus === "loaded";

  // Arrow keys for plate navigation
  useEffect(() => {
    if (!folder) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        setPlateIndex((prev) => (prev + 1) % folder.plates.length);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        setPlateIndex(
          (prev) => (prev - 1 + folder.plates.length) % folder.plates.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [folder]);

  if (!folder || !activePlate) return null;

  const goPrev = () =>
    setPlateIndex((prev) => (prev - 1 + total) % total);
  const goNext = () =>
    setPlateIndex((prev) => (prev + 1) % total);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (delta > 45) {
      goPrev();
    } else if (delta < -45) {
      goNext();
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-folder-title"
      className="fixed inset-0 z-[80] flex items-center justify-center p-3 sm:p-6 bg-[#070406]/96 no-print"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        className="relative flex h-[94vh] max-h-[94vh] w-full max-w-5xl flex-col overflow-y-auto border border-[#E8A872]/55 bg-[#110408] shadow-2xl"
      >
        {/* Top Counter & Close */}
        <div className="shrink-0 flex items-center justify-between gap-4 px-4 sm:px-6 py-3.5 border-b border-[#E8A872]/25 bg-[#090205]">
          <div>
            <p
              data-testid="lightbox-plate-counter"
              className="font-mono-meta text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#E8A872] tabular-nums"
            >
              PLATE {plateIndex + 1} OF {total} · {folder.title.toUpperCase()}
            </p>
            <h3
              id="lightbox-folder-title"
              className="font-cinzel text-sm sm:text-base font-semibold text-[#F5CCA0]"
            >
              {activePlate.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close plate lightbox"
            className="min-h-[44px] min-w-[44px] px-3 border border-[#E8A872]/45 bg-[#6E0D20]/45 text-[#FAD4AE] hover:bg-[#6E0D20] font-mono-meta text-xs cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* Main Plate Stage with Swipe & Prev/Next */}
        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative flex-1 min-h-0 flex items-center justify-center p-3 sm:p-6 bg-[#080204] overflow-hidden"
        >
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous plate"
            className="absolute left-3 sm:left-5 z-20 min-h-[44px] min-w-[44px] border border-[#E8A872]/50 bg-[#120408]/90 text-[#FAD4AE] hover:bg-[#6E0D20] font-cinzel text-base cursor-pointer"
          >
            ←
          </button>

          <div
            key={activePlate.id}
            className="book-page-turn gallery-page-turn flex h-full min-h-0 w-full max-w-3xl items-center justify-center"
          >
            <div
              className="relative flex h-full min-h-0 w-full items-center justify-center p-[4px] border border-[#E8A872]/55 bg-[#120408]"
            >
              <div
                className="relative flex h-full min-h-0 w-full items-center justify-center overflow-hidden border border-[#E8A872]/25 bg-[#090305]"
              >
                {/* Offline-Safe Archival Plate Loading / Fallback (fades cleanly away once image reveals) */}
                <div
                  className={`absolute inset-0 z-10 flex flex-col items-center justify-center p-6 text-center ${
                    showImage ? "opacity-0 pointer-events-none" : "opacity-100"
                  } transition-opacity duration-300 ease-out`}
                  style={{
                    background:
                      "radial-gradient(ellipse at 50% 35%, #3C0918 0%, #1C040B 56%, #0D0205 100%)",
                  }}
                >
                  <MbgSeal size={56} className="mb-3.5" />
                  <span className="font-mono-meta text-[10px] uppercase tracking-[0.24em] text-[#E8A872]">
                    {activePlate.plateNumber}
                  </span>
                  <span className="font-cinzel text-lg sm:text-xl text-[#FAD4AE] mt-1.5">
                    {activePlate.title}
                  </span>
                  <span
                    role="status"
                    aria-live="polite"
                    className="font-mono-meta text-[10px] text-[#BFA59B]/80 mt-3"
                  >
                    {imgStatus === "error" ? (
                      "Image unavailable"
                    ) : (
                      <>
                        Loading
                        <span aria-hidden="true">
                          <span className="gallery-loading-dot">.</span>
                          <span className="gallery-loading-dot">.</span>
                          <span className="gallery-loading-dot">.</span>
                        </span>
                      </>
                    )}
                  </span>
                </div>

                {imgStatus !== "error" && (
                  <img
                    ref={imgRef}
                    src={activePlate.src}
                    alt={`${activePlate.title} — ${activePlate.caption}`}
                    referrerPolicy="no-referrer"
                    onLoad={() => {
                      loadedPlateCache.add(activePlate.src);
                      setImgStatus("loaded");
                    }}
                    onError={() => setImgStatus("error")}
                    className={`relative z-0 h-full w-full object-contain transition-opacity duration-500 ease-out ${
                      showImage ? "opacity-100" : "opacity-0"
                    }`}
                  />
                )}
              </div>
            </div>

          </div>

          <button
            type="button"
            onClick={goNext}
            aria-label="Next plate"
            className="absolute right-3 sm:right-5 z-20 min-h-[44px] min-w-[44px] border border-[#E8A872]/50 bg-[#120408]/90 text-[#FAD4AE] hover:bg-[#6E0D20] font-cinzel text-base cursor-pointer"
          >
            →
          </button>
        </div>

        {/* Numbered Thumbnail Strip */}
        <div
          aria-live="polite"
          className="shrink-0 border-t border-[#E8A872]/22 bg-[#0D0307] px-5 py-3 text-center"
        >
          <p className="mx-auto max-w-3xl font-cormorant text-base italic leading-relaxed text-[#F5CCA0] sm:text-lg">
            {activePlate.caption}
          </p>
        </div>

        <div className="shrink-0 px-4 sm:px-6 py-3.5 border-t border-[#E8A872]/22 bg-[#090205] flex items-center justify-center gap-2 overflow-x-auto">
          {folder.plates.map((plate, idx) => {
            const isCurrent = idx === plateIndex;
            return (
              <button
                key={plate.id}
                type="button"
                onClick={() => setPlateIndex(idx)}
                aria-label={`View plate ${idx + 1}: ${plate.title}`}
                aria-current={isCurrent ? "true" : undefined}
                className={`min-h-[44px] px-3.5 py-2 border font-mono-meta text-[11px] uppercase tracking-[0.14em] whitespace-nowrap transition-colors cursor-pointer tabular-nums ${
                  isCurrent
                    ? "border-[#FAD4AE] bg-[#6E0D20] text-[#FAD4AE]"
                    : "border-[#E8A872]/28 bg-[#120408] text-[#BFA59B] hover:border-[#E8A872]/60 hover:text-[#F7EFE6]"
                }`}
              >
                0{idx + 1} · {plate.title}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
