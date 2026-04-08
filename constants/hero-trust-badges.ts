export type HeroTrustBadgeVariant = 'default' | 'entrepreneur'

export interface HeroTrustBadge {
  id: string
  title: string
  subtitle: string
  variant?: HeroTrustBadgeVariant
  logoSrc?: string
  logoAlt?: string
}

export const heroTrustBadges: HeroTrustBadge[] = [
  {
    id: 'et-growth-champions',
    title: 'The Economic Times',
    subtitle: "India's Growth Champions 2023",
    logoSrc:
      'https://appinventiv.com/wp-content/themes/twentynineteen-child/new-images/et-industry-change-maker.svg',
    logoAlt: 'The Economic Times India Growth Champions',
  },
  {
    id: 'entrepreneur-app-year',
    title: 'Entrepreneur',
    subtitle: 'App Development Company of the Year',
    variant: 'entrepreneur',
  },
  {
    id: 'et-leadership',
    title: 'The Economic Times',
    subtitle: 'Leadership Excellence Awards',
    logoSrc:
      'https://appinventiv.com/wp-content/themes/twentynineteen-child/new-images/et-leadership-award.svg',
    logoAlt: 'The Economic Times Leadership Awards',
  },
  {
    id: 'deloitte-fast50',
    title: 'Deloitte',
    subtitle: 'Technology Fast 50',
    logoSrc:
      'https://appinventiv.com/wp-content/themes/twentynineteen-child/new-images/deloitte-fast50.svg',
    logoAlt: 'Deloitte Technology Fast 50',
  },
  {
    id: 'clutch-2025',
    title: 'Clutch',
    subtitle: 'Fastest-Growing Company 2025',
  },
  {
    id: 'et-ai-first',
    title: 'The Economic Times',
    subtitle: 'Leader in AI-First Product Engineering 2026',
  },
  {
    id: 'cio-preferred',
    title: 'CIO Association',
    subtitle: 'Preferred Partner 2024',
  },
  {
    id: 'mobileappdaily-ai',
    title: 'MobileAppDaily',
    subtitle: 'Fastest Growing AI Development 2024',
  },
  {
    id: 'times-business',
    title: 'Times Business Awards',
    subtitle: 'Tech Company of the Year 2023',
    logoSrc:
      'https://appinventiv.com/wp-content/themes/twentynineteen-child/new-images/times-business-awards2.svg',
    logoAlt: 'Times Business Awards',
  },
  {
    id: 'outlook-workplace',
    title: 'Outlook Business Spotlight',
    subtitle: 'Best Place to Work 2022',
  },
  {
    id: 'clutch-spring',
    title: 'Clutch',
    subtitle: 'Top Android & Chatbot Development 2025',
  },
  {
    id: 'deloitte-consecutive',
    title: 'Deloitte',
    subtitle: 'Fastest Growing Technology 2023–2024',
  },
]
