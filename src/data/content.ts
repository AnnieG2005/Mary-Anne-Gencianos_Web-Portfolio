export interface SectionMeta {
  id: string;
  roman: string;
  navLabel: string;
  title: string;
  subtitle: string;
}

export interface EducationItem {
  roman: string;
  level: string;
  institution: string;
  period: string;
  verifyNote?: string;
}

export interface ValueItem {
  id: "precision" | "curiosity" | "craft";
  title: string;
  description: string;
}

export interface TechItem {
  id: string;
  name: string;
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
  fileUrl: string;
  previewUrl: string;
  note: string;
  isPdf?: boolean;
}

export interface ItineraryStop {
  id: string;
  time: string;
  title: string;
  companyId?: string;
}

export interface MapPin {
  companyId: string;
  roman: string;
  label: string;
  district: string;
  x: number;
  y: number;
}

export interface CompanyFolio {
  id: string;
  roman: string;
  folioLabel: string;
  name: string;
  shortName: string;
  subtitle?: string;
  alsoKnownAs?: string;
  time: string;
  founded: string;
  sector: string;
  address: string;
  fieldNote: string;
  speakers?: string;
  foundedNote?: string;
  description: string;
  observed: string[];
  learned: string[];
  takeaway: string;
  keyLessonShort: string;
  techSeen: string[];
  galleryFolderId: string;
  journalPlateIndex: number;
}

export interface GalleryPlate {
  id: string;
  plateNumber: string;
  title: string;
  caption: string;
  src: string;
}

export interface GalleryFolder {
  id: string;
  archiveLabel: string;
  title: string;
  subtitle: string;
  isTilted?: boolean;
  plates: GalleryPlate[];
}

export interface SocialLink {
  id: "facebook" | "github" | "instagram";
  label: string;
  handle: string;
  url: string;
}

export const SECTIONS: SectionMeta[] = [
  { id: "introduction", roman: "I", navLabel: "Intro", title: "Introduction", subtitle: "Frontispiece" },
  { id: "about", roman: "II", navLabel: "About", title: "About Me", subtitle: "The Preface" },
  { id: "credentials", roman: "III", navLabel: "Toolkit", title: "Credentials & Toolkit", subtitle: "The Arsenal & Credentials" },
  { id: "expedition", roman: "IV", navLabel: "Itinerary", title: "The Expedition", subtitle: "The Itinerary" },
  { id: "companies", roman: "V", navLabel: "Folios", title: "Companies Visited", subtitle: "The Four Folios" },
  { id: "gallery", roman: "VI", navLabel: "Gallery", title: "Gallery", subtitle: "The Plate Archive" },
  { id: "reflections", roman: "VII", navLabel: "Synthesis", title: "Reflections", subtitle: "The Synthesis" },
  { id: "contact", roman: "VIII", navLabel: "Contact", title: "Contact", subtitle: "Get in Touch" },
];

