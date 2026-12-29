import { SERVICES, FAQS, FALLBACK_BOOTSTRAP } from '@/data/companyData';

const SITE_URL = 'https://techayask.com';

export function GlobalJsonLd() {
  const settings = FALLBACK_BOOTSTRAP.settings;

  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: 'techAyask',
        alternateName: 'TechAyask Software & Web Engineering',
        url: SITE_URL,
        logo: {
          '@type': 'ImageObject',
          url: `${SITE_URL}/icon-512.png`,
          width: 512,
          height: 512,
        },
        description:
          'techAyask is a software and web engineering company in India building high-converting business websites, e-commerce storefronts, custom web applications, CRM/ERP portals, mobile apps, and AI automations.',
        email: settings.contactEmail,
        telephone: settings.contactPhone,
        founder: [
          { '@type': 'Person', name: 'Sonu Kumar', jobTitle: 'Founder' },
          { '@type': 'Person', name: 'Suraj Kumar', jobTitle: 'Co-Founder' },
        ],
        employee: [
          { '@type': 'Person', name: 'Udit Ranjan', jobTitle: 'CEO & Lead Architect' },
          { '@type': 'Person', name: 'Saloni Jaiswal', jobTitle: 'UI/UX & Frontend Lead' },
          { '@type': 'Person', name: 'Tripti Singh', jobTitle: 'Backend & Client Lead' },
        ],
        areaServed: [
          { '@type': 'Country', name: 'India' },
          { '@type': 'Place', name: 'Worldwide' },
        ],
        contactPoint: [
          {
            '@type': 'ContactPoint',
            telephone: settings.contactPhone,
            email: settings.contactEmail,
            contactType: 'sales',
            availableLanguage: ['English', 'Hindi'],
          },
        ],
      },
      {
        '@type': 'ProfessionalService',
        '@id': `${SITE_URL}/#service`,
        name: 'techAyask',
        url: SITE_URL,
        image: `${SITE_URL}/opengraph-image`,
        telephone: settings.contactPhone,
        email: settings.contactEmail,
        priceRange: '₹₹',
        address: {
          '@type': 'PostalAddress',
          addressCountry: 'IN',
        },
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Software & Web Development Services',
          itemListElement: SERVICES.map((svc, index) => ({
            '@type': 'Offer',
            position: index + 1,
            itemOffered: {
              '@type': 'Service',
              name: svc.title,
              description: svc.shortDesc,
              url: `${SITE_URL}/services`,
              provider: { '@id': `${SITE_URL}/#organization` },
            },
          })),
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: 'techAyask',
        alternateName: ['TechAyask', 'techayask.com'],
        description:
          'Build • Innovate • Grow — Custom Websites, E-Commerce, CRM/ERP Software & Mobile Apps.',
        publisher: { '@id': `${SITE_URL}/#organization` },
        inLanguage: 'en-IN',
      },
      {
        '@type': 'FAQPage',
        '@id': `${SITE_URL}/#faq`,
        mainEntity: FAQS.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a,
          },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
}

export function BreadcrumbJsonLd({ items }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: SITE_URL,
      },
      ...items.map((item, idx) => ({
        '@type': 'ListItem',
        position: idx + 2,
        name: item.name,
        item: `${SITE_URL}${item.path}`,
      })),
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
