export const metadata = {
  title: 'Private Console',
  description: 'Private internal workspace.',
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },
};

export default function CmsLayout({ children }) {
  return children;
}
