import { Property, Testimonial, ServiceItem } from '../types';

export const COMPANY_INFO = {
  name: 'A2Z Marketing',
  tagline: 'Your Trusted Partner in Islamabad Real Estate & CDA Sector Investments',
  phone: '+92 331 8555808',
  phoneRaw: '923318555808',
  whatsappUrl: 'https://wa.me/923318555808?text=Hello%20A2Z%20Marketing,%20I%20am%20interested%20in%20Islamabad%20Property%20Consultation.',
  officeAddress: 'Office #12, 2nd Floor, Executive Plaza, F-10 Markaz, Islamabad, Pakistan',
  email: 'info@a2zmarketing.com.pk',
  experienceYears: '15+',
  sectorsCount: '25+',
  transfersCompleted: '1,500+',
  satisfactionRate: '99.4%',
  workingHours: 'Mon - Sat: 10:00 AM - 8:30 PM | Sun: By Appointment',
};

export const PROPERTIES: Property[] = [
  {
    id: 'fj-01',
    title: 'Faisal Jewel Luxury 2-Bed Sky Suite',
    slug: 'faisal-jewel-luxury-2-bed-sky-suite',
    category: 'faisal_jewel',
    sectorSociety: 'Faisal Jewel',
    type: 'Luxury Apartment',
    size: '2 Bed Luxury',
    dimensions: '1,450 Sq.Ft.',
    sqft: 1450,
    statusBadge: 'Exclusive High-Rise',
    isFeatured: true,
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80'
    ],
    features: [
      'Unobstructed Margalla Hills Panorama',
      'Zedem International Landmark Project',
      'Infinity Pool & Sky Lounge Access',
      'High-Speed German Elevators & 24/7 Power Backup',
      'Dedicated Basement Car Parking',
      'Prime Location at Faisal Hills Gateway'
    ],
    description: 'A masterpiece of architectural luxury, Faisal Jewel stands tall in Faisal Hills overlooking the majestic Margalla Range. Designed for elite living with smart home automation, imported Spanish porcelain flooring, and world-class retail atrium right below.',
    locationDetails: 'Faisal Hills, Block A Gateway, Main GT Road / Margalla Avenue Access, Islamabad/Rawalpindi',
    cdaStatus: 'NOC Confirmed',
    transferWorkType: 'Society Office Transfer',
    possessionStatus: 'Under Fast Construction'
  },
  {
    id: 'fj-02',
    title: 'Faisal Jewel Royal Penthouse Suite',
    slug: 'faisal-jewel-royal-penthouse-suite',
    category: 'faisal_jewel',
    sectorSociety: 'Faisal Jewel',
    type: 'Executive Penthouse',
    size: '4 Bed Penthouse',
    dimensions: '3,200 Sq.Ft.',
    sqft: 3200,
    statusBadge: 'Signature Penthouse',
    isFeatured: true,
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80'
    ],
    features: [
      'Private Terrace with 360° Margalla Vista',
      'Double-Height Ceiling Living Hall',
      'Designer Italian Modular Kitchen & Fitted Wardrobes',
      'Smart Fingerprint & Card Access Security',
      'Dedicated Helipad on Tower Crown',
      'VIP Concierge & Valet Service'
    ],
    description: 'The pinnacle of luxury at Faisal Jewel. Offering double-height glass elevations, expansive private viewing deck, jacuzzi suites, and direct priority lift access. Ideal for overseas executives and high-net-worth investors.',
    locationDetails: 'Top Tier Floors, Faisal Jewel Tower, Faisal Hills Block A',
    cdaStatus: 'NOC Confirmed',
    transferWorkType: 'Society Office Transfer',
    possessionStatus: 'Under Fast Construction'
  },
  {
    id: 'cda-c15-01',
    title: '1 Kanal Prime Residential Plot - Sector C-15',
    slug: '1-kanal-prime-plot-sector-c15-islamabad',
    category: 'cda_sectors',
    sectorSociety: 'C-15',
    type: 'Residential Plot',
    size: '1 Kanal',
    dimensions: '50 x 90 (500 Sq. Yds)',
    sqft: 4500,
    statusBadge: 'CDA Direct Sector',
    isFeatured: true,
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1524813686514-a57563d77d66?auto=format&fit=crop&w=1200&q=80'
    ],
    features: [
      'Direct CDA Sector with Solid Land Topography',
      'Margalla Avenue Direct Connectivity (5 Min to F-10/F-11)',
      '60 Feet Wide Street, Non-Boulevard Quiet Setting',
      'Allotment Verified & CDA Transfer Ready',
      'Rapid CDA Development in Progress',
      'High Future Capital Appreciation'
    ],
    description: 'Premium 1 Kanal plot located in the most sought-after Block of Sector C-15 Islamabad. Nestled right beside the newly opened Margalla Avenue connecting directly to F-10 and E-11 within minutes.',
    locationDetails: 'Sector C-15, Margalla Foothills, Islamabad',
    cdaStatus: 'CDA Direct Sector',
    transferWorkType: 'CDA One-Window Transfer',
    possessionStatus: 'Balloted / Ready for Transfer'
  },
  {
    id: 'cda-c14-01',
    title: '10 Marla Corner Scenic Plot - Sector C-14',
    slug: '10-marla-corner-plot-sector-c14-islamabad',
    category: 'cda_sectors',
    sectorSociety: 'C-14',
    type: 'Residential Plot',
    size: '10 Marla',
    dimensions: '35 x 70 (272 Sq. Yds)',
    sqft: 2450,
    statusBadge: 'Corner & Park Facing',
    isFeatured: false,
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80'
    ],
    features: [
      'Prime Corner Lot with Extra Green Belt Space',
      'Front Park Facing & Mountain View',
      'Immediate CDA One-Window Transfer Available',
      'Clear Title with No Litigation / Encroachment',
      'Underground Utilities Infrastructure Planned'
    ],
    description: 'Exceptionally placed 10 Marla corner plot in Sector C-14 Islamabad. Ideal for luxury residential villa construction with stunning natural breezes from Margalla hills.',
    locationDetails: 'Sector C-14, Adjacent to Shah Allah Ditta & Margalla Avenue, Islamabad',
    cdaStatus: 'CDA Direct Sector',
    transferWorkType: 'CDA One-Window Transfer',
    possessionStatus: 'Balloted / Ready for Transfer'
  },
  {
    id: 'cda-c16-01',
    title: '1 Kanal Main Boulevard Plot - Sector C-16',
    slug: '1-kanal-main-boulevard-plot-sector-c16',
    category: 'cda_sectors',
    sectorSociety: 'C-16',
    type: 'Residential Plot',
    size: '1 Kanal',
    dimensions: '50 x 90 (500 Sq. Yds)',
    sqft: 4500,
    statusBadge: 'Main Boulevard',
    isFeatured: false,
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1200&q=80'
    ],
    features: [
      '100 Feet Wide Main Boulevard Frontage',
      'Ideal for Signature Architectural Villa or Semi-Commercial use',
      'Direct Access from Margalla Avenue Ring Connection',
      'Fast-track CDA balloting clearance',
      'Authentic allotment file ready for biometric transfer'
    ],
    description: 'Stunning 1 Kanal allotment on the 100ft Main Boulevard of Sector C-16. One of the highest potential capital-growth sectors in Islamabad master plan.',
    locationDetails: 'Main 100ft Boulevard, Sector C-16, Islamabad',
    cdaStatus: 'CDA Direct Sector',
    transferWorkType: 'CDA One-Window Transfer',
    possessionStatus: 'Balloted / Ready for Transfer'
  },
  {
    id: 'cda-i15-01',
    title: '5 Marla Ready to Build Plot - Sector I-15/3',
    slug: '5-marla-plot-sector-i15-3-islamabad',
    category: 'cda_sectors',
    sectorSociety: 'I-15',
    type: 'Residential Plot',
    size: '5 Marla',
    dimensions: '25 x 50 (138.8 Sq. Yds)',
    sqft: 1250,
    statusBadge: 'Possession Ready',
    isFeatured: true,
    image: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80'
    ],
    features: [
      'Fully Developed Sub-Sector with Carpeted Roads',
      'Houses under Active Construction in Vicinity',
      'Water Boring, Electricity & Drainage Network Live',
      'Direct One-Day CDA Transfer at CDA Office',
      'Perfect for End-User Affordable Home Construction'
    ],
    description: 'Hot property in Sector I-15/3. Completely developed block with paved roads, street lighting, and active possession. Build your dream house or invest for immediate high rental returns.',
    locationDetails: 'Sector I-15/3, Near GT Road & Ring Road Access, Islamabad',
    cdaStatus: 'CDA Direct Sector',
    transferWorkType: 'CDA One-Window Transfer',
    possessionStatus: 'Immediate Possession'
  },
  {
    id: 'cda-i16-01',
    title: '7 Marla Level Land Plot - Sector I-16/2',
    slug: '7-marla-plot-sector-i16-2-islamabad',
    category: 'cda_sectors',
    sectorSociety: 'I-16',
    type: 'Residential Plot',
    size: '7 Marla',
    dimensions: '30 x 60 (200 Sq. Yds)',
    sqft: 1750,
    statusBadge: 'Possession Ready',
    isFeatured: false,
    image: 'https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?auto=format&fit=crop&w=1200&q=80'
    ],
    features: [
      '100% Solid Non-Filled Earth Elevation',
      'Close to Sector Commercial Markaz and Grand Mosque',
      'Direct CDA Verified Ownership Documents',
      'Ready for House Map Approval from CDA',
      'Easy access from IJP Road and Motorway link'
    ],
    description: 'Prime 7 Marla residential plot in sector I-16/2. Peaceful neighborhood with rapid urbanization and strong community development.',
    locationDetails: 'Sector I-16/2, Islamabad',
    cdaStatus: 'CDA Direct Sector',
    transferWorkType: 'CDA One-Window Transfer',
    possessionStatus: 'Immediate Possession'
  },
  {
    id: 'cda-i14-01',
    title: '5 Marla Ideal Location Plot - Sector I-14/4',
    slug: '5-marla-plot-sector-i14-4-islamabad',
    category: 'cda_sectors',
    sectorSociety: 'I-14',
    type: 'Residential Plot',
    size: '5 Marla',
    dimensions: '25 x 50 (138.8 Sq. Yds)',
    sqft: 1250,
    statusBadge: 'High Rental Yield',
    isFeatured: false,
    image: 'https://images.unsplash.com/photo-1592595896551-12b371d546d5?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1592595896551-12b371d546d5?auto=format&fit=crop&w=1200&q=80'
    ],
    features: [
      'Situated in mature populated block of I-14',
      'Walking distance to Riphah International University campus',
      'High student and family rental demand',
      'All utilities (Sui Gas, Electricity, Water) available',
      'CDA Transfer with clear non-encumbrance certificate'
    ],
    description: 'An exceptional investment for regular monthly rental yield or compact living near educational institutes in Islamabad.',
    locationDetails: 'Sector I-14/4, Near Riphah University, Islamabad',
    cdaStatus: 'CDA Direct Sector',
    transferWorkType: 'CDA One-Window Transfer',
    possessionStatus: 'Immediate Possession'
  },
  {
    id: 'cda-f10-01',
    title: 'Ultra Luxury 1 Kanal Modern Designer Villa - Sector F-10/2',
    slug: '1-kanal-modern-luxury-villa-f10-2-islamabad',
    category: 'cda_sectors',
    sectorSociety: 'F-10',
    type: 'Designer Villa / House',
    size: '1 Kanal',
    dimensions: '50 x 90 (500 Sq. Yds)',
    sqft: 6500,
    statusBadge: 'Luxury Mansion',
    isFeatured: true,
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80'
    ],
    features: [
      '5 Master Bedrooms with Attached Italian Bathrooms',
      '2 Full Designer Kitchens with Smeg & Bosch Appliances',
      'Solid Ash Woodwork & Imported Marble Flooring',
      'Basement Home Cinema & Swimming Pool Setup',
      'Close Proximity to F-10 Markaz & Fatima Jinnah F-9 Park',
      'Direct CDA Biometric Transfer with Complete Clearance'
    ],
    description: 'An architectural marvel located in the elite heart of Sector F-10/2 Islamabad. Features brand-new construction, expansive lawns, solar backup, and unmatched prestige address in capital city.',
    locationDetails: 'Sector F-10/2, Near F-9 Park & F-10 Markaz, Islamabad',
    cdaStatus: 'CDA Direct Sector',
    transferWorkType: 'CDA One-Window Transfer',
    possessionStatus: 'Ready to Move'
  },
  {
    id: 'cda-f11-01',
    title: '1 Kanal Corner Plot - Sector F-11/1',
    slug: '1-kanal-corner-plot-sector-f11-1-islamabad',
    category: 'cda_sectors',
    sectorSociety: 'F-11',
    type: 'Residential Plot',
    size: '1 Kanal',
    dimensions: '50 x 90 (500 Sq. Yds)',
    sqft: 4500,
    statusBadge: 'Elite Sector Corner',
    isFeatured: false,
    image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80'
    ],
    features: [
      'Rare Prime Corner Plot in fully settled F-11/1',
      'Surrounded by VIP Diplomatic & Executive Residences',
      'Dual Frontage with extra parking space',
      'Instant CDA Transfer with original allotment letter',
      'Walking distance to F-11 Markaz amenities'
    ],
    description: 'A prized 1 Kanal corner residential plot in prestigious F-11/1. Ideal for discerning buyers wishing to build a customized generational home.',
    locationDetails: 'Sector F-11/1, Islamabad',
    cdaStatus: 'CDA Direct Sector',
    transferWorkType: 'CDA One-Window Transfer',
    possessionStatus: 'Immediate Possession'
  },
  {
    id: 'cda-e11-01',
    title: 'Luxury 3-Bed Apartment - Sector E-11/3',
    slug: 'luxury-3-bed-apartment-sector-e11-3-islamabad',
    category: 'cda_sectors',
    sectorSociety: 'E-11',
    type: 'Luxury Apartment',
    size: '3 Bed Luxury',
    dimensions: '1,850 Sq.Ft.',
    sqft: 1850,
    statusBadge: 'Margalla Hill View',
    isFeatured: false,
    image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80'
    ],
    features: [
      'Corner Unit with Direct Margalla Hill Facing Balconies',
      'Imported Kitchen with Granite Countertops',
      'Standby Generator & 24/7 Security CCTV Monitoring',
      'Covered Car Parking with Remote Access',
      'NOC Cleared Multi-Storey Building in E-11/3'
    ],
    description: 'Spacious, sunlit 3-bedroom luxury apartment in Sector E-11/3 with uninterrupted mountain views and peaceful ambiance.',
    locationDetails: 'Sector E-11/3, Islamabad',
    cdaStatus: 'CDA Approved',
    transferWorkType: 'Society Office Transfer',
    possessionStatus: 'Ready to Move'
  },
  {
    id: 'noc-b17-01',
    title: '10 Marla Prime Plot - B-17 Multi Gardens Block G (Executive)',
    slug: '10-marla-plot-b17-multi-gardens-block-g-executive',
    category: 'noc_societies',
    sectorSociety: 'B-17 Multi Gardens',
    type: 'Residential Plot',
    size: '10 Marla',
    dimensions: '35 x 70 (272 Sq. Yds)',
    sqft: 2450,
    statusBadge: 'NOC Confirmed / MPCHS',
    isFeatured: true,
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1524813686514-a57563d77d66?auto=format&fit=crop&w=1200&q=80'
    ],
    features: [
      'MPCHS Multi Gardens Flagship Project with CDA NOC',
      'Direct Dedicated M-1 Motorway Interchange Access',
      'Block G Executive Sector with Underground Electrification',
      'Lush Green Parks, Lakes & Commercial Markaz',
      'Fast Biometric Transfer at MPCHS Head Office G-8/F-10'
    ],
    description: 'Prime 10 Marla plot in Multi Gardens B-17 Block G (Executive). MPCHS is renowned for immaculate infrastructure, scenic lakes, and foolproof transfer security.',
    locationDetails: 'Multi Gardens B-17, Block G Executive, GT Road & M-1 Motorway, Islamabad',
    cdaStatus: 'NOC Confirmed',
    transferWorkType: 'Society Office Transfer',
    possessionStatus: 'Possession Available'
  },
  {
    id: 'noc-b17-02',
    title: '1 Kanal Boulevard Plot - B-17 Multi Gardens Block C',
    slug: '1-kanal-boulevard-plot-b17-multi-gardens-block-c',
    category: 'noc_societies',
    sectorSociety: 'B-17 Multi Gardens',
    type: 'Residential Plot',
    size: '1 Kanal',
    dimensions: '50 x 90 (500 Sq. Yds)',
    sqft: 4500,
    statusBadge: 'Possession Ready',
    isFeatured: false,
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80'
    ],
    features: [
      'Located in established Block C with hundreds of families residing',
      'Near MPCHS Lake, Sports Complex & Commercial Boulevard',
      'Gas, Electricity & Water Supply Operational',
      'Ready for immediate house construction',
      'Quick official transfer clearance'
    ],
    description: 'Fully developed 1 Kanal residential plot in B-17 Block C. Ready for instant construction in an idyllic gated community.',
    locationDetails: 'Block C, Multi Gardens B-17 Islamabad',
    cdaStatus: 'NOC Confirmed',
    transferWorkType: 'Society Office Transfer',
    possessionStatus: 'Immediate Possession'
  },
  {
    id: 'noc-f17-01',
    title: '10 Marla Possession Plot - Sector F-17 Tele Gardens',
    slug: '10-marla-plot-sector-f17-tele-gardens',
    category: 'noc_societies',
    sectorSociety: 'F-17 Tele Gardens',
    type: 'Residential Plot',
    size: '10 Marla',
    dimensions: '35 x 70 (272 Sq. Yds)',
    sqft: 2450,
    statusBadge: 'NOC Confirmed / CDA Approved',
    isFeatured: false,
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1200&q=80'
    ],
    features: [
      'MPCHS & T&T Co-developed CDA Approved Society',
      'Direct Access from Srinagar Highway & GT Road',
      '10 Minutes Drive to New Islamabad International Airport',
      'Complete Utilities with Active Residential Community',
      'Straightforward Transfer Procedure at Society Office'
    ],
    description: 'Prime 10 Marla residential plot in Tele Gardens F-17 Islamabad. Strategically nestled between GT Road and Islamabad Airport Corridor.',
    locationDetails: 'Sector F-17 Tele Gardens, MPCHS Islamabad',
    cdaStatus: 'NOC Confirmed',
    transferWorkType: 'Society Office Transfer',
    possessionStatus: 'Immediate Possession'
  },
  {
    id: 'noc-orchard-01',
    title: '1 Kanal Scenic Plot - Residencia Orchard MPCHS',
    slug: '1-kanal-plot-residencia-orchard-mpchs',
    category: 'noc_societies',
    sectorSociety: 'Residencia Orchard MPCHS',
    type: 'Residential Plot',
    size: '1 Kanal',
    dimensions: '50 x 90 (500 Sq. Yds)',
    sqft: 4500,
    statusBadge: 'NOC Confirmed / MPCHS',
    isFeatured: false,
    image: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=1200&q=80'
    ],
    features: [
      'Exclusive Boutique Farmhouse & Residential Scheme by MPCHS',
      'Lush Orchard Landscape with Tree-Lined Avenues',
      'Gated Community with 24/7 Monitored Security',
      'Solid Ground Topography with Scenic Margalla Vistas',
      'Guaranteed Clear Title and MPCHS Official Transfer'
    ],
    description: 'Experience tranquil living at Residencia Orchard MPCHS. A high-grade residential sanctuary offering immense privacy and nature-inspired master planning.',
    locationDetails: 'Residencia Orchard MPCHS, Main GT Road Corridor, Islamabad',
    cdaStatus: 'NOC Confirmed',
    transferWorkType: 'Society Office Transfer',
    possessionStatus: 'Balloted / Ready for Transfer'
  },
  {
    id: 'noc-ft-01',
    title: '8 Marla Prime Commercial Plot - Faisal Town Phase 1',
    slug: '8-marla-commercial-plot-faisal-town-phase-1',
    category: 'noc_societies',
    sectorSociety: 'Faisal Town',
    type: 'Commercial Plot',
    size: '8 Marla',
    dimensions: '40 x 45 Commercial Plaza Land',
    sqft: 1800,
    statusBadge: 'High Return Commercial',
    isFeatured: true,
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80'
    ],
    features: [
      'Main Commercial Markaz Frontage in Faisal Town (Zedem)',
      'Permitted for Multi-Storey Commercial Plaza (B+G+4 Floors)',
      'Dedicated Motorway M-1 Interchange (Faisal Town Exit)',
      '100% NOC Cleared & Possession Handed Over',
      'Huge Footfall & Exceptional Rental ROI on Commercial Plazas'
    ],
    description: 'Rare commercial plot opportunity in the booming Faisal Town Phase 1. Ready for plaza construction with substantial rental yield potential.',
    locationDetails: 'Main Commercial Hub, Faisal Town (FT-1), Near Fateh Jang Interchange, Islamabad',
    cdaStatus: 'NOC Confirmed',
    transferWorkType: 'Society Office Transfer',
    possessionStatus: 'Immediate Possession'
  },
  {
    id: 'noc-fh-01',
    title: '1 Kanal Executive Block Plot - Faisal Hills Taxila/Islamabad',
    slug: '1-kanal-executive-block-faisal-hills',
    category: 'noc_societies',
    sectorSociety: 'Faisal Hills',
    type: 'Residential Plot',
    size: '1 Kanal',
    dimensions: '50 x 90 (500 Sq. Yds)',
    sqft: 4500,
    statusBadge: 'Margalla Hill Facing',
    isFeatured: true,
    image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80'
    ],
    features: [
      'Located in prestigious Executive Block overlooking Margalla Hills',
      'Walking Distance to Faisal Jewel Landmark Tower & Grand Cricket Stadium',
      '225 Feet Wide Main Grand Boulevard Connection',
      'Zedem International NOC Confirmed Master Community',
      'Immediate Zedem Head Office Biometric Transfer'
    ],
    description: 'Premier 1 Kanal plot in Executive Block of Faisal Hills. Breathtaking mountain backdrop, underground utilities, and world-class educational & sports facilities.',
    locationDetails: 'Executive Block, Faisal Hills, Main GT Road Islamabad/Taxila',
    cdaStatus: 'NOC Confirmed',
    transferWorkType: 'Society Office Transfer',
    possessionStatus: 'Immediate Possession'
  },
  {
    id: 'transfer-case-01',
    title: 'Family Inheritance & Succession Property Settlement Desk',
    slug: 'family-inheritance-succession-property-settlement-islamabad',
    category: 'transfer_cases',
    sectorSociety: 'F-10',
    type: 'Plot File / Transfer Case',
    size: 'Custom Valuation',
    dimensions: 'All CDA Sectors & Societies',
    sqft: 'Variable',
    statusBadge: 'Legal Transfer Support',
    isFeatured: true,
    image: 'https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=1200&q=80'
    ],
    features: [
      'Comprehensive Legal Resolution for Complex Family Property Cases',
      'CDA Estate Management One-Window Succession Transfer Filing',
      'Heirship Certificate & Legal Succession Representation',
      'Resolution of Stalled / Disputed Society Files (B-17, Faisal Town, etc.)',
      'Confidential, Swift & 100% Lawful Property Documentation',
      'Expert Guidance from Senior Real Estate Legal Consultants'
    ],
    description: 'A2Z Marketing specializes in assisting families, heirs, and overseas Pakistanis with complicated estate inheritance, succession transfers, CDA record updates, and society file transfers without unnecessary delays or bureaucratic hurdles.',
    locationDetails: 'A2Z Marketing Legal & Transfer Desk, F-10 Markaz Islamabad',
    cdaStatus: 'CDA Direct Sector',
    transferWorkType: 'Family Settlement / Succession',
    possessionStatus: 'Balloted / Ready for Transfer'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't-1',
    name: 'Brigadier (R) Tariq Mahmood',
    role: 'Homeowner & Investor',
    location: 'Sector F-10/2, Islamabad',
    comment: 'A2Z Marketing handled the purchase of our 1 Kanal villa in F-10 and a commercial plot in Faisal Town flawlessly. Their office at F-10 Markaz is extremely professional. Best consultants for transparent CDA transfers!',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    projectDealt: 'F-10 Villa & Faisal Town Commercial'
  },
  {
    id: 't-2',
    name: 'Dr. Shahida Parveen & Family',
    role: 'Overseas Pakistani (UK)',
    location: 'Manchester, UK / Islamabad',
    comment: 'We booked a 2-bed luxury suite in Faisal Jewel through A2Z Marketing. They provided regular construction updates and handled our overseas biometric documentation without us needing to fly to Pakistan. Highly trustworthy!',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
    projectDealt: 'Faisal Jewel Apartment (Faisal Hills)'
  },
  {
    id: 't-3',
    name: 'Chaudhry Kamran Aslam',
    role: 'Commercial Developer',
    location: 'B-17 Multi Gardens, Islamabad',
    comment: 'When dealing with CDA sectors C-14 and C-15 plots, you need an agent who knows the exact ground status and CDA town planning. A2Z Marketing guided us with 100% precision. 5 stars all the way.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    projectDealt: 'Sector C-14 & C-15 Plots'
  },
  {
    id: 't-4',
    name: 'Malik Zeeshan Raza',
    role: 'Heir & Estate Client',
    location: 'E-11 / I-15 Islamabad',
    comment: 'We had a stuck inheritance transfer in CDA Estate Management for 3 years. A2Z Marketing resolved all family documentation and legal transfer paperwork within weeks. Their expertise in family cases is unmatched.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80',
    projectDealt: 'CDA Succession & Transfer Case'
  }
];

