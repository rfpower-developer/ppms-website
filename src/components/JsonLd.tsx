import { site, doctor, faq } from "@/content/site";

/** SoftwareApplication + Person (doctor) + Organization + FAQPage structured data. */
export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "@id": `${site.url}/#software`,
        name: "PPMS",
        alternateName: site.fullName,
        applicationCategory: "MedicalApplication",
        applicationSubCategory: "Ophthalmology practice management",
        operatingSystem: "Web, Android, iOS",
        description: site.description,
        inLanguage: "en-IN",
        areaServed: { "@type": "Country", name: "India" },
        url: site.url,
        image: `${site.url}/assets/og-image.jpg`,
        creator: { "@id": `${site.url}/#doctor` },
        publisher: { "@id": `${site.url}/#org` },
        audience: { "@type": "MedicalAudience", audienceType: "Ophthalmologists and eye clinics" },
        featureList: [
          "Patient registration",
          "Appointments and OPD queue",
          "Ophthalmic EMR: visual acuity, refraction, IOP, slit-lamp and fundus",
          "Surgery and IOL records",
          "Investigations and imaging",
          "Billing, pharmacy and optical",
          "Reports, reminders and analytics",
          "Role-based access",
        ],
        // TODO: add "offers" once pricing is public.
      },
      {
        "@type": "Person",
        "@id": `${site.url}/#doctor`,
        name: doctor.name,
        jobTitle: "Ophthalmologist",
        description: doctor.role,
        hasCredential: [doctor.qualification, doctor.registration],
        // TODO: add worksFor (clinic name and city) once known.
        image: `${site.url}${doctor.photo}`,
      },
      {
        "@type": "Organization",
        "@id": `${site.url}/#org`,
        name: site.company,
        url: site.companyUrl,
        address: { "@type": "PostalAddress", addressLocality: site.companyCity, addressCountry: "IN" },
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: "PPMS",
        inLanguage: "en-IN",
        publisher: { "@id": `${site.url}/#org` },
      },
      {
        "@type": "FAQPage",
        mainEntity: faq.items.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a.replace(/\s*\[TODO:[^\]]*\]/g, "") },
        })),
      },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
