import { CONTENT, type CompanyFolio, type GalleryFolder } from "../data/content";

export const ARCHIVE_ENTRY_CONFIRMED_KEY = "expedition_archive_entry_confirmed";

export interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
  website: string; // honeypot
}

export interface ContactValidationResult {
  valid: boolean;
  isBotTrap: boolean;
  errors: Partial<Record<"name" | "email" | "subject" | "message", string>>;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactForm(
  values: ContactFormValues
): ContactValidationResult {
  if (values.website.trim().length > 0) {
    return { valid: false, isBotTrap: true, errors: {} };
  }

  const errors: Partial<Record<"name" | "email" | "subject" | "message", string>> = {};

  if (values.name.trim().length < 2) {
    errors.name = "Please enter your full name.";
  }

  if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  if (values.subject.trim().length < 2) {
    errors.subject = "Please enter a brief subject.";
  }

  if (values.message.trim().length < 10) {
    errors.message = "Message must be at least 10 characters.";
  }

  return {
    valid: Object.keys(errors).length === 0,
    isBotTrap: false,
    errors,
  };
}

export function getNextFolioIndex(currentIndex: number, total: number): number {
  if (total <= 0) return 0;
  return (currentIndex + 1) % total;
}

export function getPrevFolioIndex(currentIndex: number, total: number): number {
  if (total <= 0) return 0;
  return (currentIndex - 1 + total) % total;
}

export function findFolioIndexById(
  companies: readonly CompanyFolio[],
  companyId: string
): number {
  const idx = companies.findIndex((c) => c.id === companyId);
  return idx >= 0 ? idx : 0;
}

export function findGalleryFolderById(
  folders: readonly GalleryFolder[],
  folderId: string
): GalleryFolder | undefined {
  return folders.find((f) => f.id === folderId);
}

export function resolveCompanyJournalTarget(company: CompanyFolio): {
  folderId: string;
  plateIndex: number;
} {
  const fieldNotes = findGalleryFolderById(CONTENT.galleryFolders, "field-notes");
  const maxIndex = fieldNotes ? Math.max(0, fieldNotes.plates.length - 1) : 0;
  return {
    folderId: "field-notes",
    plateIndex: Math.min(Math.max(0, company.journalPlateIndex), maxIndex),
  };
}

export function clampZoom(zoom: number, min = 100, max = 200): number {
  return Math.min(max, Math.max(min, zoom));
}
