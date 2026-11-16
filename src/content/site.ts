/**
 * PPMS website content.
 *
 * Every word on the site lives here, so copy can change without touching components.
 * Placeholders are marked with `TODO:` and/or square brackets. Search the repo for
 * "TODO:" or "[" to find them all.
 *
 * Copy was drafted with ChatGPT (see design/gpt-log.md) and edited for
 * clinical accuracy. Don't add claims about certifications, encryption standards or
 * outcomes until they're verified.
 */

export const site = {
  name: "PPMS",
  // "Private" matches the live product title (ppmsai.com: "Private Patient Management System"); the pitch deck says "Personal".
  fullName: "PPMS, Private Patient Management System for Ophthalmology",
  company: "Rapdfly Private Limited",
  companyCity: "Bengaluru",
  companyUrl: "https://rapdfly.com",
  tagline: "Manage. Care. Grow.",
  // Production URL (canonical, Open Graph and schema). TODO: switch to the custom domain once one is attached in Vercel.
  url: "https://ppms-website.vercel.app",
  description:
    "PPMS is practice management software for eye clinics and eye hospitals, designed by a practising ophthalmologist. Registration, OPD queue, ophthalmic EMR, surgery and IOL records, investigations, billing, pharmacy, optical and analytics in one system.",
  locale: "en_IN",
};

export const doctor = {
  // TODO: add clinic and city (lines in [brackets] are hidden on the page until filled in).
  name: "Dr. Darshan Sai",
  initials: "DS",
  qualification: "MBBS, MS (Ophthalmology)",
  // From the doctor's Karnataka Medical Council licence. The registration number is deliberately not shown.
  registration: "Registered with the Karnataka Medical Council",
  role: "Founder and designer of PPMS",
  clinic: "[Clinic Name]",
  city: "[City]",
  // Photo: public/assets/doctor.jpg (4:5 crop of design/source-images/doctor-original.jpg). A sharper original (≥1200×1500) would help.
  photo: "/assets/doctor.jpg",
  photoAlt: "Dr. Darshan Sai, ophthalmologist and designer of PPMS",
  // TODO: replace with the doctor's own words (1–3 sentences). Proposed line, pending the doctor's approval:
  quote:
    "I wanted software that understood ophthalmology, not just hospital administration. Technology should make clinical work easier, not add to it.",
  story: [
    "PPMS began in a working OPD, written around the questions an ophthalmologist asks every day: what was the last refraction, how has the IOP moved, which IOL went into which eye.",
    // TODO: add one sentence about the doctor's practice (years in practice, sub-speciality, hospital).
    "[One sentence about the doctor's practice, years of experience and sub-speciality.]",
  ],
};

export const contact = {
  email: "support@ppmsai.com",
  phone: "+91 99450 99087",
  phoneLink: "tel:+919945099087",
  whatsapp: "+91 99450 99087",
  whatsappLink: "https://wa.me/919945099087",
  // TODO: connect a form service (e.g. Formspree, Basin or your own API). While empty, the form opens the
  // visitor's email app addressed to support@ppmsai.com with their details filled in.
  formEndpoint: "",
};

export const nav = [
  { label: "How it works", href: "/#journey" },
  { label: "Designed by a doctor", href: "/#doctor" },
  { label: "Features", href: "/#features" },
  { label: "Security", href: "/#security" },
  { label: "FAQ", href: "/#faq" },
];

export const hero = {
  badge: "Designed by a doctor",
  title: "See your practice clearly.",
  lead: "Practice management software designed around the way ophthalmology clinics work.",
  primaryCta: "Request a demo",
  secondaryCta: "See how it works",
  scrollCue: "Scroll to focus",
};

/** Chapters of the eye journey. `structure` keys match the anatomy map in src/components/eye/anatomy.ts. */
export type Chapter = {
  id: string;
  structure: string;
  kicker: string; // anatomical stage, shown small above the headline
  title: string;
  lead: string;
  anatomy: string; // one line about the real anatomy
  module: string;
  points: string[];
  screen?: "registration" | "queue" | "emr" | "billing" | "investigations" | "analytics";
};

export const problem = {
  id: "blur",
  kicker: "The blur",
  title: "When information loses focus.",
  lead: "Paper files, records spread across registers and systems, and long OPD queues make everyday clinical work harder than it should be.",
  notes: [
    { label: "Case files in folders, not in one place", x: 0.17, y: 0.66 },
    { label: "Appointments in a handwritten register", x: 0.5, y: 0.8 },
    { label: "Patients waiting without a visible queue", x: 0.42, y: 0.3 },
  ],
};

