import { Inter, Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { AuthProvider } from '@/context/AuthContext';
import { SiteProvider } from '@/context/SiteContext';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-jakarta',
});

const mono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-mono',
});

export const metadata = {
  title: 'techAyask — Build • Innovate • Grow | Web & Software Engineering',
  description:
    'techAyask builds high-converting business websites, e-commerce platforms, custom web applications, mobile apps, and scalable software solutions.',
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jakarta.variable} ${mono.variable} scroll-smooth`}
    >
      <body className="bg-white text-[#0F172A] antialiased selection:bg-[#5CE614]/30 selection:text-black">
        <AuthProvider>
          <SiteProvider>{children}</SiteProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
