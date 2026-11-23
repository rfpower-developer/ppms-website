/**
 * "Why PPMS" brand narrative. Supplied by the client to be published EXACTLY as written:
 * do not edit wording, punctuation or apostrophes (the original mixes ’ and ').
 * Exception (client request, 23 Nov 2026): the site uses no em dashes, so the three in the original became
 * a colon ("HMIS": it isn’t) and two commas (pocket, running / legacy, without).
 *
 * `kind` only controls presentation: "lead" opens the page, "statement" is set large, "body" is regular.
 */
export type WhyParagraph = { kind: "lead" | "body" | "statement"; text: string };

export const why = {
  title: "Why PPMS",
  description:
    "Why PPMS exists: kill the keyboard, own your clinical record across every hospital, and see your craft, revenue and academic legacy in one private console.",
  paragraphs: [
    {
      kind: "lead",
      text: "Between a packed morning surgical list and racing across Bangalore traffic for an evening OPD, I caught myself watching a brilliant colleague do something painful: hunched over a desk, index fingers hammering away at an old plastic keyboard, trying to type an outpatient summary into a hospital portal. Ten years of rigorous surgical training and elite hands, reduced to an unpaid data-entry clerk in the tech capital of the country.",
    },
    {
      kind: "body",
      text: "Right then, we made rule number one: Kill the keyboard. If a doctor has to type paragraphs to get through a consultation, the software has failed. Everything had to be deliberate taps, quick clicks, or ambient listening capturing the visit in the background while you actually look your patient in the eye.",
    },
    {
      kind: "body",
      text: "Except, we didn’t actually set out to build a generic EMR/ HMIS software. Nobody wakes up passionate about clinical record-keeping.",
    },
    {
      kind: "statement",
      text: "What we were actually obsessed with was a much more unsettling question: Where does your life's work actually live?",
    },
    {
      kind: "body",
      text: "If you are consulting across two corporate hospital networks, an institute across town, and your own private setup, where is your actual legacy? Trapped inside three or four disconnected servers that don’t belong to you. And let’s call out what hospital administrators label an “HMIS”: it isn’t a health management system at all. It’s a glorified inventory and billing ledger built for the back-office accounts desk running Tally over a cup of By2 coffee to track bed occupancy and pharmacy margins. It doesn’t know who you are, it doesn't track your surgical trajectory, and it certainly won't help you when you need clean case data to submit an abstract or put together a poster presentation for a national conference.",
    },
    {
      kind: "body",
      text: "We wanted a Strava for our craft. A living surgical and clinical scorecard that indexes your longitudinal outcomes, maps your milestones, and turns weeks of forensic digging for academic papers into a thirty-second export.",
    },
    {
      kind: "body",
      text: "Right beside your clinical trajectory, we wanted absolute financial sovereignty. Navigating private practice across multiple centers in Bangalore is full of blind spots. We wanted the equivalent of a sharp healthcare MBA living in your pocket, running a continuous, real-time SWOT analysis on your entire practice. An engine that pinpoints your procedural sweet spots, catches collection leakages hospital front desks never bother to tell you about, and shows you objectively which surgical sessions and hospital affiliations are actually worth your time.",
    },
    {
      kind: "body",
      text: "To run an engine that deep without adding a single chore to your day, the intelligence had to be invisible. We built ambient listening that separates casual small talk from clinical facts, paired it with quiet clinical co-piloting for quick diagnostic cross-checks, and let the career analytics compute in the background while you examine patients.",
    },
    {
      kind: "statement",
      text: "The unified clinical console was an afterthought.",
    },
    {
      kind: "body",
      text: "Once we built the career canvas and the financial brain, we realized it was useless if your records remained hostage inside Hospital A’s prehistoric terminal, Hospital B’s web portal, and your evening clinic register. So we engineered the bridge: a seamless migration plugin that pulls your own patients' data out of their institutional silos and drops it into a single, private command console you actually own.",
    },
    {
      kind: "statement",
      text: "Hospitals can keep their billing ledgers. You now have an intelligent sovereign console for your craft, your revenue, and your academic legacy, without typing a single line.",
    },
  ] satisfies WhyParagraph[],
};

/**
 * Framing content added around the narrative (storyboard from ChatGPT, design/gpt-log.md §6).
 * Each chapter points at narrative paragraphs by index; the narrative text itself is never altered.
 * Labels and captions are new, short, and separate from the founder's words.
 */
export type WhyChapter = {
  n: string;
  label: string;
  paras: number[];
  photo?: { name: string; alt: string; caption: string; position?: string; dark?: boolean; before?: boolean };
  graphic?: "scorecard" | "swot";
  graphicCaption?: string;
};

export const whyChapters: WhyChapter[] = [
  {
    n: "01",
    label: "The breaking point",
    paras: [0],
    photo: { name: "why-traffic", alt: "Evening traffic in Bengaluru after rain, seen through a car windscreen, a surgeon's scrub sleeve at the edge of the frame", caption: "A day divided between surgery and systems.", position: "62% 50%", dark: true },
  },
  {
    n: "02",
    label: "Kill the keyboard",
    paras: [1],
    photo: { name: "why-consult", alt: "An ophthalmology consultation, clinician and patient facing each other, hands away from the keyboard", caption: "More eye contact. Less screen time.", position: "50% 50%", before: true },
  },
  {
    n: "03",
    label: "Beyond the EMR",
    paras: [2],
    photo: { name: "why-centre", alt: "Overhead view of a doctor's hands at the centre of a desk, ringed by a trial-lens set, patient files, a ledger and an academic journal", caption: "Built around the clinician, not the institution.", position: "50% 62%" },
  },
  {
    n: "04",
    label: "The fragmented legacy",
    paras: [3, 4],
    photo: { name: "why-servers", alt: "Three separated rows of hospital server racks receding into the dark", caption: "Your work deserves more than scattered records.", position: "50% 50%", dark: true },
  },
  { n: "05", label: "A living scorecard", paras: [5], graphic: "scorecard", graphicCaption: "A career you can see, study and grow." },
  { n: "06", label: "Financial sovereignty", paras: [6], graphic: "swot", graphicCaption: "Understand the practice behind the medicine." },
  {
    n: "07",
    label: "Invisible intelligence",
    paras: [7],
    photo: { name: "why-listen", alt: "A small tabletop microphone on a consultation desk beside a slit lamp, the consultation softly out of focus behind", caption: "Intelligence that listens without interrupting.", position: "50% 50%", before: true },
  },
  {
    n: "08",
    label: "The bridge home",
    paras: [8, 9],
    photo: { name: "why-bridge", alt: "An enclosed glass bridge connecting two hospital buildings, opening into bright daylight", caption: "One private home for your clinical history.", position: "50% 50%" },
  },
  {
    n: "09",
    label: "Your sovereign console",
    paras: [10],
    photo: { name: "why-console", alt: "A quiet private ophthalmologist's workspace at sunrise, walnut desk, closed laptop and an ophthalmic instrument", caption: "Your craft. Your practice. Your legacy.", position: "40% 50%", dark: true },
  },
];

