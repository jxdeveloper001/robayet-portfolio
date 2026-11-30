// Single source of truth for all portfolio content.
// NOTHING here is invented: every fact comes from Robayet's CV
// (Robayet_Hossain_Scholarship_CV__2__8_mh2c.pdf) or from the brief.
// Where the brief and the CV disagree, the value is kept OUT of the
// public-facing claims and flagged for verification — see
// achievements[].verificationNote.

export const SITE = {
  name: "Md. Robayet Hossain",
  shortName: "Robayet Hossain",
  monogram: "RH",
  tagline: "Robotics • Technology • Innovation",
  email: "robayatratul@gmail.com",
  phone: "+880 1944-298075",
  phoneHref: "tel:+8801944298075",
  institution: "Gazipur Cantonment College",
  educationLine: "HSC Science — Expected 2027",
  // Social links supplied by the user 2026-11-30; rendered in the footer.
  socials: [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/md-robayet-hossain-013b443b5?utm_source=share_via&utm_content=profile&utm_medium=member_android&original_referer=https%3A%2F%2Fl.instagram.com%2F&fbclid=PAT01DUAV6Gf9leHRuA2FlbQIxMABwZG9mAnNydGMGYXBwX2lkDzU2NzA2NzM0MzM1MjQyNwABpyX2gNhGQSq2u3744nxg2awU4mUCa2CyPr2h95ZQoRuj58yDKMgQVCDBfKEq_aem_cowniNOBKvbQdwJuPGxsqw",
    },
    { label: "Facebook", href: "https://www.facebook.com/share/1ADkZbxRZr/" },
    { label: "Instagram", href: "https://www.instagram.com/robayet.jpg?knvt=bnhuY3RkbzYyaGQy" },
  ] as { label: string; href: string }[],
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact", href: "#contact" },
] as const;

export const HERO_IMAGES = [
  { src: "/hero/hero-1b.jpg", alt: "Md. Robayet Hossain in a navy suit, front three-quarter view, on white" },
  { src: "/hero/hero-2b.jpg", alt: "Md. Robayet Hossain in a navy suit, in profile, on white" },
  { src: "/hero/hero-3b.jpg", alt: "Md. Robayet Hossain in a navy suit, arms crossed, on white" },
] as const;

export const INFO_PANEL = [
  { label: "Name", value: "Md. Robayet Hossain" },
  { label: "Institution", value: "Gazipur Cantonment College" },
  { label: "Current Education", value: "HSC Science — Expected 2027" },
  { label: "Primary Interests", value: "Robotics, Technology, Computer Science" },
] as const;

export const ABOUT_INTERESTS = [
  { title: "Computer Science & Engineering", text: "Core interest — the field he plans to study at undergraduate level." },
  { title: "Robotics & Automation", text: "Hands-on exposure through club work and national competitions." },
  { title: "Embedded Systems", text: "Arduino- and ESP32-based development exposure." },
  { title: "Artificial Intelligence", text: "An area of interest alongside software development." },
] as const;

export const EXPERIENCE = [
  {
    role: "Organizing Secretary",
    org: "Gazipur Cantonment College Robotics Club (GCCRC)",
    status: "Current",
    current: true,
    text: "Involved in club organization, activity coordination, and robotics-related event support.",
    tags: ["Club Organization", "Activity Coordination", "Event Support"],
  },
  {
    role: "Media Secretary",
    org: "Gazipur Cantonment College Robotics Club (GCCRC)",
    status: "Previous",
    current: false,
    text: "Contributed to club media activities, event coverage, promotional content, and social media communication.",
    tags: ["Social Media Management", "Event Coverage", "Promotional Content"],
  },
] as const;

