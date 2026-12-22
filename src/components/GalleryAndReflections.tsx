import { CONTENT, SECTIONS, type GalleryFolder } from "../data/content";
import {
  ArchivalImage,
  IlluminatedQuote,
  RevealBlock,
  SectionHeader,
} from "./Ornaments";

interface GalleryAndReflectionsProps {
  reducedEffects: boolean;
  onOpenFolder: (folder: GalleryFolder, plateIndex?: number) => void;
}

export function GalleryAndReflections({
  reducedEffects,
  onOpenFolder,
}: GalleryAndReflectionsProps) {
  const galleryMeta = SECTIONS[5];
  const reflectionsMeta = SECTIONS[6];

  return (
    <>
      {/* ========================================================
          SECTION VI — GALLERY (THE PLATE ARCHIVE)
          ======================================================== */}
      <section
        id="gallery"
        aria-labelledby="gallery-heading"
        className="archival-section relative z-10 py-24 sm:py-28 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-[1200px] mx-auto">
          <SectionHeader
            id={galleryMeta.id}
            roman={galleryMeta.roman}
            title={galleryMeta.title}
            subtitle={galleryMeta.subtitle}
            reducedEffects={reducedEffects}
          />

          <div
            data-testid="gallery-folders-grid"
            className="max-w-[940px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {CONTENT.galleryFolders.map((folder, idx) => {
              const coverPlate = folder.plates[0];
              const isArch = !folder.isTilted;
              return (
                <RevealBlock
                  key={folder.id}
                  reducedEffects={reducedEffects}
                  delayMs={idx * 55}
                >
                  <button
                    type="button"
                    data-cursor="inspect"
                    onClick={() => onOpenFolder(folder, 0)}
                    aria-label={`Open ${folder.archiveLabel}: ${folder.title} (${folder.plates.length} plates)`}
                    className="quiet-card gold-sweep-card w-full h-full text-left p-3.5 sm:p-4 flex flex-col justify-between cursor-pointer group"
                  >
                    <div>
                      {/* Dynamic Archive Label + Plate Count */}
                      <div className="flex items-center justify-between gap-2 mb-2.5 font-mono-meta text-[9.5px] uppercase tracking-[0.18em]">
                        <span className="text-[#E8A872]">
                          {folder.archiveLabel}
                        </span>
                        <span className="text-[#BFA59B] tabular-nums">
                          {folder.plates.length} Plates
                        </span>
                      </div>

                      {/* Roman Arch Cover on Folders I–V; Slightly Tilted Rectangular Frame on Folder VI */}
                      <div
                        className={
                          folder.isTilted
                            ? "py-1 transition-transform duration-300 -rotate-[1.4deg] group-hover:rotate-0"
                            : ""
                        }
                      >
                        <ArchivalImage
                          src={coverPlate.src}
                          alt={`${folder.title} — ${coverPlate.title}`}
                          plateLabel={folder.archiveLabel}
                          title={folder.title}
                          aspectClass={isArch ? "aspect-[4/3.1]" : "aspect-[4/2.9]"}
                          roundedClass={isArch ? "rounded-t-full" : ""}
                          compact
                        />
                      </div>
                    </div>

                    <div className="mt-3.5 pt-3 border-t border-[#E8A872]/18 flex items-end justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="font-cinzel text-[13.5px] sm:text-[14px] font-semibold text-[#F5CCA0] tracking-[0.03em] leading-snug">
                          {folder.title}
                        </h3>
                        <p className="font-cormorant italic text-[15px] text-[#E8A872]/90 leading-snug">
                          {folder.subtitle}
                        </p>
                      </div>
                      <span className="font-mono-meta text-[9.5px] uppercase tracking-[0.14em] text-[#FAD4AE] shrink-0">
                        Open ↗
                      </span>
                    </div>
                  </button>
                </RevealBlock>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION VII — REFLECTIONS (THE SYNTHESIS)
          ======================================================== */}
      <section
        id="reflections"
        aria-labelledby="reflections-heading"
        className="archival-section relative z-10 py-24 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#100408]/72 border-y border-[#E8A872]/14"
      >
        <div className="max-w-[1200px] mx-auto">
          <SectionHeader
            id={reflectionsMeta.id}
            roman={reflectionsMeta.roman}
            title={reflectionsMeta.title}
            subtitle={reflectionsMeta.subtitle}
            reducedEffects={reducedEffects}
          />

          {/* Centerpiece Statement (.imperial-centerpiece, word-by-word illumination) */}
          <IlluminatedQuote
            quote={CONTENT.reflections.statement}
            reducedEffects={reducedEffects}
          />

          {/* Balanced Equal Two-Column .quiet-card Grid (6/6) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-7 items-stretch">
            {/* Left (Equal Half): Key Takeaways (4 numbered bullets) */}
            <RevealBlock
              reducedEffects={reducedEffects}
              delayMs={50}
              className="h-full"
            >
              <div className="quiet-card p-6 sm:p-7 h-full">
                <h3 className="font-cinzel text-sm sm:text-base uppercase tracking-[0.18em] text-[#F4CCA1] pb-3.5 border-b border-[#E8A872]/18">
                  Key Takeaways
                </h3>
                <ol className="mt-5 space-y-3.5">
                  {CONTENT.reflections.takeaways.map((point, idx) => (
                    <li
                      key={point}
                      className="flex items-baseline gap-4 text-[15px] sm:text-[15.5px] text-[#DDD0C6] leading-relaxed"
                    >
                      <span className="font-mono-meta text-xs text-[#E8A872] tabular-nums shrink-0">
                        0{idx + 1}.
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </RevealBlock>

            {/* Right (Equal Half): Journal Lines */}
            <RevealBlock
              reducedEffects={reducedEffects}
              delayMs={110}
              className="h-full"
            >
              <div className="quiet-card p-6 sm:p-7 h-full flex flex-col justify-between">
                <div>
                  <h3 className="font-cinzel text-sm sm:text-base uppercase tracking-[0.18em] text-[#F4CCA1] pb-3.5 border-b border-[#E8A872]/18">
                    Journal Lines
                  </h3>
                  <div className="mt-5 space-y-4">
                    {CONTENT.reflections.journalLines.map((line, idx) => (
                      <RevealBlock
                        key={line}
                        reducedEffects={reducedEffects}
                        delayMs={150 + idx * 90}
                      >
                        <blockquote
                          className={`py-1 pl-4 border-l border-[#E8A872]/35 ${
                            idx > 0 ? "mt-3" : ""
                          }`}
                        >
                          <p className="font-cormorant italic font-medium text-[1.28rem] sm:text-[1.42rem] text-[#FAD4AE] leading-[1.45]">
                            “{line}”
                          </p>
                        </blockquote>
                      </RevealBlock>
                    ))}
                  </div>
                </div>
                <p className="mt-6 pt-3.5 border-t border-[#E8A872]/14 font-mono-meta text-[10px] uppercase tracking-[0.2em] text-[#C2ACA1]">
                  Recorded · November 25, 2026
                </p>
              </div>
            </RevealBlock>
          </div>

          {/* Acknowledgments (Single clean top-bordered strip) */}
          <RevealBlock reducedEffects={reducedEffects} delayMs={150}>
            <div className="mt-12 pt-6 border-t border-[#E8A872]/25">
              <p className="font-mono-meta text-[10px] uppercase tracking-[0.22em] text-[#E8A872] mb-2">
                Acknowledgments
              </p>
              <p className="text-sm sm:text-[15px] text-[#BFA59B] leading-relaxed">
                {CONTENT.reflections.acknowledgments}
              </p>
            </div>
          </RevealBlock>
        </div>
      </section>
    </>
  );
}
