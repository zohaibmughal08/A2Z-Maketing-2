import React from 'react';
import { 
  Search, 
  MapPin, 
  Building, 
  Layers, 
  ShieldCheck, 
  Phone, 
  MessageCircle, 
  Sparkles, 
  CheckCircle2, 
  ArrowRight,
  Gem,
  Award
} from 'lucide-react';
import { COMPANY_INFO } from '../data/propertiesData';
import { FilterState, SectorSociety, PropertyType } from '../types';

interface HeroSectionProps {
  filterState: FilterState;
  setFilterState: React.Dispatch<React.SetStateAction<FilterState>>;
  onSearchSubmit: () => void;
}

const POPULAR_TAGS = [
  { label: 'Faisal Jewel Luxury Suites', sector: 'Faisal Jewel', category: 'faisal_jewel' },
  { label: 'Sector C-14 & C-15', sector: 'C-15', category: 'cda_sectors' },
  { label: 'B-17 Multi Gardens', sector: 'B-17 Multi Gardens', category: 'noc_societies' },
  { label: 'Sector I-15 Possession', sector: 'I-15', category: 'cda_sectors' },
  { label: 'Faisal Hills', sector: 'Faisal Hills', category: 'noc_societies' },
  { label: 'F-10 / F-11 Prime', sector: 'F-10', category: 'cda_sectors' },
  { label: 'Family Transfer Desk', sector: '', category: 'transfer_cases' },
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  filterState,
  setFilterState,
  onSearchSubmit
}) => {
  const handleTagClick = (sector: string, category: any) => {
    setFilterState(prev => ({
      ...prev,
      sectorSociety: sector,
      category: category || 'all',
      searchTerm: ''
    }));
    onSearchSubmit();
  };

  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-[#001B3D]">
      {/* Background Architectural Canvas with Navy Overlays & Gold Ambient Glows */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=85" 
          alt="Luxury Islamabad Real Estate Background" 
          className="w-full h-full object-cover object-center opacity-20 scale-105 transform motion-safe:animate-subtle-zoom"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#00142D]/95 via-[#001B3D]/90 to-[#001B3D]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(212,175,55,0.15),rgba(255,255,255,0))]"></div>
        
        {/* Subtle geometric gold grids */}
        <div className="absolute -top-40 right-10 w-96 h-96 rounded-full bg-[#D4AF37]/10 blur-3xl pointer-events-none"></div>
        <div className="absolute top-1/2 left-0 w-80 h-80 rounded-full bg-[#00346E]/30 blur-3xl pointer-events-none"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Top Badges */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-sm bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-semibold backdrop-blur-md shadow-lg shadow-[#D4AF37]/10 uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>A2Z Marketing • Premier Islamabad Real Estate & Legal Transfers</span>
          </div>

          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-sm bg-[#002855] border border-[#D4AF37]/30 text-gray-200 text-xs font-medium backdrop-blur-md uppercase tracking-wider">
            <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>F-10 Markaz, Islamabad</span>
          </div>
        </div>

        {/* Main Headline */}
        <div className="text-center max-w-4xl mx-auto mb-10">
          <div className="text-[#D4AF37] font-serif italic text-lg sm:text-xl mb-2">Elegance in Islamabad Real Estate</div>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white font-serif tracking-tight leading-tight md:leading-tight mb-5 uppercase">
            Discover Verified Properties in <br className="hidden sm:inline" />
            <span className="text-[#D4AF37]">Islamabad CDA Sectors</span> & NOC Societies
          </h1>
          
          <p className="text-gray-300 text-base sm:text-lg leading-relaxed max-w-3xl mx-auto font-light">
            Specializing in CDA Sectors <span className="text-[#D4AF37] font-semibold">(C-14, C-15, C-16, I-14, I-15, I-16, F-10, F-11, E-11)</span>, 
            NOC Confirmed Societies <span className="text-[#D4AF37] font-semibold">(B-17, F-17, Residencia Orchard MPCHS, Faisal Town & Faisal Hills)</span>, 
            exclusive <span className="text-[#D4AF37] font-semibold">Faisal Jewel Luxury Apartments</span>, Sale / Purchase, Official Transfer Work & Family Legal Cases.
          </p>
        </div>

        {/* Hero Search & Filter Console */}
        <div className="max-w-5xl mx-auto bg-[#002855] border border-[#D4AF37]/20 rounded-lg p-5 sm:p-6 shadow-2xl backdrop-blur-xl mb-8">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xs uppercase tracking-widest font-bold text-[#D4AF37]">Refine Your Search</h3>
            <span className="text-[10px] uppercase text-[#D4AF37] tracking-wider font-semibold">Verified CDA & NOC Status</span>
          </div>

          {/* Filter Type Pills */}
          <div className="flex flex-wrap gap-2 pb-4 mb-4 border-b border-[#00346E]">
            <button
              onClick={() => setFilterState(prev => ({ ...prev, category: 'all' }))}
              id="hero-tab-all"
              className={`px-4 py-1.5 rounded-sm text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                filterState.category === 'all'
                  ? 'bg-[#D4AF37] text-[#001B3D] shadow-md shadow-[#D4AF37]/20'
                  : 'bg-[#001B3D] text-gray-300 hover:bg-[#00346E] hover:text-white'
              }`}
            >
              All Inventory
            </button>

            <button
              onClick={() => setFilterState(prev => ({ ...prev, category: 'cda_sectors' }))}
              id="hero-tab-cda"
              className={`px-4 py-1.5 rounded-sm text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                filterState.category === 'cda_sectors'
                  ? 'bg-[#D4AF37] text-[#001B3D] shadow-md shadow-[#D4AF37]/20'
                  : 'bg-[#001B3D] text-gray-300 hover:bg-[#00346E] hover:text-white'
              }`}
            >
              CDA Sectors (C-14, C-15, I-15, F-10...)
            </button>

            <button
              onClick={() => setFilterState(prev => ({ ...prev, category: 'noc_societies' }))}
              id="hero-tab-noc"
              className={`px-4 py-1.5 rounded-sm text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                filterState.category === 'noc_societies'
                  ? 'bg-[#D4AF37] text-[#001B3D] shadow-md shadow-[#D4AF37]/20'
                  : 'bg-[#001B3D] text-gray-300 hover:bg-[#00346E] hover:text-white'
              }`}
            >
              NOC Societies (B-17, Faisal Hills/Town...)
            </button>

            <button
              onClick={() => setFilterState(prev => ({ ...prev, category: 'faisal_jewel' }))}
              id="hero-tab-faisal-jewel"
              className={`px-4 py-1.5 rounded-sm text-xs font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center gap-1 ${
                filterState.category === 'faisal_jewel'
                  ? 'bg-[#D4AF37] text-[#001B3D] shadow-md shadow-[#D4AF37]/20'
                  : 'bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/30 hover:bg-[#D4AF37]/20'
              }`}
            >
              <Gem className="w-3.5 h-3.5" />
              <span>Faisal Jewel Luxury Apartments</span>
            </button>

            <button
              onClick={() => setFilterState(prev => ({ ...prev, category: 'transfer_cases' }))}
              id="hero-tab-transfers"
              className={`px-4 py-1.5 rounded-sm text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                filterState.category === 'transfer_cases'
                  ? 'bg-[#D4AF37] text-[#001B3D] shadow-md shadow-[#D4AF37]/20'
                  : 'bg-[#001B3D] text-gray-300 hover:bg-[#00346E] hover:text-white'
              }`}
            >
              Transfer & Family Cases
            </button>
          </div>

          {/* Search Inputs Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {/* Sector / Society Selector */}
            <div>
              <label className="block text-[10px] uppercase font-bold text-gray-300 opacity-80 tracking-wider mb-1.5 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>Location / Sector</span>
              </label>
              <select
                value={filterState.sectorSociety}
                onChange={(e) => setFilterState(prev => ({ ...prev, sectorSociety: e.target.value }))}
                id="hero-filter-sector"
                className="w-full bg-[#001B3D] border border-gray-700 rounded-sm px-3.5 py-2.5 text-sm text-[#FDFDFD] focus:outline-none focus:border-[#D4AF37] transition-colors"
              >
                <option value="">All CDA Sectors & NOC Societies</option>
                <optgroup label="CDA Direct Sectors">
                  <option value="C-14">Sector C-14 Islamabad</option>
                  <option value="C-15">Sector C-15 Islamabad</option>
                  <option value="C-16">Sector C-16 Islamabad</option>
                  <option value="I-14">Sector I-14 Islamabad</option>
                  <option value="I-15">Sector I-15 Islamabad</option>
                  <option value="I-16">Sector I-16 Islamabad</option>
                  <option value="F-10">Sector F-10 Islamabad</option>
                  <option value="F-11">Sector F-11 Islamabad</option>
                  <option value="E-11">Sector E-11 Islamabad</option>
                </optgroup>
                <optgroup label="NOC Confirmed Societies">
                  <option value="B-17 Multi Gardens">B-17 Multi Gardens (MPCHS)</option>
                  <option value="F-17 Tele Gardens">F-17 Tele Gardens (MPCHS)</option>
                  <option value="Residencia Orchard MPCHS">Residencia Orchard MPCHS</option>
                  <option value="Faisal Town">Faisal Town (Zedem)</option>
                  <option value="Faisal Hills">Faisal Hills (Taxila / Margalla)</option>
                </optgroup>
                <optgroup label="Signature Towers">
                  <option value="Faisal Jewel">Faisal Jewel (Faisal Hills)</option>
                </optgroup>
              </select>
            </div>

            {/* Property Type Selector */}
            <div>
              <label className="block text-[10px] uppercase font-bold text-gray-300 opacity-80 tracking-wider mb-1.5 flex items-center gap-1">
                <Building className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>Property Type</span>
              </label>
              <select
                value={filterState.propertyType}
                onChange={(e) => setFilterState(prev => ({ ...prev, propertyType: e.target.value }))}
                id="hero-filter-type"
                className="w-full bg-[#001B3D] border border-gray-700 rounded-sm px-3.5 py-2.5 text-sm text-[#FDFDFD] focus:outline-none focus:border-[#D4AF37] transition-colors"
              >
                <option value="">All Property Types</option>
                <option value="Residential Plot">Residential Plot</option>
                <option value="Commercial Plot">Commercial Plot</option>
                <option value="Luxury Apartment">Luxury Apartment</option>
                <option value="Executive Penthouse">Executive Penthouse</option>
                <option value="Designer Villa / House">Designer Villa / House</option>
                <option value="Plot File / Transfer Case">Plot File / Transfer Case</option>
              </select>
            </div>

            {/* Size / Dimensions Selector */}
            <div>
              <label className="block text-[10px] uppercase font-bold text-gray-300 opacity-80 tracking-wider mb-1.5 flex items-center gap-1">
                <Layers className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>Plot / Unit Size</span>
              </label>
              <select
                value={filterState.size}
                onChange={(e) => setFilterState(prev => ({ ...prev, size: e.target.value }))}
                id="hero-filter-size"
                className="w-full bg-[#001B3D] border border-gray-700 rounded-sm px-3.5 py-2.5 text-sm text-[#FDFDFD] focus:outline-none focus:border-[#D4AF37] transition-colors"
              >
                <option value="">All Plot & Unit Sizes</option>
                <option value="5 Marla">5 Marla (25 x 50)</option>
                <option value="7 Marla">7 Marla (30 x 60)</option>
                <option value="8 Marla">8 Marla Commercial</option>
                <option value="10 Marla">10 Marla (35 x 70)</option>
                <option value="1 Kanal">1 Kanal (50 x 90)</option>
                <option value="2 Bed Luxury">2 Bed Luxury Suite</option>
                <option value="3 Bed Luxury">3 Bed Luxury Suite</option>
                <option value="4 Bed Penthouse">Penthouse Sky Suite</option>
              </select>
            </div>

            {/* Search Trigger Button */}
            <div className="flex flex-col justify-end">
              <button
                onClick={onSearchSubmit}
                id="hero-search-submit-btn"
                className="w-full py-2.5 px-4 rounded-sm bg-[#D4AF37] text-[#001B3D] hover:bg-[#F1C40F] font-bold text-xs uppercase tracking-wider shadow-lg shadow-[#D4AF37]/25 flex items-center justify-center gap-2 transition-all cursor-pointer active:scale-[0.99]"
              >
                <Search className="w-4 h-4" />
                <span>Search Listings</span>
              </button>
            </div>
          </div>

          {/* Quick Keyword / Tag Bar */}
          <div className="mt-4 pt-3 border-t border-[#00346E] flex flex-wrap items-center gap-2 text-xs">
            <span className="text-gray-400 font-medium flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-[#D4AF37]" />
              <span>Trending:</span>
            </span>
            {POPULAR_TAGS.map((tag, idx) => (
              <button
                key={idx}
                onClick={() => handleTagClick(tag.sector, tag.category)}
                className="px-2.5 py-1 rounded-sm bg-[#001B3D] hover:bg-[#D4AF37]/20 text-gray-300 hover:text-[#D4AF37] border border-gray-700 hover:border-[#D4AF37]/40 transition-colors cursor-pointer text-[11px]"
              >
                {tag.label}
              </button>
            ))}
          </div>
        </div>

        {/* Value Proposition Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 max-w-5xl mx-auto">
          <div className="bg-[#002855] border border-[#D4AF37]/20 rounded-lg p-3.5 sm:p-4 text-center shadow-md">
            <div className="text-[#D4AF37] font-bold text-lg sm:text-xl font-serif">{COMPANY_INFO.experienceYears}</div>
            <div className="text-gray-300 text-xs font-medium uppercase tracking-wider">Years in Real Estate</div>
          </div>

          <div className="bg-[#002855] border border-[#D4AF37]/20 rounded-lg p-3.5 sm:p-4 text-center shadow-md">
            <div className="text-[#D4AF37] font-bold text-lg sm:text-xl font-serif">100% NOC</div>
            <div className="text-gray-300 text-xs font-medium uppercase tracking-wider">Verified Clean Titles</div>
          </div>

          <div className="bg-[#002855] border border-[#D4AF37]/20 rounded-lg p-3.5 sm:p-4 text-center shadow-md">
            <div className="text-[#D4AF37] font-bold text-lg sm:text-xl font-serif">{COMPANY_INFO.transfersCompleted}</div>
            <div className="text-gray-300 text-xs font-medium uppercase tracking-wider">CDA & Society Transfers</div>
          </div>

          <div className="bg-[#002855] border border-[#D4AF37]/20 rounded-lg p-3.5 sm:p-4 text-center shadow-md">
            <div className="text-[#D4AF37] font-bold text-lg sm:text-xl font-serif">F-10 Markaz</div>
            <div className="text-gray-300 text-xs font-medium uppercase tracking-wider">Head Office Location</div>
          </div>
        </div>
      </div>
    </section>
  );
};
