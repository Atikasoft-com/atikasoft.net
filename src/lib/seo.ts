import type { Metadata } from "next";

export const siteUrl = "https://atikasoft.net";

/** Full SEO metadata for a page: exact title, description, canonical URL and social previews. */
export function pageMeta({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: "Atika Soft",
      images: [{ url: "/logo.png", width: 1254, height: 1254, alt: "Atika Soft logo" }],
      type: "website",
      locale: "en_US",
    },
    twitter: {
      card: "summary",
      title,
      description,
      images: ["/logo.png"],
    },
  };
}

export const seo = {
  home: pageMeta({
    title: "Atika Soft | Professional Website & Software Development Company",
    description:
      "Atika Soft builds custom websites, web applications, mobile apps and business software — ERP, POS, inventory, hospital, pharmacy, hotel and courier management.",
    path: "/",
  }),
  services: pageMeta({
    title: "Atika Soft | Web Application & Custom Software Development",
    description:
      "Custom web application development, mobile apps, UI/UX design, API integrations, cloud deployment and ongoing support from Atika Soft.",
    path: "/services",
  }),
  software: pageMeta({
    title: "Atika Soft | Website, ERP & Mobile App Development Company",
    description:
      "Ready-made business software: inventory, e-commerce, ERP, hospital, pharmacy, POS, hotel and courier management — customized for your business.",
    path: "/software",
  }),
  technologies: pageMeta({
    title: "Atika Soft | Full-Stack Web & Enterprise Software Solutions",
    description:
      "Atika Soft builds with React, Next.js, Laravel, Inertia.js, Alpine.js, Tailwind CSS, MySQL and Flutter for fast, secure, scalable software.",
    path: "/technologies",
  }),
  process: pageMeta({
    title: "Atika Soft | Custom Web Development & Digital Solutions",
    description:
      "How Atika Soft delivers custom web and software projects: discover, design, develop, launch and long-term support.",
    path: "/process",
  }),
  contact: pageMeta({
    title: "Atika Soft | Contact Us for Website & Software Development",
    description:
      "Contact Atika Soft for website, web application, mobile app and business software development. Call 01764967708 — Pawtana Hat, Pirgacha, Rangpur.",
    path: "/contact",
  }),
};
