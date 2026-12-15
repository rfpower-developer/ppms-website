/**
 * PPMS website content.
 *
 * Every word on the site lives here, so copy can change without touching components.
 * Placeholders are marked with `TODO:` and/or square brackets. Search the repo for
 * "TODO:" or "[" to find them all.
 *
 * Copy follows CONTENT.md (the client's source of truth), with three anatomy lines
 * corrected for accuracy (marked "Accuracy edit"). Don't add claims about certifications, encryption standards or
 * outcomes until they're verified.
 */

export const site = {
  name: "PPMS",
  // "Private" matches the live product title (ppmsai.com: "Private Patient Management System"); the pitch deck says "Personal".
  fullName: "PPMS: Private Patient Management System for Ophthalmology",
  company: "Rapdfly Private Limited",
  companyCity: "Bengaluru",
  companyUrl: "https://rapdfly.com",
  tagline: "Manage. Care. Grow.",
  // Production URL (canonical, Open Graph and schema). TODO: switch to the custom domain once one is attached in Vercel.
  url: "https://ppmsai.com",
  // SEO & meta (CONTENT.md)
  title: "PPMS: Patient Management System for Ophthalmology Clinics",
  description:
    "PPMS is a patient management system built by an ophthalmologist for eye clinics. Registration, OPD queue, eye EMR, surgery records, billing and analytics in one place.",
  ogTitle: "See your practice clearly. PPMS for Ophthalmology",
  ogDescription: "Designed by a doctor, for doctors.",
  locale: "en_IN",
};

export const doctor = {
  name: "Dr. Darshan Sai",
  initials: "DS",
  // From the doctor's Karnataka Medical Council licence. The registration number is deliberately not shown.
  qualification: "MBBS, MS (Ophthalmology)",
  // TODO: add fellowship and years of practice if wanted (CONTENT.md credentials line).
  registration: "Registered with the Karnataka Medical Council",
  role: "Founder of PPMS",
  // TODO: clinic and city (CONTENT.md "Role: Founder, Clinic Name, City"). Lines in [brackets] are hidden on the page.
  clinic: "[Clinic Name]",
  city: "[City]",
  // Photo: public/assets/doctor.jpg (4:5 crop of design/source-images/doctor-original.jpg).
  photo: "/assets/doctor.jpg",
  photoAlt: "Portrait of Dr. Darshan Sai, ophthalmologist and designer of PPMS",
  // TODO: 1–3 sentences in the doctor's own words. Hidden on the page until filled in (no drafted quote is shown).
  quote: "[Doctor's own words]",
};

export const contact = {
  email: "support@ppmsai.com",
  phone: "+91 73733 51087",
  phoneLink: "tel:+917373351087",
  whatsapp: "+91 73733 51087",
  whatsappLink: "https://wa.me/917373351087",
  // TODO: connect a form service (e.g. Formspree, Basin or your own API). While empty, the form opens the
  // visitor's email app addressed to support@ppmsai.com with their details filled in.
  formEndpoint: "",
};

export const nav = [
  { label: "How it works", href: "/#journey" },
  { label: "Why PPMS", href: "/why-ppms" },
  { label: "Designed by a doctor", href: "/#doctor" },
  { label: "Features", href: "/#features" },
  { label: "Security", href: "/#security" },
  { label: "FAQ", href: "/#faq" },
];

/** Existing customers sign in to the PPMS app. */
export const signIn = { label: "Sign in", href: "https://ppmsai.com/login" };

export const hero = {
  eyebrow: "PPMS · Private Patient Management System for Ophthalmology",
  title: "See your practice clearly.",
  lead: "One system for every patient, every visit, every eye. Built by an ophthalmologist who needed it himself.",
  primaryCta: "Book a demo",
  secondaryCta: "Scroll to focus",
  badge: "Designed by Dr. Darshan Sai, MS Ophthalmology",
};