export const chapters: Chapter[] = [
  {
    id: "cornea",
    structure: "cornea",
    kicker: "Cornea: light enters",
    title: "Every journey begins with a patient.",
    lead: "A clear starting point for each visit, from the front desk to the first examination.",
    anatomy:
      "The cornea is the eye's clear front surface. It provides roughly two-thirds of its refractive power.",
    module: "Patient registration",
    points: [
      "Register new patients and find returning ones in seconds",
      "Demographics, contact details and referral source in one profile",
      "Each visit linked to the patient's complete history",
    ],
    screen: "registration",
  },
  {
    id: "iris",
    structure: "iris",
    kicker: "Iris and pupil: controlling light",
    title: "Give every visit its rhythm.",
    lead: "Appointments and the OPD queue in one visible flow, so the waiting room moves at the pace of the clinic.",
    anatomy:
      "The iris changes pupil size to regulate how much light enters the eye.",
    module: "Appointments and OPD queue",
    points: [
      "Book, reschedule and confirm appointments",
      "See who is waiting, dilating, with the optometrist or with the doctor",
      "Move patients between OPD stages with one tap",
    ],
    screen: "queue",
  },
  {
    id: "lens",
    structure: "lens",
    kicker: "Lens: focus",
    title: "Bring clinical detail into focus.",
    lead: "A structured ophthalmic record for examinations, decisions and surgery, written the way ophthalmologists document.",
    anatomy:
      "The ciliary muscle adjusts zonular tension, allowing the lens to change shape and focus light on the retina.",
    module: "Ophthalmic EMR, surgery and IOL records",
    points: [
      "Visual acuity, refraction, IOP, slit-lamp and fundus findings, for each eye",
      "Surgery notes with IOL model, power and placement",
      "Compare findings across visits at a glance",
    ],
    screen: "emr",
  },
  {
    id: "vitreous",
    structure: "vitreous",
    kicker: "Vitreous: a clear path",
    title: "Keep every process connected.",
    lead: "Consultation, billing, pharmacy and optical in one pipeline, with nothing re-typed on the way.",
    anatomy:
      "The vitreous is a transparent gel that fills the space behind the lens, allowing light to reach the retina.",
    module: "Billing, pharmacy and optical",
    points: [
      "Bills and receipts generated from the consultation",
      "Prescriptions flow to the pharmacy counter",
      "Spectacle prescriptions flow to the optical counter",
    ],
    screen: "billing",
  },
  {
    id: "retina",
    structure: "retina",
    kicker: "Retina and macula: the image forms",
    title: "See the complete clinical picture.",
    lead: "Investigations, imaging and reports beside the patient's history, ready for review.",
    anatomy:
      "The retina converts light into neural signals. The fovea, at the centre of the macula, provides our sharpest central vision.",
    module: "Investigations, imaging and reports",
    points: [
      "Attach OCT, fundus photos, visual fields and biometry to the visit",
      "Review previous visits and findings side by side",
      "Print or share clean, consistent reports",
    ],
    screen: "investigations",
  },
  {
    id: "nerve",
    structure: "nerve",
    kicker: "Optic nerve: to the brain",
    title: "Turn information into understanding.",
    lead: "A clear view of clinical activity and practice performance, for the doctor and the owner.",
    anatomy:
      "The optic nerve carries visual signals from the retina to the brain, where they are processed into vision.",
    module: "Analytics and reports",
    points: [
      "Daily OPD volume, surgeries and collections",
      "Trends by doctor, procedure and service",
      "Reminders for follow-ups and due reviews",
    ],
    screen: "analytics",
  },
];

export const clarity = {
  kicker: "Clarity",
  title: "Designed by a doctor, for doctors.",
  lead: "PPMS is shaped by first-hand experience of ophthalmology practice and the everyday demands of patient care.",
  points: [
    "Conceived by a practising ophthalmologist",
    "Built around real clinical workflows",
    "Refined in a working OPD",
  ],
};

export const features = {
  title: "Everything your practice needs, connected.",
  lead: "One system for the clinical and the administrative side of an eye practice.",
  items: [
    { title: "Registration", body: "Patient profiles, visits and referral sources.", screen: "registration" },
    { title: "Appointments and OPD", body: "Scheduling, queue status and patient flow.", screen: "queue" },
    { title: "Ophthalmic EMR", body: "VA, refraction, IOP, slit-lamp and fundus, for each eye.", screen: "emr" },
    { title: "Surgery and IOL", body: "Procedure notes, IOL model, power and placement.", screen: "emr" },
    { title: "Investigations and imaging", body: "OCT, fundus photos, fields and biometry with the visit.", screen: "investigations" },
    { title: "Billing, pharmacy and optical", body: "Bills, dispensing and spectacle orders from one record.", screen: "billing" },
    { title: "Reports and reminders", body: "Clean printouts and follow-up reminders.", screen: "investigations" },
    { title: "Analytics", body: "OPD volume, surgeries and collections over time.", screen: "analytics" },
    { title: "Every location, one record", body: "One account across the hospitals and clinics where you consult.", screen: "registration" },
    // TODO: confirm which AI copilots are live before launch (pitch deck lists 10).
    { title: "AI assistance", body: "Patient summaries, voice notes and prescription checks. You review and sign.", screen: "emr" },
  ] as const,
};

