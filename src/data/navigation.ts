import { ASSETS, type AssetEntry } from '../config/assets';

export interface NavLinkItem {
  label: string;
  to?: string;
  href?: string;
  external?: boolean;
}

export interface NavDropdownGroup {
  label: string;
  to?: string;
  items?: NavLinkItem[];
}

export const SITE_INFO = {
  titleLine1: 'C.G. Tribal Museum and Shaheed Veer Narayan Singh Memorial &',
  titleLine2: 'Tribal Freedom Fighters Museum',
  department: 'Department of Tribal, Scheduled Caste, Backward Classes and Minorities',
  bookNowPath: '/book-ticket',
  cgStateUrl: 'https://cgstate.gov.in/en',
  trtiUrl: 'https://cgtrti.gov.in/',
  copyright: '© 2025 Chhattisgarh Tribal Museum and Freedom Fighter Museum. All rights reserved.',
  credit: 'Designed by IIIT Naya Raipur',
};

export const MOBILE_NAV_LINKS: NavLinkItem[] = [
  { label: 'Home', to: '/' },
  { label: 'Tribal Artifacts', to: '/artifacts' },
  { label: 'Vision', to: '/vision' },
  { label: 'About Museum', to: '/about' },
  { label: 'Message', to: '/message' },
  { label: 'TRTI', href: 'https://cgtrti.gov.in/index', external: true },
  { label: 'Tribal Museum', to: '/tribal-museum' },
  { label: 'Freedom Fighter Museum', to: '/freedom-fighter-museum' },
  { label: 'Book Now', to: '/book-ticket' },
];

export const DESKTOP_NAV_GROUPS: NavDropdownGroup[] = [
  { label: 'Home', to: '/' },
  {
    label: 'About Us',
    items: [
      { label: 'About Museum', to: '/about' },
      { label: 'Vision', to: '/vision' },
      { label: 'Message', to: '/message' },
      { label: 'TRTI', href: 'https://cgtrti.gov.in/index', external: true },
    ],
  },
  {
    label: 'R&D Activities',
    items: [
      { label: 'Adi Shourya', href: 'https://tffm.cg.gov.in/adi-shourya/', external: true },
      { label: 'E-Library', href: 'https://cgtrti.gov.in/e_Library', external: true },
      { label: 'Studies', href: 'https://cgtrti.gov.in/study', external: true },
      { label: 'Exhibition', href: 'https://cgtrti.gov.in/exhibition', external: true },
    ],
  },
  {
    label: 'Explore',
    items: [
      { label: 'Tribal Museum Gallery', to: '/tribal-gallery' },
      { label: 'Freedom Fighters Museum Gallery', to: '/freedom-fighter-gallery' },
    ],
  },
  {
    label: 'Collection',
    items: [{ label: 'Tribal Artifacts', to: '/artifacts' }],
  },
];

export interface SocialLinkItem {
  name: string;
  href: string;
  icon: AssetEntry;
}

export const FOOTER_SOCIAL_LINKS: SocialLinkItem[] = [
  { name: 'Facebook', href: 'https://www.facebook.com/cgtffm', icon: ASSETS.icons.facebook },
  { name: 'X', href: 'https://twitter.com/', icon: ASSETS.icons.x },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/cgtribalmuseum/',
    icon: ASSETS.icons.instagram,
  },
  {
    name: 'YouTube',
    href: 'https://www.youtube.com/@trtichhattisgarh',
    icon: ASSETS.icons.youtube,
  },
];

export const FOOTER_USEFUL_LINKS = [
  { label: 'Govt. of Chhattisgarh', href: 'https://cgstate.gov.in/' },
  { label: 'Dept. of Tribal Welfare, CG', href: 'https://tribal.cg.gov.in/' },
  { label: 'Ministry of Tribal Affairs, Govt. of India', href: 'https://tribal.nic.in/' },
  { label: 'CG TRTI', href: 'https://cgtrti.gov.in/' },
];

export const FOOTER_CONTACT = {
  hours: ['Tuesday-Sunday: 10 AM - 5:30 PM', 'Closed on Monday'],
  email: 'info@tribalmuseum.org',
  phone: '0771-2960530',
  address: ['Sector 24,', 'Near Purkhouti Muktangan,', 'Chhattisgarh 493661'],
  mapEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m16!1m12!1m3!1d3721.5585324509375!2d81.76018571419901!3d21.130159594500707!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!2m1!1sTribal%20Freedom%20Fighter%20Museum%2C%20Naya%20Raipur%20and%20Tribal%20Museum%20Naya%20Raipur!5e0!3m2!1sen!2sus!4v1761307528389!5m2!1sen!2sus',
};
