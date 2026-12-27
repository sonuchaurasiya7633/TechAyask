import { BreadcrumbJsonLd } from '@/components/JsonLd';

export const metadata = {
  title: 'Portfolio & Case Studies — Real Business Software',
  description:
    'See how techAyask builds B2B order & inventory portals, clinic appointment systems, and fast D2C e-commerce storefronts with custom admin CMS.',
  alternates: { canonical: '/work' },
  openGraph: {
    title: 'Portfolio & Case Studies | techAyask',
    description:
      'Real-world web applications, e-commerce platforms, and custom portals engineered by techAyask.',
    url: 'https://techayask.com/work',
  },
};

export default function WorkLayout({ children }) {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: 'Our Work', path: '/work' }]} />
      {children}
    </>
  );
}
