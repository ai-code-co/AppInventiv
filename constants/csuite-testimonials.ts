export interface CsuiteTestimonial {
  id: string
  quote: string
  name: string
 
  role: string
  
  roleSub?: string
  avatarSrc: string
}


export const csuiteReelPoster =
  'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=960&q=80&auto=format&fit=crop'

export const csuiteReelHref = 'https://appinventiv.com/clients-testimonials/'

export const csuiteTestimonialsViewAllHref = 'https://appinventiv.com/clients-testimonials/'


export const csuiteCarouselAutoplayMs = 6000

export const csuiteTestimonials: CsuiteTestimonial[] = [
  {
    id: 'neeraj',
    quote:
      'Appinventiv has consistently delivered beyond expectations across every dimension of our engagement. Their teams combine deep domain insight with disciplined execution—making complex digital initiatives feel achievable without compromising quality, security, or timelines.',
    name: 'Neeraj Tiwari',
    role: 'Director – Digital Engineering',
    roleSub: 'Americana Group (Kuwait Food Co.)',
    avatarSrc:
      'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=128&q=80&auto=format&fit=crop',
  },
  {
    id: 'elena',
    quote:
      'From discovery workshops to production support, the engagement felt structured without being rigid. Communication was proactive, trade-offs were explained clearly, and we always knew what shipped next and why.',
    name: 'Elena Rostova',
    role: 'Chief Product Officer',
    roleSub: 'Northline Analytics',
    avatarSrc:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=128&q=80&auto=format&fit=crop',
  },
  {
    id: 'james',
    quote:
      'We needed velocity without sacrificing reliability. Appinventiv helped us harden our release process, improve observability, and roll out features with confidence—especially during peak season.',
    name: 'James Okonkwo',
    role: 'VP Engineering',
    roleSub: 'BrightCart Retail',
    avatarSrc:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=128&q=80&auto=format&fit=crop',
  },
]


export const csuiteTestimonialsDefaultIndex = 0
