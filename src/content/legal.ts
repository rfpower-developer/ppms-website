/**
 * Legal pages for the PPMS marketing website: privacy policy, terms of use and cookie policy.
 *
 * Scope: these cover THIS website only (the marketing site and its demo request form).
 * The PPMS application at ppmsai.com (shown in-app as "RF Health") has its own Privacy Policy and Terms of Service,
 * which these pages link to and are written to be consistent with (same data fiduciary, grievance process,
 * governing law and courts).
 *
 * Facts these pages rely on. Update the text if any of them change:
 *  - Google Analytics 4 (measurement ID in src/lib/analytics.ts) loads only after a visitor accepts the cookie banner.
 *    Until then the site sets no cookies and sends nothing to Google. There are no advertising or retargeting tags.
 *  - Fonts are self-hosted (next/font), so no requests go to Google Fonts at runtime.
 *  - The demo form either opens the visitor's email app (formEndpoint empty) or posts to a form service.
 *
 * TODO: have these reviewed by legal counsel before launch. They're drafts written to match the live app's policies,
 * not legal advice.
 *
 * Formatting: each block is a paragraph (string) or a bullet list ({ list: [...] }).
 * Inline links use [text](url).
 */

import { contact, site } from "./site";

export type Block = string | { list: string[] };
export type Section = { heading: string; blocks: Block[] };
export type LegalDoc = { slug: string; title: string; description: string; updated: string; intro: Block[]; sections: Section[] };

const UPDATED = "16 November 2026";
const ANALYTICS_UPDATED = "15 December 2026";
const COMPANY = "RAPDFLY PRIVATE LIMITED";
const APP_PRIVACY = "https://ppmsai.com/privacy";
const APP_TERMS = "https://ppmsai.com/terms";
const EMAIL = contact.email;

const grievance: Section = {
  heading: "Grievance officer and contact",
  blocks: [
    "If you have a question, concern or complaint about how we handle your personal data, or want to exercise any of your rights, contact our Grievance Officer:",
    {
      list: [
        `${COMPANY}`,
        `Email: [${EMAIL}](mailto:${EMAIL})`,
        `Phone: ${contact.phone}`,
        "Bengaluru, Karnataka, India", // TODO: add the registered office address if it should be published.
      ],
    },
    "We'll acknowledge your grievance within 7 business days and aim to resolve it within 30 days. If it isn't resolved to your satisfaction, you may escalate it to the Data Protection Board of India once it is established under the Digital Personal Data Protection Act, 2023.",
  ],
};

