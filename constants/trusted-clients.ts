
export interface TrustedClient {
  id: string
  alt: string
  
  slug?: string
 
  lines?: string[]
}

export const trustedClients: TrustedClient[] = [
  { id: 'ikea', alt: 'IKEA', slug: 'ikea' },
  { id: 'google', alt: 'Google', slug: 'google' },
  {
    id: 'bcg',
    alt: 'Boston Consulting Group',
    slug: 'bostonconsultinggroup',
    lines: ['BCG'],
  },
  { id: 'kfc', alt: 'KFC', slug: 'kfc' },
  { id: 'tgi', alt: 'TGI Fridays', lines: ['TGI', 'FRIDAYS'] },
  { id: 'moo', alt: 'Moo', lines: ['moo'] },
  {
    id: 'krispy',
    alt: 'Krispy Kreme',
    slug: 'krispykreme',
    lines: ['Krispy', 'Kreme'],
  },
  { id: 'hardees', alt: "Hardee's", lines: ["Hardee's"] },
  { id: 'bajaj', alt: 'Bajaj Allianz', lines: ['BAJAJ', 'Allianz'] },
  { id: 'dominos', alt: "Domino's", slug: 'dominos' },
  { id: 'supershe', alt: 'SUPERSHE', lines: ['SUPERSHE'] },
  { id: 'wimpy', alt: 'Wimpy', lines: ['WIMPY'] },
  { id: 'empire', alt: 'Empire Hotels', lines: ['EMPIRE', 'HOTELS'] },
  { id: 'jobget', alt: 'JobGet', lines: ['jobget'] },
  { id: 'asianbank', alt: 'Asian Bank & Capital Trust', lines: ['ASIAN BANK', '& CAPITAL TRUST'] },
  { id: 'amex', alt: 'American Express', slug: 'americanexpress' },
  { id: 'americana', alt: 'Americana', lines: ['AMERICANA'] },
  { id: 'honda', alt: 'Honda', slug: 'honda' },
  { id: 'bodyshop', alt: 'The Body Shop', slug: 'thebodyshop' },
  { id: 'sixth', alt: '6thStreet', lines: ['6THSTREET.COM'] },
]
