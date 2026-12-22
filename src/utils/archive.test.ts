import test from "node:test";
import assert from "node:assert/strict";
import { CONTENT, SECTIONS } from "../data/content";
import {
  clampZoom,
  findFolioIndexById,
  findGalleryFolderById,
  getNextFolioIndex,
  getPrevFolioIndex,
  resolveCompanyJournalTarget,
  validateContactForm,
} from "./archive";

test("section order and naming match the 8-section specification", () => {
  assert.equal(SECTIONS.length, 8);
  assert.deepEqual(
    SECTIONS.map((s) => s.id),
    [
      "introduction",
      "about",
      "credentials",
      "expedition",
      "companies",
      "gallery",
      "reflections",
      "contact",
    ]
  );
  assert.deepEqual(
    SECTIONS.map((s) => s.roman),
    ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"]
  );
});

test("tech stack has exact 15 technologies and excludes TypeScript and PostgreSQL", () => {
  assert.equal(CONTENT.techStack.length, 15);
  const names = CONTENT.techStack.map((t) => t.name.toLowerCase());
  assert.equal(names.includes("typescript"), false);
  assert.equal(names.includes("postgresql"), false);
  assert.equal(names.includes("cisco networking"), true);
  assert.equal(names.includes("react native"), true);
});

test("socials exclude LinkedIn and contain Facebook, GitHub, Instagram", () => {
  const ids = CONTENT.profile.contact.socials.map((s) => s.id);
  assert.deepEqual(ids, ["facebook", "github", "instagram"]);
});

test("contact form routes submissions to the owner's FormSubmit endpoint", () => {
  assert.equal(
    CONTENT.profile.contact.formEndpoint,
    "https://formsubmit.co/anniegencianos@gmail.com"
  );
});

test("companies and gallery folders cross-link cleanly", () => {
  assert.equal(CONTENT.companies.length, 4);
  assert.equal(CONTENT.galleryFolders.length, 6);

  CONTENT.companies.forEach((company, idx) => {
    const photosFolder = findGalleryFolderById(
      CONTENT.galleryFolders,
      company.galleryFolderId
    );
    assert.ok(photosFolder, `Missing gallery folder for ${company.id}`);

    const journalTarget = resolveCompanyJournalTarget(company);
    assert.equal(journalTarget.folderId, "field-notes");
    assert.equal(journalTarget.plateIndex, idx);
  });
});

test("folio sequential navigation wraps cleanly", () => {
  assert.equal(getNextFolioIndex(0, 4), 1);
  assert.equal(getNextFolioIndex(3, 4), 0);
  assert.equal(getPrevFolioIndex(0, 4), 3);
  assert.equal(getPrevFolioIndex(2, 4), 1);
  assert.equal(findFolioIndexById(CONTENT.companies, "central-911"), 2);
  assert.equal(findFolioIndexById(CONTENT.companies, "unknown"), 0);
});

test("contact form validation enforces required fields, valid email, min message length, and honeypot", () => {
  const emptyRes = validateContactForm({
    name: "",
    email: "not-an-email",
    subject: "",
    message: "short",
    website: "",
  });
  assert.equal(emptyRes.valid, false);
  assert.equal(emptyRes.isBotTrap, false);
  assert.ok(emptyRes.errors.name);
  assert.ok(emptyRes.errors.email);
  assert.ok(emptyRes.errors.subject);
  assert.ok(emptyRes.errors.message);

  const botRes = validateContactForm({
    name: "Spam Bot",
    email: "bot@example.com",
    subject: "Offer",
    message: "This is a bot message longer than 10 chars",
    website: "https://spam.invalid",
  });
  assert.equal(botRes.valid, false);
  assert.equal(botRes.isBotTrap, true);

  const validRes = validateContactForm({
    name: "Jeffrey Oñas",
    email: "jeffrey@hcdc.edu.ph",
    subject: "ADV 103 Portfolio Review",
    message: "Excellent archive presentation of the Davao educational tour.",
    website: "",
  });
  assert.equal(validRes.valid, true);
  assert.deepEqual(validRes.errors, {});
});

test("zoom clamping keeps values within the supported range", () => {
  assert.equal(clampZoom(75), 100);
  assert.equal(clampZoom(150), 150);
  assert.equal(clampZoom(250), 200);
});