export const privacy: LegalDoc = {
  slug: "privacy",
  title: "Privacy policy",
  description: "How the PPMS website collects, uses and protects your personal data.",
  updated: ANALYTICS_UPDATED,
  intro: [
    `This website is operated by ${COMPANY} ("Rapdfly", "we", "us"), the company behind PPMS, the Private Patient Management System for ophthalmology. This policy explains what personal data this website collects, why, and what rights you have.`,
    `This policy covers the PPMS website only. The PPMS application at ppmsai.com, including any patient records managed in it, is covered by its own [Privacy Policy](${APP_PRIVACY}).`,
  ],
  sections: [
    {
      heading: "Summary",
      blocks: [
        {
          list: [
            "We collect personal data only when you choose to contact us or request a demo.",
            "We use Google Analytics to count visits, but only if you accept analytics cookies. If you decline, nothing is sent to Google.",
            "We don't use advertising or retargeting on this website.",
            "We don't sell or rent your personal data, and we don't use it for advertising.",
            "This website never asks for patient information. Please don't send any through the demo form, email or WhatsApp.",
          ],
        },
      ],
    },
    {
      heading: "Data we collect",
      blocks: [
        "When you request a demo or contact us, we collect what you give us:",
        { list: ["Your name", "Your clinic or hospital", "Your phone or WhatsApp number and/or email address", "Anything you write in the message field"] },
        "When you visit the website, our hosting provider automatically records standard technical information in server logs, such as your IP address, browser type, the pages requested and the time of the request. These logs are used only to keep the website secure and working, and are kept for a limited period.",
        "If you accept analytics cookies, Google Analytics also collects information about how you use the website: the pages you view, how long you stay, the links you click, your approximate location (city level), your device and browser type, and how you reached the website. We ask Google to shorten your IP address, and we don't send your name, email, phone number or anything you type into the demo form to Google Analytics.",
        "We don't collect sensitive personal data, health information, payment details or government identifiers through this website.",
      ],
    },
    {
      heading: "How we use your data",
      blocks: [
        {
          list: [
            "To respond to your demo request or enquiry and arrange a walkthrough of PPMS",
            "To follow up about PPMS after your demo, which you can ask us to stop at any time",
            "To understand how the website is used and improve it, using analytics, only if you accept analytics cookies",
            "To keep the website secure, prevent abuse and fix problems",
            "To meet legal obligations",
          ],
        },
        "We use your data only for these purposes. We won't use it for a new or materially different purpose without telling you first and, where required, asking for your consent.",
      ],
    },
    {
      heading: "Legal basis",
      blocks: [
        "We process the details you submit on the basis of your consent, which you give by sending us a demo request or contacting us. You can withdraw it at any time by emailing us, and we'll stop processing your data within 7 business days unless the law requires us to keep it. We use analytics only with your consent, which you give by accepting analytics cookies in the cookie banner. You can withdraw it at any time through Cookie settings in the website footer. We process server logs for legitimate uses permitted by law, including security and the operation of the website.",
      ],
    },
    {
      heading: "How your request reaches us",
      blocks: [
        `Depending on how the website is set up, the demo form either opens your own email app with a message addressed to ${EMAIL}, or sends your details to us through a secure form-processing service that acts on our instructions. If you contact us by email or WhatsApp, that message is also handled by your email or messaging provider under their own terms and privacy policies.`,
      ],
    },
    {
      heading: "Sharing your data",
      blocks: [
        "We share personal data only with service providers that help us run the website and respond to you. These are our website hosting provider, our email provider, Google (Google Analytics, only if you accept analytics cookies) and, if used, a form-processing service. They act as data processors on our instructions and may not use your data for their own purposes.",
        "We may also disclose data where the law requires it, or to protect the rights, safety and security of our users, the public or Rapdfly. We don't share your data with advertisers, data brokers, pharmaceutical companies or insurers.",
      ],
    },
    {
      heading: "Retention",
      blocks: [
        // TODO: confirm retention periods with the team.
        "We keep demo requests and related correspondence for as long as needed to respond to you and follow up, and for up to 24 months after our last contact with you unless you become a customer. Customer data is then governed by the PPMS application's Privacy Policy. Server logs are kept for a short period for security. When data is no longer needed, we delete or anonymise it.",
      ],
    },
    {
      heading: "Security",
      blocks: [
        "The website is served only over encrypted connections (HTTPS). Access to the enquiries we receive is limited to the people who need it to respond to you. No system is completely secure, but we take reasonable technical and organisational measures to protect your data, and we will notify you and the relevant authorities of a personal data breach as required by law.",
      ],
    },
    {
      heading: "Your rights",
      blocks: [
        "Under the Digital Personal Data Protection Act, 2023 and other applicable law, you have the right to:",
        {
          list: [
            "Ask for a summary of the personal data we hold about you and how it is used",
            "Ask us to correct or complete inaccurate data",
            "Ask us to erase your data, subject to any legal obligation to keep it",
            "Withdraw consent at any time",
            "Raise a grievance and have it addressed",
            "Nominate another person to exercise your rights in the event of your death or incapacity",
          ],
        },
        `To exercise any of these rights, email [${EMAIL}](mailto:${EMAIL}). We may ask you to verify your identity before acting on a request.`,
      ],
    },
    {
      heading: "Data location",
      blocks: [
        // TODO: confirm the hosting region of the marketing website.
        "If you accept analytics cookies, Google Analytics data is processed by Google, which may store it on servers outside India. This website is a static site served through a hosting provider, which may deliver pages from servers close to you. Enquiries you send us are handled by our team in India. Patient data in the PPMS application is stored in India, as described in the application's Privacy Policy.",
      ],
    },
    {
      heading: "Children",
      blocks: ["This website is intended for healthcare professionals and practice owners. It isn't directed at anyone under 18, and we don't knowingly collect personal data from children through it."],
    },
    {
      heading: "Cookies",
      blocks: ["This website sets analytics cookies only if you accept them. See our [Cookie policy](/legal/cookies) for details."],
    },
    {
      heading: "Changes to this policy",
      blocks: ['We may update this policy from time to time. The "Last updated" date at the top shows when it last changed. If a change materially affects how we use personal data you have already given us, we will tell you before it takes effect.'],
    },
    grievance,
  ],
};

