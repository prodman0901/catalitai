/**
 * Central, editable site configuration.
 * Anything marked PLACEHOLDER must be replaced with verified company information
 * before launch. Nothing here should be invented on the company's behalf.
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
  phone: (import.meta.env.VITE_CONTACT_PHONE as string | undefined) || '',
  // Only a real https:// URL counts as an endpoint; anything else (e.g. an email by mistake) falls back to mailto.
  formEndpoint: /^https:\/\//.test(String(import.meta.env.VITE_FORM_ENDPOINT ?? '').trim()) ? String(import.meta.env.VITE_FORM_ENDPOINT).trim() : '',
  allowAttachments: import.meta.env.VITE_FORM_ALLOW_ATTACHMENTS === 'true',
  // PLACEHOLDER: add verified links when they exist.
  social: { linkedin: '', github: '' },
} as const

export const NAV = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/industries', label: 'Industries' },
  { to: '/government-tenders', label: 'Government & Tenders' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
] as const
