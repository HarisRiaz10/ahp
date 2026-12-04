// Titles and descriptions per page. Used at runtime (tab title) and by vite.config.ts,
// which writes one static HTML file per entry so crawlers get them without running JS.
export const SITE_URL = 'https://info.ahpnavigator.com'

const NOT_FOUND = {
  path: null,
  file: '404.html',
  title: 'Page Not Found — AHP IT Navigator',
  description: 'The page you were looking for does not exist.',
}

export const PAGES = [
  {
    path: '/',
    file: 'index.html',
    title: 'AHP IT Navigator — Asset and Vulnerability Management',
    description:
      'IT asset discovery, vulnerability scanning and license compliance in one platform. Penetration testing, SIEM, PAIM, GRC and AI advice coming soon.',
  },
  {
    path: '/request-demo',
    file: 'request-demo.html',
    title: 'Request a Demo — AHP IT Navigator',
    description:
      'Book a 30-minute AHP IT Navigator demo: IT asset discovery, vulnerability scanning and compliance tracking, tailored to your environment.',
  },
  {
    path: '/privacy',
    file: 'privacy.html',
    title: 'Privacy Policy — AHP IT Navigator',
    description: 'How AHP IT Navigator handles the details you send through this website.',
  },
  NOT_FOUND,
]

export function pageFor(pathname: string) {
  const path = pathname.replace(/\/+$/, '') || '/'
  return PAGES.find((page) => page.path === path) ?? NOT_FOUND
}