export const security = {
  title: "Patient information deserves careful handling.",
  // Source: PPMS pitch deck (Trust & compliance). TODO: confirm each item with the development team before launch.
  lead: "Built for Indian health-data rules from the start, with access limited to the people who need it.",
  items: [
    {
      title: "Role-based access",
      body: "Front desk, optometrists, doctors, pharmacy and admin each see only what their role needs.",
    },
    {
      title: "Regular backups",
      // TODO: add backup frequency once confirmed.
      body: "Cloud-hosted, monitored and backed up, on web and mobile.",
    },
    {
      title: "Encrypted",
      body: "Data is encrypted at rest and in transit.",
    },
    {
      title: "Data protection",
      body: "Consent-first handling designed for the DPDP Act 2023, with ABDM-compatible ABHA identity and record linking.",
    },
  ],
};

export const faq = {
  title: "Questions ophthalmologists ask",
  items: [
    {
      q: "Is PPMS designed specifically for ophthalmology?",
      a: "Yes. It was designed by an ophthalmologist, and its records, investigations, surgery notes and counters follow how eye practices work.",
    },
    {
      q: "Can we record detailed ophthalmic examinations?",
      a: "Yes. The EMR covers visual acuity, refraction, IOP, slit-lamp and fundus findings, recorded separately for each eye.",
    },
    {
      q: "Does PPMS support multiple doctors and staff?",
      // TODO: confirm user limits for each plan.
      a: "Yes, with role-based access for doctors, optometrists, front desk, pharmacy and admin.",
    },
    {
      q: "Can we see a patient's previous visits?",
      a: "Yes. Every visit, finding and investigation stays with the patient's record for review and comparison.",
    },
    {
      q: "Can our existing patient records be imported?",
      // TODO: confirm supported import formats.
      a: "Usually, yes. The options depend on the format of your current records and are assessed during setup.",
    },
    {
      q: "How is patient data protected?",
      a: "With role-based access, encryption at rest and in transit, and monitored, backed-up cloud hosting, designed for India's DPDP Act 2023.",
    },
  ],
};

export const cta = {
  title: "See PPMS in your practice.",
  // TODO: confirm demo length and response time before launch (ChatGPT copy note).
  lead: "See how PPMS fits your practice in a 30-minute walkthrough.",
  primary: "Request a demo",
  secondary: "Explore features",
  form: {
    name: "Your name",
    clinic: "Clinic or hospital",
    phone: "Phone or WhatsApp",
    email: "Email",
    message: "What would you like to see? (optional)",
    submit: "Request a demo",
    sending: "Sending…",
    sent: "Thank you. We'll be in touch within one working day to schedule your demo.",
    error: "Your request couldn't be sent. Try again, or contact us directly.",
  },
};

export const footer = {
  tagline: "Practice management for ophthalmology, designed by a doctor.",
  company: "A product of Rapdfly Private Limited, Bengaluru",
  links: [
    { label: "Privacy policy", href: "/privacy/" },
    { label: "Terms and conditions", href: "/terms/" },
    { label: "Cookie policy", href: "/cookies/" },
  ],
  legal: "© 2026 Rapdfly Private Limited. All rights reserved.",
};

export const eyeLabels: Record<string, { name: string; line: string }> = {
  cornea: { name: "Cornea", line: "Clear front surface; about two-thirds of the eye's refractive power" },
  aqueous: { name: "Aqueous humour", line: "Clear fluid that nourishes the front of the eye and maintains its pressure" },
  iris: { name: "Iris and pupil", line: "Adjusts how much light enters" },
  lens: { name: "Lens", line: "Changes shape to focus light on the retina" },
  ciliary: { name: "Ciliary body and zonules", line: "Muscle and fibres that suspend the lens; relaxing them lets it round up for near focus" },
  vitreous: { name: "Vitreous humour", line: "Transparent gel that fills the space behind the lens" },
  retina: { name: "Retina", line: "Turns light into nerve signals" },
  macula: { name: "Macula and fovea", line: "The fovea, within the macula, gives the sharpest central vision" },
  nerve: { name: "Optic nerve", line: "Carries signals to the brain" },
};
