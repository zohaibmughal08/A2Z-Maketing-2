export type SectorSociety =
  | 'C-14'
  | 'C-15'
  | 'C-16'
  | 'I-14'
  | 'I-15'
  | 'I-16'
  | 'F-10'
  | 'F-11'
  | 'E-11'
  | 'B-17 Multi Gardens'
  | 'F-17 Tele Gardens'
  | 'Residencia Orchard MPCHS'
  | 'Faisal Town'
  | 'Faisal Hills'
  | 'Faisal Jewel';

export type PropertyType =
  | 'Residential Plot'
  | 'Commercial Plot'
  | 'Luxury Apartment'
  | 'Executive Penthouse'
  | 'Designer Villa / House'
  | 'Plot File / Transfer Case'
  | 'Commercial Plaza / Shop';

export type Category = 'all' | 'cda_sectors' | 'noc_societies' | 'faisal_jewel' | 'transfer_cases';

export interface Property {
  id: string;
  title: string;
  slug: string;
  category: 'cda_sectors' | 'noc_societies' | 'faisal_jewel' | 'transfer_cases';
  sectorSociety: SectorSociety;
  type: PropertyType;
  size: string;
  dimensions: string;
  sqft?: number | string;
  statusBadge: string;
  isFeatured?: boolean;
  image: string;
  galleryImages: string[];
  features: string[];
  description: string;
  locationDetails: string;
  cdaStatus: 'CDA Approved' | 'NOC Confirmed' | 'CDA Direct Sector' | 'RDA / NOC Approved';
  transferWorkType: 'CDA One-Window Transfer' | 'Society Office Transfer' | 'Family Settlement / Succession' | 'Direct Allotment File';
  possessionStatus: 'Immediate Possession' | 'Possession Available' | 'Balloted / Ready for Transfer' | 'Under Fast Construction' | 'Ready to Move';
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  location: string;
  comment: string;
  rating: number;
  avatar: string;
  projectDealt: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  highlights: string[];
}

export interface FilterState {
  searchTerm: string;
  category: Category;
  sectorSociety: string;
  propertyType: string;
  size: string;
}
