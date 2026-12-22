import { CONTENT, SECTIONS, type CompanyFolio } from "../data/content";
import { getNextFolioIndex, getPrevFolioIndex } from "../utils/archive";
import { FiligreeCorners, SectionHeader } from "./Ornaments";

interface CompanyFoliosProps {
  activeIndex: number;
  expandAll: boolean;
  reducedEffects: boolean;
  onSelectIndex: (index: number) => void;
  onToggleExpandAll: () => void;
  onOpenJournalPage: (company: CompanyFolio) => void;
  onOpenCompanyPhotos: (company: CompanyFolio) => void;
}

interface FolioBookSpreadProps {
  company: CompanyFolio;
  index: number;
  total: number;
  showNavControls: boolean;
  onPrev: () => void;
  onNext: () => void;
  onOpenJournalPage: (company: CompanyFolio) => void;
  onOpenCompanyPhotos: (company: CompanyFolio) => void;
}

function FolioBookSpread({
  company,
  index,
  total,
  showNavControls,
  onPrev,
  onNext,
  onOpenJournalPage,
  onOpenCompanyPhotos,
}: FolioBookSpreadProps) {
  return (
    <div className="open-book-binding mx-auto w-full max-w-[1080px]">
      {/* Crimson Silk Ribbon Bookmark centered at top spine on desktop */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute top-0 left-1/2 -translate-x-1/2 z-20 pointer-events-none"
      >
        <svg width="24" height="58" viewBox="0 0 24 58" fill="none">
          <path
            d="M2 0H22V54L12 45L2 54V0Z"
            fill="#7D1025"
            stroke="#E8A872"
            strokeOpacity="0.65"
            strokeWidth="0.9"
          />
          <line
            x1="12"
            y1="0"
            x2="12"
            y2="42"
            stroke="#FAD4AE"
            strokeOpacity="0.35"
            strokeWidth="0.7"
          />
        </svg>
      </div>

      {/* Antique Parchment Two-Page Spread */}
      <article
        key={company.id}
        className="open-book-spread book-page-turn relative grid grid-cols-1 lg:grid-cols-2"
      >
        {/* Subtle Center Book Spine Gutter Shadow (Desktop) */}
        <div
          aria-hidden="true"
          className="hidden lg:block pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-10 z-10"
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, rgba(44, 18, 22, 0.08) 42%, rgba(44, 18, 22, 0.16) 50%, rgba(44, 18, 22, 0.08) 58%, transparent 100%)",
          }}
        />

        {/* LEFT PAGE */}
        <div className="open-book-page-left p-6 sm:p-8 lg:p-9 lg:pr-11 flex flex-col justify-between">
          <div>
            {/* Lapis-blue folio/time/founded header + oxblood sector */}
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5 border-b border-[#5C0B1B]/22">
              <p className="font-mono-meta text-[10px] uppercase tracking-[0.12em] text-[#273866] font-medium">
                {company.folioLabel} · {company.time} · {company.founded}
              </p>
              <span className="font-mono-meta text-[10px] uppercase tracking-[0.12em] text-[#5C0B1B] font-medium">
                {company.sector}
              </span>
            </div>

            {/* Company Title & Optional Subtitle / Also */}
            <h3 className="mt-5 font-cinzel text-xl sm:text-[1.6rem] font-semibold text-[#5C0B1B] tracking-[0.02em] leading-tight">
              {company.name}
            </h3>
            {company.subtitle && (
              <p className="font-cormorant text-[1.15rem] italic text-[#5C0B1B]/85 mt-1 leading-snug">
                {company.subtitle}
              </p>
            )}
            {company.alsoKnownAs && (
              <p className="font-mono-meta text-[10px] uppercase tracking-[0.12em] text-[#273866] mt-1.5">
                Also: {company.alsoKnownAs}
              </p>
            )}

            {/* Address */}
            <p className="mt-2 font-mono-meta text-[11px] text-[#241015]/72">
              {company.address}
            </p>

            {/* Caveat Lapis-Blue Handwritten Margin Field Note (with bespoke quill nib SVG) */}
            <p className="mt-4 flex items-center gap-2 font-hand text-[1.25rem] sm:text-[1.35rem] leading-snug text-[#273866]">
              <svg
                width="15"
                height="15"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
                className="shrink-0 opacity-80"
              >
                <path
                  d="M13.5 2.5C9.5 3 6.2 5.4 4.2 9.4L2.5 13.5L6.6 11.8C10.6 9.8 13 6.5 13.5 2.5Z"
                  stroke="#273866"
                  strokeWidth="1.2"
                  strokeLinejoin="round"
                />
                <path d="M5.2 10.8L9.6 6.4" stroke="#273866" strokeWidth="1" />
              </svg>
              <span>{company.fieldNote.replace(/^✎\s*/, "")}</span>
            </p>

            {/* Concise Description */}
            <p className="mt-4 text-[15px] sm:text-[15.5px] leading-[1.74] text-[#241015]/92">
              {company.description}
            </p>

            {/* Optional Founded Note / Speakers */}
            {company.speakers && (
              <p className="mt-3.5 text-[13.5px] text-[#241015]/80">
                <span className="font-mono-meta text-[10px] uppercase tracking-[0.14em] text-[#5C0B1B] mr-1.5">
                  Speakers:
                </span>{" "}
                {company.speakers}
              </p>
            )}
            {company.foundedNote && (
              <p className="mt-3.5 text-[13.5px] text-[#241015]/80">
                <span className="font-mono-meta text-[10px] uppercase tracking-[0.14em] text-[#5C0B1B] mr-1.5">
                  Origin:
                </span>{" "}
                {company.foundedNote}
              </p>
            )}

            {/* Double-Ruled Oxblood Takeaway Box */}
            <div className="book-takeaway-box mt-6">
              <div className="book-takeaway-box-inner">
                <p className="font-cormorant italic text-[1.3rem] sm:text-[1.45rem] font-semibold leading-snug text-[#5C0B1B]">
                  “{company.takeaway}”
                </p>
              </div>
            </div>
          </div>

          {/* Tech Seen (Oxblood-outlined labels on parchment) */}
          <div className="mt-6 pt-4 border-t border-[#5C0B1B]/18">
            <p className="font-mono-meta text-[10px] uppercase tracking-[0.14em] text-[#273866] mb-2.5">
              Tech Seen
            </p>
            <div className="flex flex-wrap gap-2">
              {company.techSeen.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 border border-[#5C0B1B]/40 font-mono-meta text-[10px] uppercase tracking-[0.08em] text-[#5C0B1B] bg-[#5C0B1B]/[0.035]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT PAGE */}
        <div className="open-book-page-right p-6 sm:p-8 lg:p-9 lg:pl-11 border-t lg:border-t-0 border-[#5C0B1B]/22 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 pb-3.5 border-b border-[#5C0B1B]/22">
              <h4 className="font-cinzel text-sm font-semibold uppercase tracking-[0.14em] text-[#5C0B1B]">
                Field Notes
              </h4>
              <span className="font-mono-meta text-[10px] uppercase tracking-[0.12em] text-[#273866] tabular-nums">
                Page {index + 1} of {total}
              </span>
            </div>

            {/* Observed */}
            <div className="mt-6">
              <p className="font-mono-meta text-[10px] uppercase tracking-[0.16em] text-[#5C0B1B] font-medium mb-2.5">
                Observed
              </p>
              <ul className="space-y-2.5 text-[15px] leading-[1.68] text-[#241015]/92">
                {company.observed.map((obs) => (
                  <li key={obs} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2.5 w-1.5 h-1.5 rotate-45 bg-[#5C0B1B] shrink-0"
                    />
                    <span>{obs}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Learned */}
            <div className="mt-7">
              <p className="font-mono-meta text-[10px] uppercase tracking-[0.16em] text-[#273866] font-medium mb-2.5">
                Learned
              </p>
              <ul className="space-y-2.5 text-[15px] leading-[1.68] text-[#241015]/92">
                {company.learned.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2.5 w-1.5 h-1.5 rotate-45 bg-[#273866] shrink-0"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Evidence Buttons + Sequential Prev/Next */}
          <div className="mt-7 pt-4 border-t border-[#5C0B1B]/22 space-y-4">
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                data-cursor="inspect"
                onClick={() => onOpenJournalPage(company)}
                className="min-h-[44px] px-4 py-2 border border-[#5C0B1B] text-[#5C0B1B] hover:bg-[#5C0B1B] hover:text-[#F5EDE0] transition-colors font-mono-meta text-[11px] uppercase tracking-[0.15em] cursor-pointer"
              >
                Journal Page ↗
              </button>
              <button
                type="button"
                data-cursor="inspect"
                onClick={() => onOpenCompanyPhotos(company)}
                className="min-h-[44px] px-4 py-2 border border-[#273866] text-[#273866] hover:bg-[#273866] hover:text-[#F5EDE0] transition-colors font-mono-meta text-[11px] uppercase tracking-[0.15em] cursor-pointer"
              >
                Photos ↗
              </button>
            </div>

            {showNavControls && (
              <div className="flex items-center justify-between gap-3 pt-2 border-t border-[#5C0B1B]/14">
                <button
                  type="button"
                  onClick={onPrev}
                  className="group min-h-[44px] px-3 py-2 inline-flex items-center gap-1.5 font-cinzel text-xs uppercase tracking-[0.14em] text-[#5C0B1B] hover:text-[#99142E] transition-colors cursor-pointer"
                >
                  <span
                    aria-hidden="true"
                    className="inline-block transition-transform duration-200 group-hover:-translate-x-1"
                  >
                    ←
                  </span>
                  Prev
                </button>
                <span className="font-mono-meta text-[10px] uppercase tracking-[0.18em] text-[#241015]/60">
                  {company.folioLabel}
                </span>
                <button
                  type="button"
                  onClick={onNext}
                  className="group min-h-[44px] px-3 py-2 inline-flex items-center gap-1.5 font-cinzel text-xs uppercase tracking-[0.14em] text-[#5C0B1B] hover:text-[#99142E] transition-colors cursor-pointer"
                >
                  Next
                  <span
                    aria-hidden="true"
                    className="inline-block transition-transform duration-200 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </button>
              </div>
            )}
          </div>
        </div>
      </article>
    </div>
  );
}

export function CompanyFolios({
  activeIndex,
  expandAll,
  reducedEffects,
  onSelectIndex,
  onToggleExpandAll,
  onOpenJournalPage,
  onOpenCompanyPhotos,
}: CompanyFoliosProps) {
  const companies = CONTENT.companies;
  const activeCompany = companies[activeIndex] ?? companies[0];
  const meta = SECTIONS[4];

  const handleRowActivate = (index: number) => {
    onSelectIndex(index);
    const el = document.getElementById("companies");
    if (el) {
      el.scrollIntoView({ behavior: reducedEffects ? "auto" : "smooth", block: "start" });
    }
  };

  return (
    <section
      id="companies"
      aria-labelledby="companies-heading"
      className="archival-section companies-oxblood-section relative z-10 py-24 sm:py-28 px-4 sm:px-6 lg:px-8 border-y border-[#E8A872]/18"
    >
      <div className="max-w-[1220px] mx-auto">
        <SectionHeader
          id={meta.id}
          roman={meta.roman}
          title={meta.title}
          subtitle={meta.subtitle}
          reducedEffects={reducedEffects}
          rightSlot={
            <button
              type="button"
              onClick={onToggleExpandAll}
              aria-pressed={expandAll}
              className="min-h-[44px] px-4 py-2 border border-[#E8A872]/55 bg-[#19040A]/90 font-mono-meta text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-[#FAD4AE] hover:bg-[#6E0D20] hover:border-[#FAD4AE] transition-colors whitespace-nowrap cursor-pointer"
            >
              {expandAll ? "Single Folio" : "Expand All"}
            </button>
          }
        />

        {/* Centerpiece Chamber Frame (.imperial-frame + FiligreeCorners) */}
        <div className="imperial-frame screen-folio-single">
          <div className="imperial-frame-inner p-4 sm:p-7 lg:p-9">
            <FiligreeCorners />

            {/* Top 4-Column Gold-Ruled Tab Bar (I–IV) with Arrow Key Navigation */}
            {!expandAll && (
              <div
                role="tablist"
                aria-label="Company Folios"
                onKeyDown={(e) => {
                  if (e.key === "ArrowRight") {
                    e.preventDefault();
                    onSelectIndex(getNextFolioIndex(activeIndex, companies.length));
                  } else if (e.key === "ArrowLeft") {
                    e.preventDefault();
                    onSelectIndex(getPrevFolioIndex(activeIndex, companies.length));
                  }
                }}
                className="grid grid-cols-2 lg:grid-cols-4 border border-[#E8A872]/45 mb-7"
              >
                {companies.map((comp, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={comp.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => onSelectIndex(idx)}
                      className={`relative min-h-[54px] px-3 sm:px-4 py-3 text-left border-b lg:border-b-0 border-r border-[#E8A872]/30 last:border-r-0 transition-colors duration-200 cursor-pointer ${
                        isActive
                          ? "bg-[#6E0D20] text-[#F7EFE6]"
                          : "bg-[#120408]/80 text-[#BFA59B] hover:bg-[#230610] hover:text-[#F7EFE6]"
                      }`}
                    >
                      <span
                        className={`block font-mono-meta text-[10px] font-semibold tracking-[0.14em] ${
                          isActive ? "text-[#FAD4AE]" : "text-[#E8A872]/75"
                        }`}
                      >
                        {comp.roman}
                      </span>
                      <span className="block font-cinzel text-xs sm:text-[13px] font-medium tracking-[0.05em] mt-0.5 truncate">
                        {comp.shortName}
                      </span>
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-0 bottom-0 h-[2px]"
                          style={{
                            background:
                              "linear-gradient(90deg, transparent, #FAD4AE, transparent)",
                          }}
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            )}

            {/* Open-Book Journal Spread (Single or Expanded All) */}
            {expandAll ? (
              <div className="space-y-10">
                {companies.map((comp, idx) => (
                  <FolioBookSpread
                    key={comp.id}
                    company={comp}
                    index={idx}
                    total={companies.length}
                    showNavControls={false}
                    onPrev={() => {}}
                    onNext={() => {}}
                    onOpenJournalPage={onOpenJournalPage}
                    onOpenCompanyPhotos={onOpenCompanyPhotos}
                  />
                ))}
              </div>
            ) : (
              <FolioBookSpread
                company={activeCompany}
                index={activeIndex}
                total={companies.length}
                showNavControls
                onPrev={() =>
                  onSelectIndex(getPrevFolioIndex(activeIndex, companies.length))
                }
                onNext={() =>
                  onSelectIndex(getNextFolioIndex(activeIndex, companies.length))
                }
                onOpenJournalPage={onOpenJournalPage}
                onOpenCompanyPhotos={onOpenCompanyPhotos}
              />
            )}
          </div>
        </div>

        {/* Print-Only Complete Four Folios (.print-folio-all) */}
        <div className="print-folio-all">
          {companies.map((comp) => (
            <div key={`print-${comp.id}`} className="print-folio-card">
              <p className="font-mono-meta text-[9pt] uppercase tracking-wider">
                {comp.folioLabel} · {comp.time} · {comp.founded} · {comp.sector}
              </p>
              <h3 className="font-cinzel text-[14pt] font-bold mt-1">
                {comp.name}
              </h3>
              <p className="text-[9.5pt] mt-0.5">{comp.address}</p>
              <p className="text-[10pt] mt-2">{comp.description}</p>
              <p className="font-cormorant italic font-bold text-[12pt] mt-2">
                “{comp.takeaway}”
              </p>
              <div className="mt-2 grid grid-cols-2 gap-4 text-[9.5pt]">
                <div>
                  <strong>Observed:</strong>
                  <ul className="list-disc ml-4 mt-1">
                    {comp.observed.map((o) => (
                      <li key={o}>{o}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <strong>Learned:</strong>
                  <ul className="list-disc ml-4 mt-1">
                    {comp.learned.map((l) => (
                      <li key={l}>{l}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Comparison Ledger (Below the Chamber) */}
        <div className="mt-12">
          <div className="flex items-baseline justify-between gap-4 mb-4">
            <h3 className="font-cinzel text-sm sm:text-base uppercase tracking-[0.18em] text-[#F5CCA0]">
              Comparison Ledger
            </h3>
            <span className="font-mono-meta text-[10px] uppercase tracking-[0.18em] text-[#BFA59B]">
              Select any institution to open its folio
            </span>
          </div>

          {/* Desktop Table */}
          <div className="quiet-card hidden md:block overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E8A872]/30 font-mono-meta text-[10px] uppercase tracking-[0.18em] text-[#E8A872]">
                  <th className="py-3.5 px-5 font-medium">Company</th>
                  <th className="py-3.5 px-4 font-medium">Sector</th>
                  <th className="py-3.5 px-4 font-medium">Founded</th>
                  <th className="py-3.5 px-4 font-medium">Tech Seen</th>
                  <th className="py-3.5 px-5 font-medium">Key Lesson</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8A872]/14 text-sm">
                {companies.map((comp, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <tr
                      key={comp.id}
                      tabIndex={0}
                      role="button"
                      aria-label={`Open Folio ${comp.roman}: ${comp.name}`}
                      onClick={() => handleRowActivate(idx)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          handleRowActivate(idx);
                        }
                      }}
                      className={`cursor-pointer transition-colors ${
                        isActive
                          ? "bg-[#5C0B1B]/40 text-[#F5EDE4]"
                          : "hover:bg-[#230610]/70 text-[#DDD0C6]"
                      }`}
                    >
                      <td
                        className={`py-4 px-5 font-cinzel font-semibold text-[#F4CCA1] whitespace-nowrap border-l-2 ${
                          isActive ? "border-[#FAD4AE]" : "border-transparent"
                        }`}
                      >
                        <span className="text-[#E8A872] mr-2">{comp.roman}.</span>{" "}
                        {comp.shortName}
                      </td>
                      <td className="py-4 px-4 text-[#BFA59B] whitespace-nowrap">
                        {comp.sector}
                      </td>
                      <td className="py-3.5 px-4 font-mono-meta text-[11px] text-[#E8A872]/90 whitespace-nowrap tabular-nums">
                        {comp.founded}
                      </td>
                      <td className="py-3.5 px-4 text-[13px] text-[#BFA59B]">
                        {comp.techSeen.join(" · ")}
                      </td>
                      <td className="py-3.5 px-5 text-[13px] leading-relaxed text-[#F7EFE6]">
                        {comp.keyLessonShort}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Mobile Stacked Clickable Cards */}
          <div className="md:hidden space-y-3">
            {companies.map((comp, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={`mob-${comp.id}`}
                  type="button"
                  onClick={() => handleRowActivate(idx)}
                  className={`quiet-card w-full text-left p-4 block cursor-pointer ${
                    isActive ? "border-[#FAD4AE]/70 bg-[#6E0D20]/30" : ""
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-sans-body text-sm font-semibold text-[#F5CCA0]">
                      {comp.roman}. {comp.name}
                    </span>
                    <span className="font-mono-meta text-[10px] text-[#E8A872] shrink-0">
                      {comp.founded}
                    </span>
                  </div>
                  <p className="font-mono-meta text-[10px] uppercase tracking-[0.14em] text-[#BFA59B] mt-1">
                    {comp.sector} · {comp.techSeen.slice(0, 3).join(" · ")}
                  </p>
                  <p className="text-sm leading-relaxed text-[#F7EFE6] mt-2">
                    {comp.keyLessonShort}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
