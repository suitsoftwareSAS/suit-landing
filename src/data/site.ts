// Single source of truth for the company facts used in metadata and structured data.
export const SITE_URL = "https://suitsoftware.com";
export const ORG_ID = `${SITE_URL}/#organization`;

export const company = {
  name: "Suit Software",
  legalName: "SUITSOFTWARE S.A.S.",
  email: "contact@suitsoftware.com",
  phone: "+593995710255",
  cities: ["Loja", "Cuenca", "Quito"],
};

export const organizationSchema = {
  "@type": "ProfessionalService",
  "@id": ORG_ID,
  name: company.name,
  alternateName: ["SuitSoftware", "Suit Software Ecuador"],
  legalName: company.legalName,
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/logo-512.png`,
  image: `${SITE_URL}/og-image.png`,
  description:
    "Empresa ecuatoriana de desarrollo de software a la medida, especializada en crear productos mínimos viables (MVP), aplicaciones móviles y plataformas web.",
  email: company.email,
  telephone: company.phone,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Loja",
    addressRegion: "Loja",
    addressCountry: "EC",
  },
  areaServed: { "@type": "Country", name: "Ecuador" },
  knowsLanguage: ["es", "en"],
  knowsAbout: [
    "Desarrollo de software a medida",
    "Producto mínimo viable (MVP)",
    "Desarrollo de aplicaciones móviles",
    "Desarrollo web",
    "Diseño UI/UX",
    "AWS",
  ],
  owns: [
    { "@type": "SoftwareApplication", name: "Upoints", url: "https://upoints.ec/", applicationCategory: "BusinessApplication", operatingSystem: "Web, iOS, Android" },
    { "@type": "SoftwareApplication", name: "Propi", url: "https://propi.suitsoftware.com/", applicationCategory: "BusinessApplication", operatingSystem: "Web" },
  ],
};

export interface Crumb {
  name: string;
  path: string;
}

export const breadcrumbSchema = (crumbs: Crumb[]) => ({
  "@type": "BreadcrumbList",
  itemListElement: crumbs.map((crumb, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: crumb.name,
    item: `${SITE_URL}${crumb.path}`,
  })),
});

export interface Faq {
  question: string;
  answer: string;
}

export const faqSchema = (faqs: Faq[]) => ({
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
});