export const SERVICES: ServiceItem[] = [
  {
    id: 's-1',
    title: 'Sale & Purchase Advisory',
    shortDesc: 'Strategic buying and selling of residential & commercial plots across Islamabad CDA sectors and top NOC societies.',
    fullDesc: 'We assist buyers, sellers, and corporate investors with transparent pricing, instant market valuations, and direct owner listings across C-14, C-15, C-16, I-14, I-15, I-16, F-10, F-11, B-17, Faisal Town, and Faisal Hills.',
    iconName: 'Building2',
    highlights: ['100% Verified Direct Owners', 'Zero Hidden Fees', 'Market Assessment Reports', 'Prime Boulevard & Corner Inventory']
  },
  {
    id: 's-2',
    title: 'CDA & Society Transfer Work',
    shortDesc: 'Fast-track biometric and one-window transfer facilitation at CDA Headquarters and Society Offices.',
    fullDesc: 'Navigating CDA One-Window Directorate or Society Transfer Offices (MPCHS, Zedem International) can be daunting. We prepare complete transfer sets, NDC (No Demand Certificate), tax vouchers, and accompany you for hassle-free execution.',
    iconName: 'FileCheck2',
    highlights: ['CDA One-Window Processing', 'Tax & FBR Assistance (236K/236C)', 'NDC & Clearance Verification', 'Overseas POA Execution']
  },
  {
    id: 's-3',
    title: 'Family Inheritance & Legal Cases',
    shortDesc: 'Specialized legal settlement, heirship title clearing, and succession transfer resolution for complicated properties.',
    fullDesc: 'We have dedicated real estate legal advisors to resolve inherited property disputes, deceased owner transfer cases, multi-heir settlements, missing file records, and disputed sector allocations with utmost confidentiality and lawful standing.',
    iconName: 'Scale',
    highlights: ['Succession Certificate Support', 'Disputed File Resolution', 'Heir Allocation & Division', 'CDA Legal Estate Handling']
  },
  {
    id: 's-4',
    title: 'Faisal Jewel Specialist Desk',
    shortDesc: 'Authorized consultation and priority bookings for Faisal Jewel luxury apartments and penthouses in Faisal Hills.',
    fullDesc: 'Direct inventory access for Faisal Jewel luxury suites, high-rise penthouses, and retail floors. We provide 3D floor plans, installment schedule structuring, and early possession assistance.',
    iconName: 'Gem',
    highlights: ['Direct Tower Inventory', 'Margalla View Units', 'Installment Structuring', 'High ROI Rental Projections']
  },
  {
    id: 's-5',
    title: 'NOC & Title Verification',
    shortDesc: 'Rigorous due diligence ensuring every plot and society has confirmed NOC and zero litigation.',
    fullDesc: 'Never risk your hard-earned capital. We conduct deep title searches, CDA layout plan checks, society master-plan confirmations, and revenue record inspections before you invest a single Rupee.',
    iconName: 'ShieldCheck',
    highlights: ['CDA Master Plan Verification', 'Revenue & Patwari Record Cross-Check', 'Litigation Free Assurance', 'Society NOC Tracking']
  },
  {
    id: 's-6',
    title: 'Overseas Pakistani Concierge',
    shortDesc: 'End-to-end remote buying, video site-inspections, power of attorney handling, and property management for expats.',
    fullDesc: 'Thousands of overseas Pakistanis trust A2Z Marketing for safe remote real estate acquisitions. We provide live HD video inspections, biometric embassy coordination, and dedicated relationship managers.',
    iconName: 'Globe2',
    highlights: ['Live Video Inspections', 'Embassy POA Legalization', 'Bank-to-Bank Escrow Guidance', 'Rental Management Support']
  }
];

