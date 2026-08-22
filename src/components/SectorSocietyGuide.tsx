import React, { useState } from 'react';
import { 
  MapPin, 
  ShieldCheck, 
  ArrowRight, 
  Compass, 
  Building2, 
  Layers, 
  FileCheck2,
  CheckCircle2
} from 'lucide-react';
import { COMPANY_INFO } from '../data/propertiesData';

interface SectorSocietyGuideProps {
  onSectorFilter: (sectorName: string, category: 'cda_sectors' | 'noc_societies') => void;
}

interface SectorInfo {
  id: string;
  name: string;
  category: 'cda_sectors' | 'noc_societies';
  tagline: string;
  status: string;
  transferType: string;
  plotSizes: string[];
  locationDesc: string;
  investmentPotential: string;
  keyFeatures: string[];
}

const SECTORS_DATA: SectorInfo[] = [
  {
    id: 'c-15',
    name: 'Sector C-15 & C-14',
    category: 'cda_sectors',
    tagline: 'Margalla Avenue Scenic Gateway',
    status: 'CDA Approved / Fast-Track Development',
    transferType: 'CDA Headquarters One-Window',
    plotSizes: ['10 Marla (35x70)', '1 Kanal (50x90)'],
    locationDesc: 'Directly linked via newly constructed Margalla Avenue, 5 mins from F-10/F-11.',
    investmentPotential: 'High Capital Growth (150%+ 3-year projection)',
    keyFeatures: ['Mountain views', 'Direct CDA one-window transfer', 'Solid land topography']
  },
  {
    id: 'c-16',
    name: 'Sector C-16',
    category: 'cda_sectors',
    tagline: 'Capital Master Expansion Zone',
    status: 'CDA Approved / Balloted',
    transferType: 'CDA Headquarters One-Window',
    plotSizes: ['1 Kanal (50x90)', '2 Kanal'],
    locationDesc: 'Adjacent to C-15 with 100ft wide access boulevards towards GT Road.',
    investmentPotential: 'Ideal for Long-Term High ROI Estate Portfolios',
    keyFeatures: ['Main 100ft Boulevard', 'CDA Biometric verification', 'Rapid survey works']
  },
  {
    id: 'i-15',
    name: 'Sector I-15 (Sub-sectors 1, 2, 3, 4)',
    category: 'cda_sectors',
    tagline: 'Affordable Living & High Rental Yield',
    status: 'Possession Live / Houses Under Construction',
    transferType: 'CDA Headquarters One-Window',
    plotSizes: ['5 Marla (25x50)', '7 Marla (30x60)'],
    locationDesc: 'Near GT Road and IJP Road corridor, Islamabad.',
    investmentPotential: 'Instant Rental Income & Affordable Home Construction',
    keyFeatures: ['Carpeted roads & street lights', 'Water & electricity available', 'Immediate possession']
  },
  {
    id: 'i-14-i-16',
    name: 'Sector I-14 & I-16',
    category: 'cda_sectors',
    tagline: 'Thriving Educational & Residential Hub',
    status: 'CDA Approved / High Population Density',
    transferType: 'CDA Headquarters One-Window',
    plotSizes: ['5 Marla', '7 Marla', '10 Marla'],
    locationDesc: 'Surrounding Riphah University and Motorway Link, Islamabad.',
    investmentPotential: 'Consistent student/family tenant demand',
    keyFeatures: ['Operational markets & banks', 'Low barrier to entry', 'Zero litigation risk']
  },
  {
    id: 'f-10-f-11',
    name: 'Sector F-10, F-11 & E-11',
    category: 'cda_sectors',
    tagline: 'Prestige Living in Capital Center',
    status: 'Mature Prime Sector',
    transferType: 'CDA One-Window / Direct Owner',
    plotSizes: ['10 Marla', '1 Kanal', '2 Kanal Villas & Plazas'],
    locationDesc: 'Next to Fatima Jinnah Park (F-9), overlooking Margalla.',
    investmentPotential: 'Blue-Chip Wealth Preservation & Luxury Resale',
    keyFeatures: ['F-10 Markaz commercial hub', 'Diplomatic & executive residences', 'Generational asset']
  },
  {
    id: 'b-17',
    name: 'Multi Gardens B-17 (MPCHS)',
    category: 'noc_societies',
    tagline: 'Master-Planned Gated Community',
    status: 'CDA NOC Confirmed',
    transferType: 'MPCHS Head Office G-8/F-10',
    plotSizes: ['5 Marla', '8 Marla', '10 Marla', '1 Kanal', '2 Kanal'],
    locationDesc: 'Main GT Road & Dedicated M-1 Motorway Interchange, Islamabad.',
    investmentPotential: 'Stable liquid secondary market & fast building activity',
    keyFeatures: ['Dedicated M-1 Interchange', 'Scenic MPCHS Lake & Parks', 'Block G Executive sector']
  },
  {
    id: 'faisal-hills',
    name: 'Faisal Hills (Blocks A, B, C & Exec)',
    category: 'noc_societies',
    tagline: 'Zedem International at Margalla Hills',
    status: 'NOC Confirmed',
    transferType: 'Zedem Head Office Biometric Transfer',
    plotSizes: ['5 Marla', '8 Marla', '10 Marla', '1 Kanal', '2 Kanal', 'Faisal Jewel'],
    locationDesc: 'Main GT Road Taxila/Islamabad near Margalla Foothills.',
    investmentPotential: 'Massive appreciation propelled by Faisal Jewel landmark tower',
    keyFeatures: ['Faisal Jewel Luxury Tower', '225ft Grand Boulevard', 'Underground electrification']
  },
  {
    id: 'faisal-town',
    name: 'Faisal Town (FT-1 & FT-2)',
    category: 'noc_societies',
    tagline: 'Airport Corridor Commercial Powerhouse',
    status: 'NOC Confirmed / Fully Populated',
    transferType: 'Zedem Head Office Biometric Transfer',
    plotSizes: ['5.5 Marla', '8 Marla Commercial', '10 Marla', '1 Kanal'],
    locationDesc: 'Next to M-1 Motorway Interchange (Fateh Jang / Airport Exit).',
    investmentPotential: 'Tremendous commercial plaza rental ROI',
    keyFeatures: ['Dedicated Motorway Interchange', 'Commercial Plaza Markaz', 'Immediate possession']
  },
  {
    id: 'f17-orchard',
    name: 'F-17 Tele Gardens & Residencia Orchard',
    category: 'noc_societies',
    tagline: 'Serene MPCHS Countryside Living',
    status: 'CDA NOC Confirmed',
    transferType: 'MPCHS & Society Office',
    plotSizes: ['7 Marla', '10 Marla', '1 Kanal Farmhouse/Plot'],
    locationDesc: 'Strategically located off Srinagar Highway & GT Road Corridor.',
    investmentPotential: 'High demand from Islamabad Airport and Capital professionals',
    keyFeatures: ['Airport proximity', 'Gated peaceful atmosphere', 'Clear CDA approved layout']
  }
];