/** Chapters of the eye journey. `structure` keys match the anatomy map in src/components/eye/anatomy.ts. */
export type Chapter = {
  id: string;
  structure: string;
  kicker: string; // anatomical stage, shown small above the headline
  title: string;
  lead: string; // body copy
  anatomy: string; // anatomy note
  module: string;
  points: string[];
  screen?: "registration" | "queue" | "emr" | "billing" | "investigations" | "analytics";
  moment?: string; // large line that appears as the image sharpens (lens only)
};

export const problem = {
  id: "blur",
  kicker: "Before",
  title: "Most clinics run on blurred vision.",
  lead: "Paper files in one room, refraction slips in another, billing on a third screen. A patient's history is spread across registers, folders and memory. You still see the patient, but never the whole picture.",
  // Pull points, pinned to objects in the clinic photo on desktop (x/y are fractions of the image).
  notes: [
    { label: "Records that can't be found when they're needed", x: 0.17, y: 0.66 },
    { label: "OPD queues no one can see the end of", x: 0.42, y: 0.3 },
    { label: "Surgery details, IOL powers and follow-ups tracked by hand", x: 0.5, y: 0.8 },
  ],
  transition: "Clarity starts where light enters.",
};

export const chapters: Chapter[] = [
  {
    id: "cornea",
    structure: "cornea",
    kicker: "Cornea: where light enters",
    title: "The first touch decides everything.",
    lead: "Every patient enters PPMS once and is never re-typed again. Demographics, contact, referral source and past history are captured in seconds at the front desk. Returning patients are found by name, phone or ID instantly.",
    anatomy: "The clear front window of the eye. It does about two-thirds of the eye's focusing before light goes any further.",
    module: "Registration",
    // TODO: confirm duplicate detection and insurance capture are live.
    points: ["Quick registration with unique patient ID", "Duplicate detection for returning patients", "Referral and insurance details at intake"],
    screen: "registration",
  },
  {
    id: "iris",
    structure: "iris",
    kicker: "Iris & Pupil: controlling the light",
    title: "Let in exactly what the day can handle.",
    lead: "PPMS manages flow the way the iris manages light. Appointments, walk-ins and follow-ups sit in one live queue, so the front desk, optometrists and doctors all see who is waiting, where, and for how long.",
    // Accuracy edit: CONTENT.md said "letting in just the right amount of light", which overstates it.
    anatomy: "The iris is a ring of muscle that widens or narrows the pupil to regulate how much light enters.",
    module: "Appointments & Queue",
    // TODO: confirm reminder channel (SMS / WhatsApp).
    points: ["Appointment booking and walk-in handling", "Live OPD queue across reception, refraction, dilation and consultation", "Automated reminders for visits and follow-ups"],
    screen: "queue",
  },
  {
    id: "lens",
    structure: "lens",
    kicker: "Lens: focus",
    title: "This is where it comes into focus.",
    lead: "An EMR built around how ophthalmologists actually examine, not a general template with an eye tab added. Every finding is structured, per eye, and comparable across visits.",
    anatomy: "The lens changes shape to fine-tune focus, a process called accommodation. When it clouds, we call it a cataract.",
    module: "Ophthalmic EMR & Surgery",
    points: [
      "Visual acuity, refraction, IOP, and per-eye examination records",
      "Slit-lamp and fundus findings with structured notes",
      "Prescriptions for medicines and spectacles in one click",
      "Surgery records: procedure, IOL details, notes and post-op follow-up",
    ],
    screen: "emr",
    moment: "Clarity isn't added. It's focused.",
  },
  {
    id: "vitreous",
    structure: "vitreous",
    kicker: "Vitreous: a clear path",
    title: "Nothing in the way.",
    lead: "From consultation to counter, the path is clear. Charges flow from the clinical record straight into billing, prescriptions go to pharmacy, and spectacle orders reach the optical desk without being written twice.",
    // Accuracy edit: CONTENT.md said "an unobstructed path"; floaters and opacities exist.
    anatomy: "The clear gel that fills the back of the eye, keeping its shape and allowing light to reach the retina.",
    module: "Billing, Pharmacy & Optical",
    // TODO: confirm insurance/TPA support before mentioning it.
    points: ["Integrated billing and receipts", "Pharmacy and optical orders linked to the prescription", "Package and surgery billing"],
    screen: "billing",
  },
  {
    id: "retina",
    structure: "retina",
    kicker: "Retina & Macula: the image forms",
    title: "The complete picture, in sharp detail.",
    lead: "Every visit, test and report builds one longitudinal record. Open a patient and see their story: past acuity, pressures, surgeries and investigations, side by side.",
    anatomy: "The retina turns light into signals. The macula, at its centre, gives us sharp, detailed central vision.",
    module: "Records, Reports & Investigations",
    // TODO: confirm supported file types / device integration.
    points: ["Full visit history per patient, per eye", "Investigation and imaging records attached to the visit", "Printable, professional reports and discharge summaries"],
    screen: "investigations",
  },
  {
    id: "nerve",
    structure: "nerve",
    kicker: "Optic nerve: to the brain",
    title: "Seeing is understanding.",
    lead: "PPMS turns daily work into insight. Patient volumes, surgeries, revenue and follow-up compliance, visible at a glance for the doctor who runs the practice.",
    // Accuracy edit: CONTENT.md said "where seeing actually happens"; vision is processed across several brain regions.
    anatomy: "It carries signals from the retina to the brain, where they are processed into vision.",
    module: "Analytics & Insight",
    points: ["Daily, monthly and custom-range reports", "OPD, surgery and revenue dashboards", "Follow-up tracking so no patient is lost"],
    screen: "analytics",
  },
];

