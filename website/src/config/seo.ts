// Pure data (no Vite env access) so scripts/postbuild.mjs can import it directly.
export const ORIGIN = 'https://catalitai.com'

export interface PageMeta { path: string; title: string; description: string }

export const PAGES: PageMeta[] = [
  {
    path: '/',
    title: 'Catalit AI | AI Solutions, Custom Software & Enterprise Technology',
    description:
      'Catalit AI is a technology and product engineering company building AI solutions, custom software, web and mobile applications, SaaS products and enterprise and government technology projects.',
  },
  {
    path: '/services',
    title: 'Services | AI Development, Custom Software & Digital Products | Catalit AI',
    description:
      'AI and generative AI solutions, custom and enterprise software, web and mobile development, SaaS and MVP engineering, product strategy and go-to-market, digital transformation and government IT delivery.',
  },
  {
    path: '/industries',
    title: 'Industries | Technology Solutions Across Sectors | Catalit AI',
    description:
      'Technology solutions for government, financial services, healthcare, education, retail, manufacturing, logistics, real estate, startups and professional services.',
  },
  {
    path: '/government-tenders',
    title: 'Government IT Solutions & Tender Partnerships | Catalit AI',
    description:
      'Catalit AI collaborates with government departments, institutions and prime contractors on software, portals, mobile apps and digital transformation, including RFP and tender opportunities.',
  },
  {
    path: '/about',
    title: 'About Catalit AI | Technology-First Engineering Partner',
    description:
      'Catalit AI is a technology-first company focused on practical solutions, disciplined delivery and long-term client relationships.',
  },
  {
    path: '/contact',
    title: 'Discuss Your Project | Contact Catalit AI',
    description:
      'Tell us about your AI, software, web, mobile, SaaS or government technology project. Request a consultation with Catalit AI.',
  },
]
export const NOT_FOUND_META: PageMeta = {
  path: '/404',
  title: 'Page not found | Catalit AI',
  description: 'The page you are looking for could not be found.',
}
