import { BreadcrumbJsonLd } from '@/components/JsonLd';

export const metadata = {
  title: 'Web, Mobile App & Custom Software Services',
  description:
    'Explore techAyask services: business & e-commerce websites, custom CRM/ERP web applications, Android & iOS mobile apps, UI/UX redesign, managed cloud hosting, and AI workflow automation in transparent INR pricing.',
  alternates: { canonical: '/services' },
  openGraph: {
    title: 'Web, Mobile App & Custom Software Services | techAyask',
    description:
      'End-to-end website development, custom CRM/ERP dashboards, mobile apps, UI/UX redesign & cloud maintenance with transparent INR milestones.',
    url: 'https://techayask.com/services',
  },
};

export default function ServicesLayout({ children }) {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: 'Services', path: '/services' }]} />
      {children}
    </>
  );
}
