import { BreadcrumbJsonLd } from '@/components/JsonLd';

export const metadata = {
  title: 'Contact Us — Free Project Quote in INR',
  description:
    'Start your website, e-commerce store, mobile app, or custom software project with techAyask. Submit a quick 20-second brief and get a fixed INR quote within 4 hours.',
  alternates: { canonical: '/contact' },
  openGraph: {
    title: 'Contact techAyask — Get a Free INR Project Quote',
    description:
      'Share your project requirements in 20 seconds and receive a written scope, timeline, and transparent INR estimate.',
    url: 'https://techayask.com/contact',
  },
};

export default function ContactLayout({ children }) {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: 'Contact', path: '/contact' }]} />
      {children}
    </>
  );
}