// Project images are TEMPORARY placeholders (Unsplash) — replace the files
// in /public/projects/ with real project photos; filenames stay the same.
export const PROJECTS = [
  {
    id: "fire-fighting",
    no: "01",
    title: "Fire Fighting Robot",
    category: "Robotics Competition",
    image: "/projects/fire-fighting.jpg",
    imageAlt: "A lineup of Robo Soccer robots on the floor at the National Robotics Championship 2026",
    imagePosition: "center",
    text: "Robotics competition experience involving a fire-fighting robot as part of Team GCCRC.",
    detail:
      "Robayet took part in a fire-fighting robot competition as a member of Team GCCRC. Detailed build notes have not been published yet — this entry describes the competition experience, not an independently completed engineering project.",
  },
  {
    id: "line-following",
    no: "02",
    title: "Line Following Robot",
    category: "Robotics · Embedded Systems",
    image: "/projects/line-following.jpg",
    imageAlt: "Close-up of Robo Soccer robots, including the MINI CIRC X bot, at the National Robotics Championship 2026",
    imagePosition: "center",
    text: "Practical exposure to line-following robotics and competition-based robot development.",
    detail:
      "Practical exposure to line-following robotics through competition-based robot development, including Arduino- and ESP32-based development exposure. Detailed build notes have not been published yet.",
  },
  {
    id: "robo-soccer",
    no: "03",
    title: "Robo Soccer Robot",
    category: "National Robotics Championship 2026",
    image: "/projects/robo-soccer.jpg",
    imageAlt: "Robayet Hossain (left) with a teammate in front of the NRC National Robotics Championship backdrop",
    imagePosition: "center 18%",
    text: "Participation in Robo Soccer activities as part of the National Robotics Championship 2026.",
    detail:
      "Robayet participated in Robo Soccer at the National Robotics Championship (NRC) 2026 at IUBAT. The Robo Soccer team reached the Top 20, as reported by the participant. Detailed build notes have not been published yet.",
  },
] as const;

export const ACHIEVEMENTS = [
  {
    id: "buet-robo-carnival",
    event: "NWPGCL BUET Robo Carnival",
    category: "Fire Fighting Bot",
    venue: "BUET Campus",
    date: "5–6 February",
    points: [
      "Participated as a member of Team GCCRC.",
      "Certificate of participation received.",
    ],
    // CONFLICT — do not publish either version as confirmed:
    // brief: "BUET Robo Carnival 2025" + "6th place".
    // CV: "2026" + "7th-place national result communicated by the organizers via email".
    verificationNote:
      "The supplied brief mentions the 2025 event and a 6th-place result, while the CV mentions the 2026 event and a 7th-place result communicated by the organizers via email. Neither version is published here as confirmed until Robayet verifies it.",
  },
  {
    id: "nrc-2026",
    event: "National Robotics Championship (NRC) 2026",
    category: "Robo Soccer · Line Following Robot",
    venue: "IUBAT",
    date: "20 November 2026",
    points: [
      "Participated in Robo Soccer and Line Following Robot segments.",
      "Received a Robo Soccer certificate of participation.",
      "Robo Soccer team reached the Top 20, as reported by the participant.",
    ],
    verificationNote: null,
  },
] as const;

export const SKILL_GROUPS = [
  {
    title: "Programming",
    icon: "code",
    items: [
      { name: "Python", level: "Basic" },
      { name: "HTML", level: "Basic" },
    ],
  },
  {
    title: "Robotics & Hardware",
    icon: "cpu",
    items: [
      { name: "Arduino-based development", level: "Exposure" },
      { name: "ESP32-based development", level: "Exposure" },
      { name: "Fire Fighting Robot", level: "Experience" },
      { name: "Line Following Robot", level: "Experience" },
      { name: "Robo Soccer", level: "Experience" },
    ],
  },
  {
    title: "Creative & Organizational",
    icon: "megaphone",
    items: [
      { name: "Social Media Management", level: "Experience" },
      { name: "Event Organization", level: "Experience" },
      { name: "Media & Promotional Content", level: "Experience" },
    ],
  },
  {
    title: "Additional Interest",
    icon: "sparkles",
    items: [
      // User-provided experience only — no proficiency or certification claimed.
      { name: "Prompt Engineering / Prompt Specialist", level: "User-provided experience" },
    ],
  },
] as const;

export const EDUCATION = [
  {
    school: "Gazipur Cantonment College",
    degree: "Higher Secondary Certificate (HSC)",
    field: "Science",
    period: "Currently Studying — Expected 2027",
    detail: "HSC Science student (2027 expected).",
    current: true,
  },
  {
    school: "Bhawal Mirzapur Public School and College",
    degree: "Secondary School Certificate (SSC)",
    field: "2025",
    period: "2025",
    detail: "GPA: 4.50 / 5.00",
    current: false,
  },
] as const;

export const LANGUAGES = [
  { name: "Bengali", level: "Native" },
  { name: "English", level: "Basic conversational ability; good reading comprehension" },
] as const;
