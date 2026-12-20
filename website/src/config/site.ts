/**
 * Central, editable site configuration.
 * Only facts we actually have appear on the site. Do not add details (phone, address, registrations)
 * until they are real and verified.
 */
export const SITE = {
  name: 'Catalit AI',
  domain: 'catalitai.com',
  url: 'https://catalitai.com',
  tagline: 'Building Intelligent Digital Solutions',
  description:
    'Catalit AI is a technology and product engineering company building AI solutions, custom software, digital products and enterprise and government technology projects.',
  // Contact – driven by env vars so nothing is hard-coded in the repo.
  email: (import.meta.env.VITE_CONTACT_EMAIL as string | undefined) || 'catalit.global@gmail.com',
  // Only a real https:// URL counts as an endpoint; anything else (e.g. an email by mistake) falls back to mailto.
  formEndpoint: /^https:\/\//.test(String(import.meta.env.VITE_FORM_ENDPOINT ?? '').trim()) ? String(import.meta.env.VITE_FORM_ENDPOINT).trim() : '',
  allowAttachments: import.meta.env.VITE_FORM_ALLOW_ATTACHMENTS === 'true',
} as const

export const NAV = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/industries', label: 'Industries' },
  { to: '/government-tenders', label: 'Government & Enterprises' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
] as const
