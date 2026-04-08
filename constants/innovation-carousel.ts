export interface InnovationCase {
  id: string
  tabLabel: string
  companyName: string
  summary: string
 
  stats: [string, string, string, string]
  imageSrc: string
  
  cardBg: string
}

export const innovationCases: InnovationCase[] = [
  {
    id: 'americana',
    tabLabel: 'Americana Group',
    companyName: 'Americana Group',
    summary:
      'Engineered a predictive logistics intelligence core for the QSR giant—unifying supply, demand signals, and fulfillment in one decision layer.',
    stats: [
      '100% increase in dispatch automation',
      '4× improvement in operational standards',
      'Real-time visibility across regions',
      'Fewer stockouts during peak demand',
    ],
    imageSrc:
      'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&q=80&auto=format&fit=crop',
    cardBg: '#f5f0e8',
  },
  {
    id: 'flynas',
    tabLabel: 'Flynas',
    companyName: 'Flynas',
    summary:
      'Reimagined the digital passenger journey—from booking to boarding—with a mobile-first experience built for scale, uptime, and compliance.',
    stats: [
      'Higher conversion on core flows',
      'Faster release cycles for features',
      'Improved NPS on digital touchpoints',
      'Resilient ops during traffic spikes',
    ],
    imageSrc:
      'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&q=80&auto=format&fit=crop',
    cardBg: '#e9f2fc',
  },
  {
    id: 'sonnys',
    tabLabel: "Sonny's Enterprises",
    companyName: "Sonny's Enterprises",
    summary:
      'Connected franchise operations with a single source of truth—dashboards, alerts, and workflows that leadership could trust day to day.',
    stats: [
      'Unified reporting across locations',
      'Shorter time-to-insight for GMs',
      'Stronger audit readiness',
      'Less manual reconciliation work',
    ],
    imageSrc:
      'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80&auto=format&fit=crop',
    cardBg: '#f0f4f8',
  },
  {
    id: 'kfc',
    tabLabel: 'KFC',
    companyName: 'KFC',
    summary:
      'Scaled digital ordering and kitchen orchestration with performance engineering that held up under national campaigns and peak hours.',
    stats: [
      'Stable latency at peak orders',
      'Higher throughput per location',
      'Fewer incidents during launches',
      'Better observability for teams',
    ],
    imageSrc:
      'https://images.unsplash.com/photo-1561758033-d89a29ad2c09?w=800&q=80&auto=format&fit=crop',
    cardBg: '#fff5f0',
  },
  {
    id: 'adidas',
    tabLabel: 'Adidas',
    companyName: 'Adidas',
    summary:
      'Built commerce and engagement experiences that stayed fast globally—tight core web vitals, resilient APIs, and clear experimentation loops.',
    stats: [
      'Improved storefront performance',
      'Faster feature experiments',
      'More reliable checkout paths',
      'Global rollout with confidence',
    ],
    imageSrc:
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80&auto=format&fit=crop',
    cardBg: '#eef1f7',
  },
  {
    id: 'myexec',
    tabLabel: 'MyExec',
    companyName: 'MyExec',
    summary:
      'Shipped an agentic RAG framework so executives could query complex data safely—with guardrails, citations, and enterprise-grade controls.',
    stats: [
      'Accurate answers with source trace',
      'Lower time spent on ad-hoc analysis',
      'Secure access to sensitive docs',
      'Foundation for more AI workflows',
    ],
    imageSrc:
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&q=80&auto=format&fit=crop',
    cardBg: '#ffffff',
  },
]
