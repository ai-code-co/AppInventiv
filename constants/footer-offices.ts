export interface OfficeLocation {
  id: string
  country: string
  address: string
 
  flagCode: string
}

export const officeLocations: OfficeLocation[] = [
  {
    id: 'in',
    country: 'India',
    address: 'H-221, Infinity Business Tower, Sector 63, Noida, Uttar Pradesh 201301',
    flagCode: 'in',
  },
  {
    id: 'us',
    country: 'United States',
    address: '280 Madison Ave, 9th Floor, New York, NY 10016',
    flagCode: 'us',
  },
  {
    id: 'au',
    country: 'Australia',
    address: 'Level 35, One International Towers, 100 Barangaroo Ave, Sydney NSW 2000',
    flagCode: 'au',
  },
  {
    id: 'gb',
    country: 'United Kingdom',
    address: '1 Poultry, London EC2R 8EJ',
    flagCode: 'gb',
  },
  {
    id: 'ae',
    country: 'UAE',
    address: 'Dubai Internet City, Building 16, Office 140, Dubai',
    flagCode: 'ae',
  },
  {
    id: 'ca',
    country: 'Canada',
    address: '100 King Street West, Suite 6200, Toronto, ON M5X 1B8',
    flagCode: 'ca',
  },
]