export const terms: LegalDoc = {
  slug: "terms",
  title: "Terms and conditions",
  description: "The terms that apply when you use the PPMS website.",
  updated: UPDATED,
  intro: [
    `These terms govern your use of the PPMS website, which is operated by ${COMPANY} ("Rapdfly", "we", "us"). By using the website, you agree to them. If you don't agree, please don't use the website.`,
    `These terms cover the website only. Use of the PPMS application at ppmsai.com, including any subscription, is governed by the separate [PPMS Terms of Service](${APP_TERMS}) and [Privacy Policy](${APP_PRIVACY}).`,
  ],
  sections: [
    {
      heading: "About this website",
      blocks: [
        "This website describes PPMS, practice management software for ophthalmology clinics and hospitals, and lets you request a demo. It is intended for doctors, healthcare professionals and practice owners.",
      ],
    },
    {
      heading: "Not medical advice",
      blocks: [
        "The anatomy and clinical information on this website is general and educational. It is part of how we explain the product, and it isn't medical advice, diagnosis or treatment. Don't rely on it to make clinical decisions. Anatomical images on this website are artistic renderings created for illustration.",
      ],
    },
    {
      heading: "Product information",
      blocks: [
        "We describe PPMS as accurately as we can, but features, modules, availability and pricing may change and may differ by plan or deployment. Interface images on this website use sample data and are for illustration. Nothing on this website is an offer or a contract; the features and terms that apply to you are those in your PPMS subscription and the PPMS Terms of Service.",
        "Requesting a demo doesn't commit you to anything, and it doesn't create an account or a subscription.",
      ],
    },
    {
      heading: "Acceptable use",
      blocks: [
        "When using this website, you agree not to:",
        {
          list: [
            "Submit patient information or any other sensitive personal data through the demo form, email or WhatsApp",
            "Submit false information or impersonate anyone",
            "Attempt to gain unauthorised access to the website, its servers or any connected system",
            "Interfere with the website's operation, including by introducing malicious code or overloading it",
            "Scrape, copy or reuse the website's content for commercial purposes without our written permission",
          ],
        },
      ],
    },
    {
      heading: "Intellectual property",
      blocks: [
        "The website and its content, including text, design, graphics, images, interface designs, the PPMS name and logos, are owned by or licensed to Rapdfly and are protected by intellectual property laws. You may view and share links to the website for your own information. Any other use requires our prior written permission.",
      ],
    },
    {
      heading: "Third-party services and links",
      blocks: [
        "The website may link to or open third-party services, such as WhatsApp, your email app or the PPMS application. We aren't responsible for third-party services, their content or their privacy practices, and your use of them is governed by their own terms.",
      ],
    },
    {
      heading: "Disclaimer",
      blocks: [
        'The website is provided "as is" and "as available". To the extent permitted by law, we make no warranties of any kind about the website, including that it will be uninterrupted, error-free or free of harmful components, or that its content is complete or current.',
      ],
    },
    {
      heading: "Limitation of liability",
      blocks: [
        "To the extent permitted by law, Rapdfly will not be liable for any indirect, incidental, special or consequential loss, or for any loss of data, profit or goodwill, arising from your use of or inability to use the website or reliance on its content. Nothing in these terms limits liability that cannot be limited under applicable law.",
      ],
    },
    {
      heading: "Indemnity",
      blocks: ["You agree to indemnify Rapdfly against claims, losses and costs arising from your breach of these terms or your misuse of the website."],
    },
    {
      heading: "Privacy",
      blocks: ["How we handle personal data collected through the website is described in our [Privacy policy](/legal/privacy) and [Cookie policy](/legal/cookies)."],
    },
    {
      heading: "Changes to these terms",
      blocks: ['We may update these terms from time to time. The "Last updated" date at the top shows when they last changed. Continued use of the website after a change means you accept the updated terms.'],
    },
    {
      heading: "Governing law and disputes",
      blocks: [
        `These terms are governed by the laws of India. Please contact us first at [${EMAIL}](mailto:${EMAIL}) so we can try to resolve any dispute informally. If that isn't possible, the courts of Bengaluru, Karnataka, India will have exclusive jurisdiction.`,
      ],
    },
    {
      heading: "Contact",
      blocks: [
        {
          list: [COMPANY, `Email: [${EMAIL}](mailto:${EMAIL})`, `Phone and WhatsApp: ${contact.phone}`, "Bengaluru, Karnataka, India"],
        },
      ],
    },
  ],
};

