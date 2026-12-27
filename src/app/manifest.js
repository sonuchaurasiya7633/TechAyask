export default function manifest() {
  return {
    name: 'techAyask — Build • Innovate • Grow',
    short_name: 'techAyask',
    description:
      'Custom web development, e-commerce platforms, CRM/ERP software, and mobile app engineering in India.',
    start_url: '/',
    display: 'standalone',
    background_color: '#0A0A0A',
    theme_color: '#5CE614',
    icons: [
      {
        src: '/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
      {
        src: '/techayask.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };
}