export const CONTENT = {
  archiveTitle: "The Expedition Archive",
  courseBadge: "ADV 103 · BSIT",
  heroStripLeft: "I · FRONTISPIECE · DAVAO CITY, PH · EDUCATIONAL TOUR 2026",
  heroStripRight: "ADV 103 · CET-BSIT",
  tickerItems: [
    "EDUCATIONAL TOUR 2026",
    "FOUR INSTITUTIONS",
    "SOFTWARE",
    "EMERGENCY RESPONSE",
    "PUBLIC SAFETY",
    "TIMELESS CRAFT",
  ],
  profile: {
    monogram: "M·B·G",
    firstNameLines: ["MARY", "ANNE"],
    lastName: "Gencianos",
    fullName: "Mary Anne Gencianos",
    identityTitle: "Renaissance Technologist",
    role: "BS Information Technology · Holy Cross of Davao College",
    coverLine: "ADV 103 · CET-BSIT · Instructor: Jeffrey Oñas",
    tagline: "Four Davao institutions where technology serves people.",
    portraitUrl: "/public/assets/profile-web.jpg",
    quickFacts: [
      "BSIT · 3RD YEAR",
      "HCDC · DAVAO CITY",
      "FULL-STACK + NETWORKING",
      "CCNA PATH",
    ],
    focusAreas: [
      "Full-stack web development",
      "Network engineering (Cisco CCNA)",
      "AI-assisted software engineering",
    ],
    bio: "I am a third-year BSIT student based in Davao City and an aspiring network engineer. My experience includes full-stack web and mobile development along with clean UI/UX design, though my main goal is to build a career in computer networking. I am currently working toward my CCNA as I continue to learn, grow, and see how reliable networks and simple design can solve real everyday problems.",
    education: [
      {
        roman: "I.",
        level: "BS in Information Technology",
        institution: "Holy Cross of Davao College, Davao City",
        period: "2023 – Present",
      },
      {
        roman: "II.",
        level: "Senior High School",
        institution: "Bernardo D. Carpio NHS, ICT-CSS",
        period: "2019 – 2024",
      },
      {
        roman: "III.",
        level: "Junior High School",
        institution: "Bernardo D. Carpio National High School,",
        period: "2014 – 2019",
      },
    ] as EducationItem[],
    epigraph: {
      quote: "We are called dreamers, yet we are the ones who don't sleep.",
      attribution: "Mary Anne Gencianos",
    },
    values: [
      {
        id: "precision",
        title: "Precision",
        description: "Plan first. Verify every detail.",
      },
      {
        id: "curiosity",
        title: "Curiosity",
        description: "Study real systems beyond class.",
      },
      {
        id: "craft",
        title: "Craft",
        description: "Build tools meant to endure.",
      },
    ] as ValueItem[],
    contact: {
      intro: "For more inquiries, project collaborations, or other matters, please use the form below.",
      email: "anniegencianos@gmail.com",
      mobile: "+63 9974804215",
      mobileHref: "tel:+639974804215",
      location: "Davao City, Philippines",
      formEndpoint: "https://formspree.io/f/xeakrwvl",
      socials: [
        {
          id: "facebook",
          label: "Facebook",
          handle: "facebook.com/maryannegencianos",
          url: "https://www.facebook.com/maryanne.gencianos",
        },
        {
          id: "github",
          label: "GitHub",
          handle: "github.com/maryannegencianos",
          url: "https://github.com/AnnieG2005",
        },
        {
          id: "instagram",
          label: "Instagram",
          handle: "instagram.com/maryannegencianos",
          url: "https://www.instagram.com/anita_maxwinnnnn?lqvp=MWowNWh0MDFtMTZ3MQ==",
        },
      ] as SocialLink[],
    },
  },
  techStack: [
    { id: "html5", name: "HTML5" },
    { id: "css3", name: "CSS3" },
    { id: "javascript", name: "JavaScript" },
    { id: "react", name: "React" },
    { id: "react-native", name: "React Native" },
    { id: "tailwind", name: "Tailwind CSS" },
    { id: "php", name: "PHP" },
    { id: "sql", name: "SQL" },
    { id: "mysql", name: "MySQL" },
    { id: "firebase", name: "Firebase" },
    { id: "java", name: "Java" },
    { id: "cpp", name: "C++" },
    { id: "figma", name: "Figma" },
    { id: "git-github", name: "Git & GitHub" },
    { id: "cisco", name: "Cisco Networking" },
  ] as TechItem[],
  certificates: [
    {
      id: "edu-tour",
      title: "Educational Tour in Davao",
      issuer: "World of Adventures Travel & Tours",
      date: "Nov 25, 2026",
      fileUrl: "/public/assets/eductour.jpg",
      previewUrl: "/public/assets/eductour.jpg",
      note: "Issued to Mary Anne B. Gencianos.",
      isPdf: false,
    },
    {
      id: "networking-basics",
      title: "Networking Basics",
      issuer: "Cisco Networking Academy",
      date: "May 17, 2026",
      //credentialId: "1dcec3e8-feab-40fb-978e-25b5ae6cd44c",
      fileUrl: "/public/assets/net.jpg",
      previewUrl: "/public/assets/net.jpg",
      note: "Issued under the name Annie Gencianos.",
      isPdf: true,
    },
  ] as CertificateItem[],
  honors: [] as { title: string; detail: string }[],
  expedition: {
    heading: "DAVAO DAY TOUR · NOVEMBER 25, 2026",
    organizer: "World of Adventures Travel & Tours",
    guide: "Ralph Mitchell V. Badayos (DOT-accredited)",
    objectives: [
      "Observe IT in real industry and civic operations",
      "Connect classroom fundamentals to production practice",
      "Explore career paths in software and infrastructure",
    ],
    itinerary: [
      { id: "assembly", time: "7:30 AM", title: "Assembly at HCDC campus" },
      { id: "jairosoft-stop", time: "9:00 AM", title: "Jairosoft, Inc.", companyId: "jairosoft" },
      { id: "lunch", time: "12:00 PM", title: "Lunch at Buffet 101, SM Lanang" },
      { id: "activesystems-stop", time: "2:00 PM", title: "ActiveSystems Software, Inc.", companyId: "activesystems" },
      { id: "central911-stop", time: "3:30 PM", title: "Davao City Central 911", companyId: "central-911" },
      { id: "psso-stop", time: "4:00 PM", title: "Public Safety & Security Office (PSSO)", companyId: "psso" },
      { id: "dropoff", time: "5:00 PM", title: "Drop-off at HCDC campus" },
    ] as ItineraryStop[],
    mapPins: [
      { companyId: "jairosoft", roman: "I", label: "Jairosoft", district: "Buhangin", x: 248, y: 84 },
      { companyId: "activesystems", roman: "II", label: "ActiveSystems", district: "J.P. Laurel Ave.", x: 220, y: 172 },
      { companyId: "central-911", roman: "III", label: "Central 911", district: "Daang Patnubay", x: 132, y: 266 },
      { companyId: "psso", roman: "IV", label: "PSSO", district: "Matina / Aquino St.", x: 102, y: 312 },
    ] as MapPin[],
  },
  companies: [
    {
      id: "jairosoft",
      roman: "I",
      folioLabel: "FOLIO I",
      name: "Jairosoft, Inc.",
      shortName: "Jairosoft",
      time: "9:00 AM",
      founded: "Est. 2017",
      sector: "Software R&D",
      address: "Buhangin, Davao City",
      fieldNote: "✎ PRD before code.",
      speakers: "Grace Garcia, CEO Ramon Aceniero, Ryan",
      description:
        "It is a research and software development company started in 2017 by its founder CEO Ramon Aseniero. It is an AI-first company that builds software, AI, and low-code/no-code solutions for businesses.",
      observed: [
        "R&D firm with offices in California, Hawaii, Cebu, and Mindanao",
        "Showcased Bubble, an AI-assisted full-stack no-code platform",
      ],
      learned: [
        "Plan first with a PRD; use AI as an assistant",
        "Keep a growth mindset and keep learning",
        "Stay in school and master fundamentals",
      ],
      takeaway: "Tech will keep changing, but skills last.",
      keyLessonShort: "Plan with a PRD; master fundamentals.",
      techSeen: ["Bubble", "AI tools", "Agile/Scrum", "TDD", "C#/.NET", "Azure"],
      galleryFolderId: "jairosoft",
      journalPlateIndex: 0,
    },
    {
      id: "activesystems",
      roman: "II",
      folioLabel: "FOLIO II",
      name: "ActiveSystems Software, Inc.",
      shortName: "ActiveSystems",
      time: "2:00 PM",
      founded: "Est. 2005",
      sector: "Business Software",
      address: "4F Landco Bldg., J.P. Laurel Ave., Davao City",
      fieldNote: "✎ Started from one inventory system.",
      description:
        "It is a Davao-based software and business consulting company started in 2005. Its main product is ActiveOne, for an accounting inventory. It serves clients nationwide with branches in Davao, General Santos, Cebu, Cagayan de Oro, and Iloilo. trusted by 1,500+ clients nationwide.",
      observed: [
        "Scaled nationwide by solving practical local business problems",
        "Delivers ActiveOne POS & accounting as a full service, not raw source code",
      ],
      learned: [
        "Enterprise software prioritizes scalable B2B architecture",
        "Design patterns and TDD are worth mastering early",
        "Next to study: AI harnesses, agentic loops, and graphs",
      ],
      takeaway: "Local problems, built well, can scale nationwide.",
      keyLessonShort: "Scalable B2B systems grow from local craft.",
      techSeen: ["ActiveOne", "POS", "Accounting", "B2B Platforms"],
      galleryFolderId: "activesystems",
      journalPlateIndex: 1,
    },
    {
      id: "central-911",
      roman: "III",
      folioLabel: "FOLIO III",
      name: "Davao City Central 911",
      shortName: "Central 911",
      subtitle: "Central Communications & Emergency Response Center",
      alsoKnownAs: "City Disaster Risk Reduction & Management Office",
      time: "3:30 PM",
      founded: "Est. Sept 27, 2002",
      sector: "Emergency Response",
      address: "Daang Patnubay, New Matina, Davao City",
      fieldNote: "✎ 24/7 dispatch & GIS coordination.",
      foundedNote:
        "Davao Light & City Government collaboration that began as a GIS street-lighting project.",
      description:
        "Davao's integrated emergency response hub connecting residents to medical, search-and-rescue, fire auxiliary, and K-9 units.",
      observed: [
        "Specialized vehicles maintained for varied terrains",
        "24/7 active dispatch personnel answering emergency calls",
        "Full search-and-rescue gear, including K-9 units",
      ],
      learned: [
        "Integrated dispatch speeds up medical and disaster response",
        "High-reliability teams stay open to constant upgrades",
      ],
      takeaway: "Good systems keep improving.",
      keyLessonShort: "High-reliability systems continually upgrade.",
      techSeen: ["Dispatch System", "GIS", "Comms Infra"],
      galleryFolderId: "central-911",
      journalPlateIndex: 2,
    },
    {
      id: "psso",
      roman: "IV",
      folioLabel: "FOLIO IV",
      name: "Public Safety & Security Office",
      shortName: "PSSO",
      time: "4:00 PM",
      founded: "Est. 2010",
      sector: "Public Safety / Smart City",
      address: "Daang Patnubay cor. Aquino St., Matina, Davao City",
      fieldNote: "✎ Human operators + city-wide monitoring.",
      foundedNote:
        "Created via EO No. 12 (2010), originally the Public Safety Command Center.",
      description:
        "Davao's urban safety command center established to strengthen peace and order through coordinated 24/7 city monitoring.",
      observed: [
        "24/7 CCTV coverage of major roads and high-risk zones",
        "Rapid response to any public safety concern",
        "Foundation for smart-city transit and facial recognition",
      ],
      learned: [
        "Open to collaborating with IT students and professionals",
        "Technology directly safeguards public spaces and order",
      ],
      takeaway: "Technology in service of peace and order.",
      keyLessonShort: "Human judgment paired with civic monitoring.",
      techSeen: ["CCTV Network", "Command Center", "Smart-City Systems"],
      galleryFolderId: "psso",
      journalPlateIndex: 3,
    },
  ] as CompanyFolio[],
  galleryFolders: [
    {
      id: "jairosoft",
      archiveLabel: "ARCHIVE I",
      title: "Jairosoft, Inc.",
      subtitle: "Morning R&D Briefing",
      plates: [
        { id: "js-1", plateNumber: "PLATE I.1", title: "Jairosoft Office", caption: "Exterior view of the Jairosoft building upon arrival.", src: "/public/assets/jai2.jpeg" },
        { id: "js-2", plateNumber: "PLATE I.2", title: "Before Heading In", caption: "Morning Briefing Session", src: "/public/assets/jai5.jpeg" },
        { id: "js-3", plateNumber: "PLATE I.3", title: "Session with the CEO", caption: "Mr. Ramon Aseniero, CEO of Jairosoft, speaking during the session.", src: "/public/assets/Jaii.jpg" },
        { id: "js-4", plateNumber: "PLATE I.4", title: "After the Visit", caption: "Photo with friends outside the Jairosoft building after the tour.", src: "/public/assets/jai1.jpg" },
      ],
    },
    {
      id: "activesystems",
      archiveLabel: "ARCHIVE II",
      title: "ActiveSystems Software",
      subtitle: "Enterprise B2B Solutions",
      plates: [
        { id: "as-1", plateNumber: "PLATE II.1", title: "Landco Building Arrival", caption: "Afternoon arrival at ActiveSystems Software along J.P. Laurel Avenue.", src: "/public/assets/As3.jpg" },
        { id: "as-2", plateNumber: "PLATE II.2", title: "ActiveOne Platform Overview", caption: "From a single local inventory build to a 1,500+ client B2B platform.", src: "/public/assets/As1.jpeg" },
        { id: "as-3", plateNumber: "PLATE II.3", title: "Architecture & Design Patterns", caption: "Discussion on POS, accounting workflows, and clean software architecture.", src: "/public/assets/As4.jpg" },
        { id: "as-4", plateNumber: "PLATE II.4", title: "ActiveSystems Group Plate", caption: "HCDC BSIT students with the ActiveSystems engineering mentors.", src: "/public/assets/As2.jpeg" },
      ],
    },
    {
      id: "central-911",
      archiveLabel: "ARCHIVE III",
      title: "Davao City Central 911",
      subtitle: "Emergency Communications",
      plates: [
        { id: "c911-1", plateNumber: "PLATE III.1", title: "Central 911 Compound", caption: "Arrival at Daang Patnubay emergency operations complex.", src: "/public/assets/EMS1.jpg" },
        { id: "c911-2", plateNumber: "PLATE III.2", title: "24/7 Dispatch Floor", caption: "Observing live emergency call intake and GIS-coordinated dispatch.", src: "/public/assets/EMS2.jpeg" },
        { id: "c911-3", plateNumber: "PLATE III.3", title: "Specialized Rescue Fleet", caption: "Inspection of multi-terrain medical, fire auxiliary, and rescue units.", src: "/public/assets/EMSs.jpg" },
        { id: "c911-4", plateNumber: "PLATE III.4", title: "Search, Rescue & K-9 Readiness", caption: "Documentation of emergency equipment and response readiness.", src: "/public/assets/Ems5.jpeg" },
      ],
    },
    {
      id: "psso",
      archiveLabel: "ARCHIVE IV",
      title: "Public Safety & Security",
      subtitle: "Smart-City Command",
      plates: [
        { id: "psso-1", plateNumber: "PLATE IV.1", title: "PSSO Command Entrance", caption: "Final institutional stop at the Public Safety & Security Office in Matina.", src: "/public/assets/Psso3.jpg" },
        { id: "psso-2", plateNumber: "PLATE IV.2", title: "City-Wide CCTV Operations", caption: "Briefing on 24/7 corridor monitoring and rapid civic coordination.", src: "/public/assets/PSSOo.jpg" },
        { id: "psso-3", plateNumber: "PLATE IV.3", title: "Smart-City Safety Briefing", caption: "Understanding how human judgment and urban systems work together.", src: "/public/assets/Psso2.jpg" },
        { id: "psso-4", plateNumber: "PLATE IV.4", title: "Closing Institutional Record", caption: "Final delegation photograph at PSSO before returning to HCDC.", src: "/public/assets/Psso1.jpg" },
      ],
    },
    {
      id: "field-notes",
      archiveLabel: "ARCHIVE V",
      title: "Field Notes",
      subtitle: "Handwritten Journal Pages",
      plates: [
        { id: "fn-1", plateNumber: "JOURNAL I", title: "Jairosoft Field Entry", caption: "Handwritten observations from the 9:00 AM Jairosoft R&D briefing.", src: "/public/assets/jairosoft.jpg" },
        { id: "fn-2", plateNumber: "JOURNAL II", title: "ActiveSystems Field Entry", caption: "Notes on ActiveOne B2B architecture, design patterns, and agentic systems.", src: "/public/assets/ActiveS.jpg" },
        { id: "fn-3", plateNumber: "JOURNAL III", title: "Central 911 Field Entry", caption: "Observations on GIS origins, 24/7 dispatch, and continuous system upgrades.", src: "/public/assets/EMS.jpg" },
        { id: "fn-4", plateNumber: "JOURNAL IV", title: "PSSO Field Entry", caption: "Reflections on city-wide monitoring and public safety collaboration.", src: "/public/assets/PSSO.jpg" },
      ],
    },
    {
      id: "off-the-record",
      archiveLabel: "ARCHIVE VI",
      title: "Off the Record",
      subtitle: "Candid Moments",
      isTilted: true,
      plates: [
        { id: "otr-1", plateNumber: "PLATE VI.1", title: "Midday Break at SM Lanang", caption: "Lunch interlude at Buffet 101 between morning and afternoon visits.", src: "/public/assets/Others2.jpeg" },
        { id: "otr-2", plateNumber: "PLATE VI.2", title: "Midday Break at SM Lanang", caption: "Posing as if we’re models for an educational tour T‑shirt.", src: "/public/assets/Others4.jpg" },
        { id: "otr-3", plateNumber: "PLATE VI.3", title: "Jairosoft Blooper", caption: "First company down… or are we?", src: "/public/assets/Others.jpg" },
        { id: "otr-4", plateNumber: "PLATE VI.4", title: "Return to Campus", caption: "Eating lunch with hios dinner", src: "/public/assets/others1.jpeg" },
      ],
    },
  ] as GalleryFolder[],
  reflections: {
    statement:
      "Four institutions, one pattern: technology works best when it serves people and keeps improving.",
    takeaways: [
      "Technology is a tool; value lies in who it serves.",
      "Planning and fundamentals outlast any trend.",
      "Improvement is a habit, not a milestone.",
      "Local solutions can scale nationwide.",
    ],
    journalLines: [
      "Tech will keep changing, but skills last.",
      "Train your brain.",
    ],
    acknowledgments:
      "Holy Cross of Davao College (CET-BSIT) · Instructor Jeffrey Oñas (ADV 103) · World of Adventures Travel & Tours · Tour Guide Ralph Mitchell V. Badayos · Jairosoft, ActiveSystems, Central 911 & PSSO",
  },
  footer: {
    copyright: "© 2026 Mary Anne Gencianos · HCDC, BSIT · ADV 103",
    colophon: "Davao City · EDUC TOUR",
  },
} as const;
