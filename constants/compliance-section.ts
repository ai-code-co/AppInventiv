export interface ComplianceTag {
  label: string
}

export interface ComplianceAccordionItem {
  id: string
  title: string
  tags: ComplianceTag[]
}

export const complianceAccordionItems: ComplianceAccordionItem[] = [
  {
    id: 'privacy',
    title: 'Data Privacy & Protection',
    tags: [{ label: 'GDPR' }, { label: 'CCPA' }, { label: 'HIPAA' }],
  },
  {
    id: 'security',
    title: 'Security & Risk Management',
    tags: [
      { label: 'ISO/IEC 27001' },
      { label: 'PCI DSS' },
      { label: 'NIST' },
      { label: 'FedRAMP' },
    ],
  },
  {
    id: 'ai',
    title: 'AI & Technology-Specific Regulations',
    tags: [
      { label: 'EU AI Act' },
      { label: 'AI Ethics Frameworks' },
      { label: 'ISO/IEC 27001 for AI' },
      { label: 'Blockchain' },
      { label: 'IoT Security' },
    ],
  },
  {
    id: 'industry',
    title: 'Industry-Specific Standards',
    tags: [
      { label: 'SOX' },
      { label: 'FTC Safeguards Rule' },
      { label: 'ISO 9001' },
      { label: 'ISO 22301' },
    ],
  },
  {
    id: 'global',
    title: 'Global & Regulatory Frameworks',
    tags: [
      { label: 'ISO 22301' },
      { label: 'ISO 27001' },
      { label: 'GDPR' },
      { label: 'ISO 14001' },
    ],
  },
  {
    id: 'cloud',
    title: 'Compliance for Cloud & SaaS',
    tags: [
      { label: 'CSA Cloud Controls Matrix' },
      { label: 'SOC 2' },
      { label: 'FedRAMP for Cloud' },
    ],
  },
]
