import { BreadcrumbJsonLd } from '@/components/JsonLd';

export const metadata = {
  title: 'About Us — Founders & Engineering Team',
  description:
    'Meet the techAyask leadership and engineering team — Founder Sonu Kumar, Co-Founder Suraj Kumar, CEO Udit Ranjan, Saloni Jaiswal, and Tripti Singh. Transparent software engineering built for client trust.',
  alternates: { canonical: '/about' },
  openGraph: {
    title: 'About techAyask — Founders & Core Engineering Team',
    description:
      'Learn about techAyask’s mission, engineering standards, and leadership team led by Founder Sonu Kumar, Co-Founder Suraj Kumar, and CEO Udit Ranjan.',
    url: 'https://techayask.com/about',
  },
};

export default function AboutLayout({ children }) {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: 'About Us', path: '/about' }]} />
      {children}
    </>
  );
}
