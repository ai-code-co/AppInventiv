export interface StatsShowcaseCard {
  id: string
 
  stat: string

  label: string
  description: string
  imageSrc: string
}

const base =
  'https://appinventiv.com/wp-content/themes/twentynineteen-child/new-images'

export const statsShowcaseCards: StatsShowcaseCard[] = [
  {
    id: 'industries',
    stat: '35+',
    label: 'INDUSTRIES SERVED',
    description:
      'Deep delivery experience across regulated, retail, financial services, and high-growth digital-native sectors.',
    imageSrc: `${base}/industries-showcase-image.webp`,
  },
  {
    id: 'recognitions',
    stat: '15+',
    label: 'AWARDS & RECOGNITIONS',
    description:
      'Consistent recognition from leading publications and analyst communities for growth, delivery, and innovation.',
    imageSrc: `${base}/global-recognitions-award-showcase-image-1.webp`,
  },
  {
    id: 'ai-models',
    stat: '50+',
    label: 'AI MODELS & USE CASES',
    description:
      'From LLMs and agents to computer vision—production-grade AI integrated into real workflows and products.',
    imageSrc: `${base}/ai-models-showcase-image.webp`,
  },
  {
    id: 'solutions',
    stat: '3000+',
    label: 'SOLUTIONS',
    description:
      'Delivered across consulting, engineering, and large-scale digital transformation initiatives worldwide.',
    imageSrc: `${base}/solutions-showcase-image.webp`,
  },
  {
    id: 'years',
    stat: '10+',
    label: 'YEARS OF EXPERIENCE',
    description:
      'As an enterprise technology consulting and digital engineering services firm trusted by global brands.',
    imageSrc: `${base}/years-of-experience-showcase-image.webp`,
  },
  {
    id: 'specialists',
    stat: '1600+',
    label: 'TECHNOLOGY SPECIALISTS',
    description:
      'Designing and building AI-led, cloud-native systems at enterprise scale with dedicated practice leads.',
    imageSrc: `${base}/technology-specialists-showcase-image.webp`,
  },
]
