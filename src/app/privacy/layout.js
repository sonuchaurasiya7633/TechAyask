import { BreadcrumbJsonLd } from '@/components/JsonLd';

export const metadata = {
  title: 'Privacy & Data Protection Policy',
  description:
    'How techAyask collects, protects, and handles client inquiries, NDA confidentiality, and data security under Indian DPDP & global privacy standards.',
  alternates: { canonical: '/privacy' },
  openGraph: {
    title: 'Privacy & Data Protection Policy | techAyask',
    description:
      'Transparent privacy policy covering inquiry data, NDA protection, zero tracking ads, and data deletion rights at techAyask.',
    url: 'https://techayask.com/privacy',
  },
};

export default function PrivacyLayout({ children }) {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: 'Privacy Policy', path: '/privacy' }]} />
      {children}
    </>
  );
}
