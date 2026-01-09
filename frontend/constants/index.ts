import { NavItem, FooterColumn, ContactInfo } from '@/types';

// Site Configuration
export const SITE_CONFIG = {
  name: 'Luminate',
  description: 'Luxury Lighting & Chandeliers',
  tagline: 'Redefining Excellence',
  foundedYear: 1998,
  establishedYear: 1663,
} as const;

// Navigation Items
export const NAV_ITEMS: NavItem[] = [
  { label: 'ABOUT', href: '#about' },
  { label: 'SHOP', href: '#shop' },
  { label: 'PROJECT', href: '#project' },
  { label: 'SERVICE', href: '#service' },
];

// Footer Columns
export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: 'INFORMATION',
    links: [
      { label: 'OUTLET', href: '/outlet' },
      { label: 'SHOP', href: '/shop' },
      { label: 'PROJECT', href: '/projects' },
    ],
  },
  {
    title: 'SHIPPING',
    links: [
      { label: 'RETURNS', href: '/returns' },
      { label: 'SHOP', href: '/shop' },
      { label: 'LEGACY', href: '/legacy' },
    ],
  },
  {
    title: 'CONTACT US',
    links: [
      { label: 'EMAIL', href: '/contact' },
      { label: 'STORE', href: '/store' },
      { label: 'FAQ', href: '/faq' },
    ],
  },
];

// Contact Information
export const CONTACT_INFO: ContactInfo = {
  address: '9 CLOUDESLEY ROAD, LONDON, N1 0EH',
  phone: '+ 44 (0) 20 7686 8700',
  email: 'info@luminate.com',
  location: 'MADE IN ENGLAND',
};

// Animation Configuration
export const ANIMATION_CONFIG = {
  fadeIn: {
    duration: 1000,
    threshold: 0.1,
  },
  slideUp: {
    duration: 800,
    threshold: 0.2,
  },
} as const;

// Theme Colors
export const THEME = {
  colors: {
    background: '#EDE8E1',
    foreground: '#171717',
    accent: '#D4AF37', // Gold
  },
} as const;
