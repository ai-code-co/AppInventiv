export interface InventivAiFeature {
  id: string
  title: string
  items: string[]
  icon: 'genai' | 'vision' | 'data'
}

export const inventivAiVideoSrc =
  'https://appinventiv.com/wp-content/themes/twentynineteen-child/new-images/video/appi-home-inventivai-video.mp4'


export const inventivAiDiscoverHref = 'https://appinventiv.com/ai-services-and-solutions/'

export const inventivAiFeatures: InventivAiFeature[] = [
  {
    id: 'genai',
    title: 'GenAI Integration',
    icon: 'genai',
    items: ['AI Agents', 'Chatbots', 'Coding Assistants'],
  },
  {
    id: 'vision',
    title: 'Computer Vision',
    icon: 'vision',
    items: ['Quality Control', 'Facial Recognition'],
  },
  {
    id: 'data',
    title: 'Data Engineering',
    icon: 'data',
    items: ['Building the infrastructure that feeds the AI.'],
  },
]