export const clarity = {
  kicker: "Why PPMS exists",
  title: "Designed by a doctor, for doctors.",
  lead: "Every screen in PPMS was shaped in a working ophthalmology practice, by someone who uses it between patients.",
};

export const features = {
  title: "Everything an eye practice needs. Nothing it doesn't.",
  // Product mockups (CONTENT.md §11), folded into this section to keep the page short.
  lead: "Calm by design: a clean interface that stays out of the way during a busy OPD.",
  items: [
    { title: "Registration", body: "Register once. Find any patient in seconds.", screen: "registration", caption: "Patient dashboard" },
    { title: "Appointments & Queue", body: "One live view of every patient in the clinic.", screen: "queue", caption: "Live queue" },
    { title: "Ophthalmic EMR", body: "VA, refraction, IOP, slit-lamp, fundus, per eye.", screen: "emr", caption: "Eye examination" },
    { title: "Surgery & IOL", body: "Procedures, implants and post-op follow-up on record.", screen: "emr", caption: "Eye examination" },
    { title: "Prescriptions", body: "Medicines and spectacles, printed or shared.", screen: "emr", caption: "Eye examination" },
    { title: "Billing", body: "Consultation to receipt without re-entry.", screen: "billing", caption: "Billing" },
    { title: "Pharmacy & Optical", body: "Orders flow straight from the prescription.", screen: "billing", caption: "Billing" },
    { title: "Reports & Analytics", body: "Know your practice at a glance.", screen: "analytics", caption: "Practice analytics" },
    { title: "Roles & Access", body: "Reception, optometrist, doctor: each sees what they need.", screen: "queue", caption: "Live queue" },
  ] as const,
};

export const security = {
  title: "Patient trust, protected.",
  lead: "Medical records are personal. PPMS is built to keep them private and available only to the people who should see them.",
  // Points from CONTENT.md, with details taken from the PPMS app's published privacy policy (ppmsai.com/privacy).
  // TODO: confirm each before launch.
  items: [
    { title: "Role-based access", body: "Every staff member sees only what their role needs, enforced on every request." },
    { title: "Secure login and activity logs", body: "Two-factor sign-in, and an audit log of every view and edit of a patient record." },
    { title: "Regular data backups", body: "Automated daily backups, with data encrypted in transit and at rest." },
    { title: "Stored in India", body: "Patient data is hosted in India and handled under the DPDP Act 2023, as set out in our privacy policy." },
  ],
};