export const SectorSocietyGuide: React.FC<SectorSocietyGuideProps> = ({ onSectorFilter }) => {
  const [activeTab, setActiveTab] = useState<'cda_sectors' | 'noc_societies'>('cda_sectors');
  const [selectedSector, setSelectedSector] = useState<SectorInfo>(SECTORS_DATA[0]);

  const filteredList = SECTORS_DATA.filter(s => s.category === activeTab);

  return (
    <section id="sectors-guide-section" className="py-20 bg-[#001B3D] relative overflow-hidden border-b border-[#00346E]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-sm bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-semibold uppercase tracking-wider mb-3">
            <Compass className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Islamabad Area Knowledge & Due Diligence</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-extrabold text-white font-serif tracking-tight uppercase">
            Specialized <span className="text-[#D4AF37]">CDA Sectors & NOC Societies</span>
          </h2>
          <p className="text-gray-300 text-sm sm:text-base mt-2 font-light">
            A2Z Marketing holds daily on-ground presence in all CDA sectors and approved societies. Compare ground status, transfer workflows, and plot availabilities.
          </p>
        </div>

        {/* Category Switcher Tabs */}
        <div className="flex justify-center mb-8">
          <div className="bg-[#002855] border border-[#D4AF37]/20 p-1.5 rounded-lg inline-flex gap-2">
            <button
              onClick={() => {
                setActiveTab('cda_sectors');
                const firstCda = SECTORS_DATA.find(s => s.category === 'cda_sectors');
                if (firstCda) setSelectedSector(firstCda);
              }}
              className={`px-5 py-2.5 rounded-sm text-xs sm:text-sm font-bold uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === 'cda_sectors'
                  ? 'bg-[#D4AF37] text-[#001B3D] shadow-lg shadow-[#D4AF37]/20'
                  : 'text-gray-300 hover:text-white'
              }`}
            >
              CDA Sectors (C-14, C-15, C-16, I-14, I-15, I-16, F-10, F-11, E-11)
            </button>

            <button
              onClick={() => {
                setActiveTab('noc_societies');
                const firstNoc = SECTORS_DATA.find(s => s.category === 'noc_societies');
                if (firstNoc) setSelectedSector(firstNoc);
              }}
              className={`px-5 py-2.5 rounded-sm text-xs sm:text-sm font-bold uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === 'noc_societies'
                  ? 'bg-[#D4AF37] text-[#001B3D] shadow-lg shadow-[#D4AF37]/20'
                  : 'text-gray-300 hover:text-white'
              }`}
            >
              NOC Societies (B-17, F-17, Orchard MPCHS, Faisal Town & Hills)
            </button>
          </div>
        </div>

        {/* Interactive Dual-Panel Guide Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Sector Selector List (5 Cols) */}
          <div className="lg:col-span-5 space-y-2.5">
            {filteredList.map((sector) => {
              const isSelected = selectedSector.id === sector.id;
              return (
                <button
                  key={sector.id}
                  onClick={() => setSelectedSector(sector)}
                  className={`w-full text-left p-4 rounded-lg border transition-all duration-200 cursor-pointer flex items-center justify-between ${
                    isSelected
                      ? 'bg-[#002855] border-[#D4AF37] shadow-lg shadow-[#00142D]'
                      : 'bg-[#00142D] border-[#00346E] hover:bg-[#002855] hover:border-[#D4AF37]/40'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className={`text-sm font-bold font-serif uppercase tracking-wide ${isSelected ? 'text-[#D4AF37]' : 'text-white'}`}>
                        {sector.name}
                      </span>
                      <span className="text-[10px] px-2 py-0.5 rounded-sm bg-[#001B3D] text-gray-300 uppercase tracking-wider border border-[#00346E]">
                        {sector.status.split('/')[0]}
                      </span>
                    </div>
                    <p className="text-xs text-gray-400 font-light">{sector.tagline}</p>
                  </div>

                  <ArrowRight className={`w-4 h-4 transition-transform ${isSelected ? 'text-[#D4AF37] translate-x-1' : 'text-gray-600'}`} />
                </button>
              );
            })}
          </div>

          {/* Selected Sector Deep-Dive Dossier (7 Cols) */}
          <div className="lg:col-span-7 bg-[#002855] border border-[#D4AF37]/30 rounded-lg p-6 sm:p-8 space-y-6 shadow-2xl backdrop-blur-xl">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#00346E] pb-5">
              <div>
                <span className="text-xs font-bold text-[#D4AF37] uppercase tracking-wider">
                  {selectedSector.category === 'cda_sectors' ? 'Capital Development Authority (CDA)' : 'NOC Confirmed Society'}
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-serif mt-1 uppercase tracking-wide">
                  {selectedSector.name}
                </h3>
                <p className="text-xs text-gray-300 mt-1 font-light">{selectedSector.tagline}</p>
              </div>

              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-sm text-xs font-bold uppercase tracking-wider bg-[#001B3D] text-emerald-400 border border-emerald-500/40 flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{selectedSector.status}</span>
                </span>
              </div>
            </div>

            {/* Quick Specs Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="bg-[#001B3D] p-3.5 rounded-sm border border-[#00346E]">
                <div className="text-gray-400 font-semibold uppercase text-[10px] tracking-wider mb-1">Official Transfer Directorate:</div>
                <div className="text-[#D4AF37] font-bold">{selectedSector.transferType}</div>
              </div>

              <div className="bg-[#001B3D] p-3.5 rounded-sm border border-[#00346E]">
                <div className="text-gray-400 font-semibold uppercase text-[10px] tracking-wider mb-1">Available Plot Categories:</div>
                <div className="text-white font-bold">{selectedSector.plotSizes.join(', ')}</div>
              </div>
            </div>

            {/* Location & Investment Insight */}
            <div className="space-y-3 text-xs sm:text-sm">
              <div className="bg-[#001B3D] p-4 rounded-sm border border-[#00346E]">
                <strong className="text-[#D4AF37] block mb-1 uppercase text-xs tracking-wide">Location Strategic Advantage:</strong>
                <span className="text-gray-300 font-light">{selectedSector.locationDesc}</span>
              </div>

              <div className="bg-[#001B3D] p-4 rounded-sm border border-[#00346E]">
                <strong className="text-emerald-400 block mb-1 uppercase text-xs tracking-wide">Investment & ROI Potential:</strong>
                <span className="text-gray-300 font-light">{selectedSector.investmentPotential}</span>
              </div>
            </div>

            {/* Key Advantages Checklist */}
            <div>
              <div className="text-xs font-bold text-gray-300 uppercase tracking-wider mb-2.5">
                Key Sector Features:
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {selectedSector.keyFeatures.map((kf, idx) => (
                  <div key={idx} className="flex items-center gap-2 bg-[#001B3D] p-2.5 rounded-sm border border-[#00346E] text-xs text-gray-200">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                    <span>{kf}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Bar */}
            <div className="pt-4 border-t border-[#00346E] flex flex-col sm:flex-row items-center justify-between gap-3">
              <button
                onClick={() => onSectorFilter(selectedSector.name.split(' ')[0], selectedSector.category)}
                id="filter-this-sector-btn"
                className="w-full sm:w-auto px-5 py-2.5 rounded-sm bg-[#D4AF37] hover:bg-[#F1C40F] text-[#001B3D] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md"
              >
                <span>Browse Inventory in {selectedSector.name}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <a
                href={`https://wa.me/${COMPANY_INFO.phoneRaw}?text=Hello%20A2Z%20Marketing,%20I%20need%20details%20and%20rates%20for%20${encodeURIComponent(selectedSector.name)}.`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto text-xs text-[#D4AF37] hover:text-[#F1C40F] font-semibold text-center uppercase tracking-wider"
              >
                Direct Sector Consultation on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
