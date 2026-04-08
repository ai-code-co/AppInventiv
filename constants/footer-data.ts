export interface FooterLink {
  label: string
  href: string
}

export interface FooterColumn {
  title: string
  links: FooterLink[]
  viewMoreHref?: string
  showGetInTouch?: boolean
}

export const footerColumns: FooterColumn[] = [
  {
    title: 'Our Company',
    links: [
      { label: 'About', href: '#' },
      { label: 'Core Team', href: '#' },
      { label: 'Careers', href: '#' },
      { label: 'CSR', href: '#' },
      { label: 'How We Work', href: '#' },
      { label: 'Awards', href: '#' },
      { label: 'FAQ', href: '#' },
      { label: 'Compliances', href: '#' },
    ],
  },
  {
    title: 'Services',
    links: [
      { label: 'Digital Transformation', href: '#' },
      { label: 'Consulting', href: '#' },
      { label: 'Mobile App Development', href: '#' },
      { label: 'Software Development', href: '#' },
      { label: 'Cloud Services', href: '#' },
      { label: 'Managed IT Services', href: '#' },
    ],
    viewMoreHref: '#',
  },
  {
    title: 'Portfolio',
    links: [
      { label: 'KFC', href: '#' },
      { label: 'Adidas', href: '#' },
      { label: 'IKEA', href: '#' },
      { label: 'Americana', href: '#' },
      { label: 'Flynas', href: '#' },
      { label: 'Sonny', href: '#' },
    ],
    viewMoreHref: '#',
  },
  {
    title: 'Technologies',
    links: [
      { label: 'Artificial Intelligence', href: '#' },
      { label: 'RPA', href: '#' },
      { label: 'IoT (Internet of Things)', href: '#' },
      { label: 'AR/VR', href: '#' },
      { label: 'Blockchain', href: '#' },
      { label: 'Cybersecurity', href: '#' },
    ],
    viewMoreHref: '#',
  },
  {
    title: 'Industries',
    links: [
      { label: 'Healthcare', href: '#' },
      { label: 'Finance', href: '#' },
      { label: 'Automotive', href: '#' },
      { label: 'Education', href: '#' },
      { label: 'On-Demand', href: '#' },
      { label: 'eCommerce', href: '#' },
    ],
    viewMoreHref: '#',
  },
  {
    title: 'Resources',
    links: [
      { label: 'Blogs', href: '#' },
      { label: 'Press Releases', href: '#' },
      { label: 'Guides', href: '#' },
      { label: 'Client Testimonials', href: '#' },
    ],
    showGetInTouch: true,
  },
]

export interface BusinessUnit {
  id: string
  knowMoreLabel: string
  href: string
  variant: 'inventivai' | 'digital' | 'foundation'
}

export const businessUnits: BusinessUnit[] = [
  {
    id: 'inventivai',
    knowMoreLabel: 'Know more about InventivAi',
    href: '#',
    variant: 'inventivai',
  },
  {
    id: 'digital',
    knowMoreLabel: 'Know more about appinventiv DIGITAL',
    href: '#',
    variant: 'digital',
  },
  {
    id: 'foundation',
    knowMoreLabel: 'Know more about appinventiv foundation',
    href: '#',
    variant: 'foundation',
  },
]

export const legalLinks: FooterLink[] = [
  { label: 'Sitemap', href: '#' },
  { label: 'Privacy Policy', href: '#' },
  { label: 'Statutory Legal Information', href: '#' },
]