export const faq = {
  title: "Questions",
  items: [
    {
      q: "Who is PPMS for?",
      // TODO: confirm (CONTENT.md).
      a: "Private eye clinics and ophthalmology hospitals, from single-doctor practices to multi-specialist teams.",
    },
    {
      q: "Is it made specifically for ophthalmology?",
      a: "Yes. PPMS was designed by a practising ophthalmologist around eye-specific examination, surgery and optical workflows.",
    },
    {
      q: "Can we move our existing records?",
      // TODO: describe migration support (CONTENT.md).
      a: "We'll look at how your current records are kept and plan the move with you during setup.",
    },
    {
      q: "Does it work on tablets?",
      // Source: PPMS pitch deck ("full workspace on desktop, tablet and phone"). TODO: confirm supported browsers.
      a: "Yes. PPMS runs in the browser on desktops, tablets and phones.",
    },
    {
      q: "How long does setup take?",
      // TODO: typical onboarding timeline and training (CONTENT.md).
      a: "It depends on the size of your practice. We'll share a setup and training plan during your demo.",
    },
    {
      q: "Where is our data stored?",
      // Source: PPMS app privacy policy (data localisation, backups, encryption).
      a: "In India, on encrypted cloud infrastructure with automated daily backups. See our privacy policy for details.",
    },
  ],
};

export const cta = {
  title: "Ready to see clearly?",
  lead: "See PPMS working in a real ophthalmology workflow, guided by the team that built it.",
  primary: "Book a demo",
  form: {
    name: "Name",
    clinic: "Clinic / hospital",
    city: "City",
    phone: "Phone",
    email: "Email",
    doctors: "Number of doctors",
    doctorsOptions: ["1", "2–5", "6–10", "More than 10"],
    message: "Message (optional)",
    submit: "Book a demo",
    sending: "Sending…",
    // TODO: confirm response time (CONTENT.md "[1 working day]").
    sent: "Thank you. We'll be in touch soon to schedule your demo.",
    error: "Your request couldn't be sent. Try again, or contact us directly.",
  },
};

export const footer = {
  title: "PPMS: Private Patient Management System for Ophthalmology",
  designedBy: "Designed by Dr. Darshan Sai",
  company: "A product of Rapdfly Private Limited, Bengaluru",
  links: [
    { label: "Why PPMS", href: "/why-ppms" },
    { label: "Privacy Policy", href: "/legal/privacy" },
    { label: "Terms", href: "/legal/terms" },
    { label: "Cookie Policy", href: "/legal/cookies" },
  ],
  legal: "© 2026 Rapdfly Private Limited. All rights reserved.",
};

export const microcopy = {
  scrollCue: "Scroll to focus",
  chapterLabels: ["Cornea", "Iris", "Lens", "Vitreous", "Retina", "Optic nerve", "Clarity"],
  reducedMotion: "Animation reduced; all content shown in full.",
  heroAlt: "Softly blurred close-up of an eye that comes into focus as you scroll",
  eyeAlt: "Cross-section of the human eye showing cornea, iris, lens, vitreous, retina, macula and optic nerve",
};

export const eyeLabels: Record<string, { name: string; line: string }> = {
  cornea: { name: "Cornea", line: "Clear front surface; about two-thirds of the eye's refractive power" },
  aqueous: { name: "Aqueous humour", line: "Clear fluid that nourishes the front of the eye and maintains its pressure" },
  iris: { name: "Iris & Pupil", line: "Widens or narrows the pupil to regulate light" },
  lens: { name: "Lens", line: "Changes shape to focus light on the retina" },
  ciliary: { name: "Ciliary body and zonules", line: "Muscle and fibres that suspend the lens; relaxing them lets it round up for near focus" },
  vitreous: { name: "Vitreous humour", line: "Transparent gel that fills the space behind the lens" },
  retina: { name: "Retina", line: "Turns light into nerve signals" },
  macula: { name: "Retina & Macula", line: "The macula, at the retina's centre, gives sharp central vision" },
  nerve: { name: "Optic nerve", line: "Carries signals to the brain" },
};
