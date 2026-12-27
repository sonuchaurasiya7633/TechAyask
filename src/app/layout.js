import { Inter, Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { AuthProvider } from '@/context/AuthContext';
import { SiteProvider } from '@/context/SiteContext';
import { GlobalJsonLd } from '@/components/JsonLd';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
});

const mono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-mono',
  display: 'swap',
});

const SITE_URL = 'https://techayask.com';
const GOOGLE_VERIFICATION = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined;

export const viewport = {
  themeColor: '#0A0A0A',
  width: 'device-width',
  initialScale: 1,
};

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'techAyask — Web Development, Custom Software & Mobile App Company in India',
    template: '%s | techAyask',
  },
  description:
    'techAyask builds fast, high-converting business websites, e-commerce stores, custom web applications, CRM/ERP dashboards, Android & iOS apps, and AI automations with transparent INR pricing and 100% source code ownership.',
  applicationName: 'techAyask',
  keywords: [
    'techAyask',
    'techayask.com',
    'web development company India',
    'custom software development India',
    'business website development',
    'e-commerce website development India',
    'custom CRM ERP software India',
    'Next.js development agency',
    'MERN stack development company',
    'Android iOS mobile app development',
    'website redesign UI UX agency',
    'AI workflow automation India',
    'Sonu Kumar techAyask',
  ],
  authors: [
    { name: 'Sonu Kumar', url: `${SITE_URL}/about` },
    { name: 'techAyask Engineering Team', url: SITE_URL },
  ],
  creator: 'techAyask',
  publisher: 'techAyask',
  category: 'technology',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: SITE_URL,
    siteName: 'techAyask',
    title: 'techAyask — Build • Innovate • Grow | Web & Software Engineering',
    description:
      'Custom business websites, e-commerce storefronts, CRM/ERP web apps, mobile apps & AI automation. Transparent INR pricing & 100% code ownership.',
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'techAyask — Build • Innovate • Grow | Web & Software Engineering',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'techAyask — Web Development & Custom Software Company',
    description:
      'High-converting websites, e-commerce platforms, custom CRM/ERP software & mobile apps built in India.',
    images: ['/twitter-image'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  ...(GOOGLE_VERIFICATION
    ? {
        verification: {
          google: GOOGLE_VERIFICATION,
        },
      }
    : {}),
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/techayask.png', type: 'image/png' },
    ],
    apple: [{ url: '/techayask.png' }],
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en-IN"
      className={`${inter.variable} ${jakarta.variable} ${mono.variable} scroll-smooth`}
    >
      <body className="bg-white text-[#0F172A] antialiased selection:bg-[#5CE614]/30 selection:text-black">
        <GlobalJsonLd />
        <AuthProvider>
          <SiteProvider>{children}</SiteProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