export const cookies: LegalDoc = {
  slug: "cookies",
  title: "Cookie policy",
  description: "The PPMS website uses Google Analytics cookies only if you accept them. Here's what that means and how to change your choice.",
  updated: ANALYTICS_UPDATED,
  intro: [
    `This policy explains how the PPMS website, operated by ${COMPANY}, uses cookies and similar technologies. The short version: we use Google Analytics cookies only if you accept them, and nothing else.`,
  ],
  sections: [
    {
      heading: "What cookies are",
      blocks: [
        "Cookies are small text files a website stores in your browser. Similar technologies include local storage, pixels and device fingerprinting. They can be used to keep you signed in, remember preferences, or track you across websites.",
      ],
    },
    {
      heading: "Cookies on this website",
      blocks: [
        "When you first visit, we show a banner asking whether you accept analytics cookies. They stay off unless you accept. Until you choose, and if you decline, this website sets no cookies and sends nothing to Google.",
        "If you accept, we load Google Analytics 4, provided by Google. It sets the following cookies on your device:",
        {
          list: [
            "_ga: tells visits from different people apart using a random identifier (up to 2 years)",
            "_ga_ followed by an identifier: keeps track of your current visit (up to 2 years)",
          ],
        },
        "Through Google Analytics we see which pages are viewed, how long visitors stay, which links and buttons are clicked (such as Book a demo and Sign in), the approximate location of visitors (city level), device and browser type, and how visitors reached the website. We ask Google to shorten IP addresses. We don't send your name, email address, phone number or anything you type into forms to Google Analytics, and we don't use it for advertising.",
        "We also save your choice (accepted or declined) in your browser's local storage, under the name ppms_site_consent, so we don't ask you again on each visit.",
        {
          list: [
            "No advertising or retargeting tags",
            "No social media widgets that track you",
            "Fonts and images are served from our own website, so loading a page doesn't send your data to font or image providers",
          ],
        },
      ],
    },
    {
      heading: "Changing your choice",
      blocks: [
        "You can change your mind at any time. Select \"Cookie settings\" in the footer of any page and choose Accept or Decline. If you decline after accepting, we stop Google Analytics and remove its cookies from this website. Your choice applies to this browser only.",
      ],
    },
    {
      heading: "Third-party services you choose to use",
      blocks: [
        "Some links on this website open other services, such as WhatsApp, your email app or the PPMS application. Those services may set their own cookies once you're on them, under their own policies.",
        `The PPMS application at ppmsai.com uses a secure session cookie to keep you signed in, and lets you choose optional cookie categories. This is described in the application's [Privacy Policy](${APP_PRIVACY}).`,
      ],
    },
    {
      heading: "Managing cookies in your browser",
      blocks: [
        "Most browsers let you view, block and delete cookies in their settings. Blocking cookies won't stop this website from working. If you block the analytics cookies, we simply won't count your visit.",
      ],
    },
    {
      heading: "Contact",
      blocks: [`Questions about this policy? Email [${EMAIL}](mailto:${EMAIL}).`],
    },
  ],
};

export const legalDocs = { privacy, terms, cookies };
export const legalSiteName = site.name;
