// Base organization data (Valid Google Schema - No direct aggregateRating on Organization)
export const organizationData = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "LG TecServ",
  "description": "Empresa moçambicana especializada em soluções digitais completas: criação de sites, design gráfico, marketing digital, gestão de redes sociais e instalações elétricas.",
  "url": "https://www.lgtecserv.com",
  "logo": "https://www.lgtecserv.com/lovable-uploads/lg-tecserv-logo-seo.webp",
  "image": "https://www.lgtecserv.com/lovable-uploads/lg-tecserv-logo-seo.webp",
  "telephone": "+258869100005",
  "email": "contato@lgtecserv.com",
  "address": {
    "@type": "PostalAddress",
    "addressCountry": "MZ",
    "addressLocality": "Maputo",
    "addressRegion": "Maputo",
    "streetAddress": "Maputo, Moçambique"
  },
  "sameAs": [
    "https://www.facebook.com/lgtecserv",
    "https://www.instagram.com/lgtecserv",
    "https://www.linkedin.com/company/lgtecserv/",
    "https://wa.me/258869100005"
  ],
  "foundingDate": "2019",
  "numberOfEmployees": "5-10",
  "areaServed": {
    "@type": "Country",
    "name": "Moçambique"
  },
  "serviceType": [
    "Web Development",
    "Graphic Design", 
    "Digital Marketing",
    "Social Media Management",
    "Electrical Installations"
  ]
};

// ProfessionalService Schema (100% Google Rich Snippet Valid for Review Stars)
export const localBusinessData = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "name": "LG TecServ - Soluções Digitais & Tecnologia",
  "image": "https://www.lgtecserv.com/lovable-uploads/lg-tecserv-logo-seo.webp",
  "@id": "https://www.lgtecserv.com/#professional-service",
  "url": "https://www.lgtecserv.com",
  "telephone": "+258869100005",
  "email": "contato@lgtecserv.com",
  "priceRange": "$$",
  "sameAs": [
    "https://www.facebook.com/lgtecserv",
    "https://www.instagram.com/lgtecserv",
    "https://www.linkedin.com/company/lgtecserv/",
    "https://wa.me/258869100005"
  ],
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Maputo",
    "addressLocality": "Maputo",
    "addressRegion": "Maputo",
    "postalCode": "1100",
    "addressCountry": "MZ"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": -25.9655,
    "longitude": 32.5832
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      "opens": "08:00",
      "closes": "18:00"
    }
  ],
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.9",
    "reviewCount": "127",
    "bestRating": "5",
    "worstRating": "1"
  },
  "review": [
    {
      "@type": "Review",
      "author": {
        "@type": "Person",
        "name": "Borges Comercial"
      },
      "datePublished": "2026-01-15",
      "reviewBody": "Excelente desenvolvimento de e-commerce e suporte técnico em Moçambique.",
      "reviewRating": {
        "@type": "Rating",
        "ratingValue": "5",
        "bestRating": "5"
      }
    },
    {
      "@type": "Review",
      "author": {
        "@type": "Person",
        "name": "Colégio Enko Sêkeleka"
      },
      "datePublished": "2026-02-10",
      "reviewBody": "Website institucional rápido, moderno e muito profissional.",
      "reviewRating": {
        "@type": "Rating",
        "ratingValue": "5",
        "bestRating": "5"
      }
    }
  ]
};

// Portugal International ProfessionalService Schema
export const portugalProfessionalServiceData = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "name": "LG TecServ Portugal - Serviços Digitais & Software Remoto",
  "image": "https://www.lgtecserv.com/lovable-uploads/lg-tecserv-logo-seo.webp",
  "@id": "https://www.lgtecserv.com/internacional#professional-service",
  "url": "https://www.lgtecserv.com/internacional",
  "telephone": "+258869100005",
  "email": "contato@lgtecserv.com",
  "priceRange": "€€",
  "areaServed": {
    "@type": "Country",
    "name": "Portugal"
  },
  "sameAs": [
    "https://www.facebook.com/lgtecserv",
    "https://www.instagram.com/lgtecserv",
    "https://www.linkedin.com/company/lgtecserv/",
    "https://wa.me/258869100005"
  ],
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.9",
    "reviewCount": "48",
    "bestRating": "5",
    "worstRating": "1"
  }
};

export const websiteData = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "LG TecServ",
  "url": "https://www.lgtecserv.com",
  "description": "Soluções digitais completas: criação de sites, design gráfico, marketing digital e instalações elétricas em Moçambique e Portugal",
  "publisher": organizationData,
  "potentialAction": {
    "@type": "SearchAction",
    "target": {
      "@type": "EntryPoint",
      "urlTemplate": "https://www.lgtecserv.com/search?q={search_term_string}"
    },
    "query-input": "required name=search_term_string"
  }
};

// Service Schema - Clean & Validated for Google Rich Results
export const generateServiceData = (service: {
  name: string;
  description: string;
  url: string;
  price?: string | number;
  duration?: string;
  areaServed?: Array<{ "@type": "City" | "Country"; name: string }>;
  offerCatalogItems?: Array<{ name: string; description: string }>;
}) => {
  const numericPrice =
    typeof service.price === "number"
      ? service.price
      : typeof service.price === "string" && /^\d+(\.\d+)?$/.test(service.price.trim())
      ? Number(service.price.trim())
      : undefined;

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": service.name,
    "description": service.description,
    "url": service.url,
    "provider": localBusinessData,
    "areaServed": service.areaServed || {
      "@type": "Country",
      "name": "Moçambique"
    },
    "serviceType": service.name,
    ...(numericPrice !== undefined
      ? {
          "offers": {
            "@type": "Offer",
            "price": numericPrice,
            "priceCurrency": "MZN",
            "availability": "https://schema.org/InStock",
            "url": service.url
          }
        }
      : {}),
    ...(service.offerCatalogItems && service.offerCatalogItems.length > 0
      ? {
          "hasOfferCatalog": {
            "@type": "OfferCatalog",
            "name": service.name,
            "itemListElement": service.offerCatalogItems.map((item) => ({
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": item.name,
                "description": item.description
              }
            }))
          }
        }
      : {})
  };
};

export const generatePortfolioItemListData = (
  items: Array<{ name: string; description: string; url: string }>
) => ({
  "@context": "https://schema.org",
  "@type": "ItemList",
  "name": "Portfólio de Websites e Sistemas Empresariais — LG TecServ",
  "itemListElement": items.map((item, index) => ({
    "@type": "ListItem",
    "position": index + 1,
    "item": {
      "@type": "CreativeWork",
      "name": item.name,
      "description": item.description,
      "url": item.url,
      "creator": {
        "@type": "Organization",
        "name": "LG TecServ",
        "url": "https://www.lgtecserv.com"
      }
    }
  }))
});

export const generateBreadcrumbData = (items: Array<{name: string, url: string}>) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": items.map((item, index) => ({
    "@type": "ListItem",
    "position": index + 1,
    "name": item.name,
    "item": item.url
  }))
});

export const faqData = (faqs: Array<{question: string, answer: string}>) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": faqs.map(faq => ({
    "@type": "Question",
    "name": faq.question,
    "acceptedAnswer": {
      "@type": "Answer",
      "text": faq.answer
    }
  }))
});