export type TechnicalExpertiseIconName =
  | 'artificial-intelligence'
  | 'generative-ai'
  | 'agentic-ai'
  | 'machine-learning'
  | 'computer-vision'
  | 'cloud'
  | 'data-science'
  | 'cybersecurity'
  | 'iot'
  | 'ar-vr'
  | 'blockchain'

export interface TechnicalExpertiseItem {
  title: string
  description: string
  href?: string
  icon: TechnicalExpertiseIconName
}

export const technicalExpertiseItems: TechnicalExpertiseItem[] = [
  {
    title: 'Artificial Intelligence',
    description:
      'AI only creates value when it fits into how an organization actually works. We help enterprises apply intelligence in ways that improve decisions, reduce manual effort, and support operations at scale.',
    href: 'https://appinventiv.com/ai-development-services/',
    icon: 'artificial-intelligence',
  },
  {
    title: 'Generative AI',
    description:
      'Gen AI is most useful when it becomes part of everyday work. We integrate it into internal knowledge systems, customer interactions, and operational tools, with the controls and governance enterprises expect.',
    href: 'https://appinventiv.com/generative-ai-development-services/',
    icon: 'generative-ai',
  },
  {
    title: 'Agentic AI',
    description:
      'We work with organizations exploring autonomous systems, helping them introduce AI agents that can take action across processes while remaining transparent, supervised, and accountable.',
    href: 'https://appinventiv.com/ai-agent-development-services/',
    icon: 'agentic-ai',
  },
  {
    title: 'Machine Learning',
    description:
      'ML in enterprise environments is less about experimentation and more about reliability. We develop models that adapt over time and continue to perform as data, demand, and conditions change.',
    href: 'https://appinventiv.com/machine-learning-development-services/',
    icon: 'machine-learning',
  },
  {
    title: 'Computer Vision',
    description:
      'In environments where speed and accuracy matter, vision-based systems can remove friction. We apply computer vision to automate inspection, monitoring, and visual analysis across real operational settings.',
    href: 'https://appinventiv.com/computer-vision-development-services/',
    icon: 'computer-vision',
  },
  {
    title: 'Cloud',
    description:
      'Cloud modernization is not a lift-and-shift exercise. We help enterprises rethink how applications and infrastructure are structured so systems remain secure, resilient, and ready to scale over time.',
    href: 'https://appinventiv.com/cloud-services/',
    icon: 'cloud',
  },
  {
    title: 'Data Science and Analytics',
    description:
      'Data only becomes useful when teams can rely on it. We design data foundations that support analytics and insight across functions, without adding complexity or dependency.',
    href: 'https://appinventiv.com/data-science-analytics-services/',
    icon: 'data-science',
  },
  {
    title: 'Cybersecurity',
    description:
      'Security is treated as a design constraint, not a checklist item. Our systems account for governance, compliance, and risk from the earliest architectural decisions.',
    icon: 'cybersecurity',
  },
  {
    title: 'IoT',
    description:
      'Connected devices generate value only when their data is usable. We help organizations bring physical systems into their digital landscape, improving visibility and control across operations.',
    href: 'https://appinventiv.com/iot-app-development/',
    icon: 'iot',
  },
  {
    title: 'AR/VR',
    description:
      'Immersive technologies work best when they solve specific problems. We use AR and VR to support training, simulation, and remote collaboration in enterprise environments.',
    href: 'https://appinventiv.com/ar-vr-app-development/',
    icon: 'ar-vr',
  },
  {
    title: 'Blockchain',
    description:
      'Distributed systems are useful where trust must be shared. We apply blockchain selectively, focusing on traceability, data integrity, and controlled exchange in multi-party ecosystems.',
    href: 'https://appinventiv.com/blockchain-application-development/',
    icon: 'blockchain',
  },
]