export const SECTORS_LIST = [
  {
    name: 'Sector C-14, C-15 & C-16',
    category: 'CDA Sectors',
    badge: 'Margalla Foothills',
    desc: 'Rapidly developing scenic CDA sectors directly connected via Margalla Avenue. High appreciation potential for 10 Marla and 1 Kanal plots.',
    status: 'CDA Approved'
  },
  {
    name: 'Sector I-14, I-15 & I-16',
    category: 'CDA Sectors',
    badge: 'Affordable Living & High ROI',
    desc: 'Fastest growing residential sectors in Islamabad. Excellent infrastructure with 5 & 7 Marla plots ideal for budget home construction.',
    status: 'Possession Available'
  },
  {
    name: 'Sector F-10, F-11 & E-11',
    category: 'CDA Sectors',
    badge: 'Elite Capital Living',
    desc: 'Islamabad’s most prestigious and mature sectors. Home to luxury villas, diplomatic residences, and thriving commercial markaz.',
    status: 'Established Prime'
  },
  {
    name: 'B-17 Multi Gardens (MPCHS)',
    category: 'NOC Confirmed Societies',
    badge: 'M-1 Interchange Access',
    desc: 'Fully developed MPCHS society with dedicated motorway interchange, scenic lakes, modern sports complex, and executive blocks.',
    status: 'NOC Confirmed'
  },
  {
    name: 'Faisal Town & Faisal Hills',
    category: 'NOC Confirmed Societies',
    badge: 'Zedem International',
    desc: 'Master-planned communities by Chaudhry Abdul Majeed. Featuring Faisal Jewel, wide Grand Boulevards, and premium amenities.',
    status: 'NOC Confirmed'
  },
  {
    name: 'F-17 & Residencia Orchard',
    category: 'NOC Confirmed Societies',
    badge: 'Near Airport & GT Road',
    desc: 'Tele Gardens F-17 and MPCHS Residencia Orchard offering peaceful suburban living with direct connectivity to Islamabad center.',
    status: 'NOC Confirmed'
  }
];
