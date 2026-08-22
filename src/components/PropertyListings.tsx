import React, { useState, useMemo } from 'react';
import { 
  Search, 
  Filter, 
  MapPin, 
  Building, 
  Layers, 
  RotateCcw, 
  ShieldCheck, 
  Sparkles,
  Gem,
  CheckCircle2
} from 'lucide-react';
import { Property, FilterState, Category } from '../types';
import { PropertyCard } from './PropertyCard';

interface PropertyListingsProps {
  properties: Property[];
  filterState: FilterState;
  setFilterState: React.Dispatch<React.SetStateAction<FilterState>>;
  onViewDetails: (property: Property) => void;
  onQuickInquire: (property: Property) => void;
}

export const PropertyListings: React.FC<PropertyListingsProps> = ({
  properties,
  filterState,
  setFilterState,
  onViewDetails,
  onQuickInquire
}) => {
  const [viewMode, setViewMode] = useState<'grid' | 'compact'>('grid');

  // Filter logic
  const filteredProperties = useMemo(() => {
    return properties.filter(item => {
      // Category filter
      if (filterState.category !== 'all' && item.category !== filterState.category) {
        return false;
      }

      // Sector/Society filter
      if (filterState.sectorSociety && !item.sectorSociety.toLowerCase().includes(filterState.sectorSociety.toLowerCase())) {
        return false;
      }

      // Property Type filter
      if (filterState.propertyType && item.type !== filterState.propertyType) {
        return false;
      }

      // Size filter
      if (filterState.size && !item.size.toLowerCase().includes(filterState.size.toLowerCase())) {
        return false;
      }

      // Search term
      if (filterState.searchTerm.trim()) {
        const query = filterState.searchTerm.toLowerCase();
        const matchTitle = item.title.toLowerCase().includes(query);
        const matchDesc = item.description.toLowerCase().includes(query);
        const matchSector = item.sectorSociety.toLowerCase().includes(query);
        const matchFeatures = item.features.some(f => f.toLowerCase().includes(query));
        if (!matchTitle && !matchDesc && !matchSector && !matchFeatures) {
          return false;
        }
      }

      return true;
    });
  }, [properties, filterState]);

  const handleResetFilters = () => {
    setFilterState({
      searchTerm: '',
      category: 'all',
      sectorSociety: '',
      propertyType: '',
      size: ''
    });
  };

  const hasActiveFilters = 
    filterState.searchTerm !== '' || 
    filterState.category !== 'all' || 
    filterState.sectorSociety !== '' || 
    filterState.propertyType !== '' || 
    filterState.size !== '';

  return (
    <section id="listings-section" className="py-20 bg-[#001B3D] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-sm bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-semibold uppercase tracking-wider mb-3">
            <Building className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Complete Islamabad Catalog</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-extrabold text-white font-serif tracking-tight uppercase">
            Explore Verified <span className="text-[#D4AF37]">Plots, Apartments & Villas</span>
          </h2>
          <p className="text-gray-300 text-sm sm:text-base mt-2 font-light">
            Filter by Islamabad CDA sectors (C-14 to F-11), approved societies (B-17, Faisal Hills/Town), Faisal Jewel suites & transfer cases.
          </p>
        </div>

        {/* Dynamic Filter Controls Bar */}
        <div className="bg-[#002855] border border-[#D4AF37]/20 rounded-lg p-5 sm:p-6 shadow-xl mb-8">
          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-4 border-b border-[#00346E] scrollbar-none text-xs font-bold">
            <button
              onClick={() => setFilterState(prev => ({ ...prev, category: 'all' }))}
              id="filter-tab-all"
              className={`px-4 py-2 rounded-sm uppercase tracking-wider whitespace-nowrap transition-all cursor-pointer ${
                filterState.category === 'all'
                  ? 'bg-[#D4AF37] text-[#001B3D] shadow-md shadow-[#D4AF37]/20'
                  : 'bg-[#001B3D] text-gray-300 hover:text-white border border-gray-700'
              }`}
            >
              All Listings ({properties.length})
            </button>

            <button
              onClick={() => setFilterState(prev => ({ ...prev, category: 'cda_sectors' }))}
              id="filter-tab-cda"
              className={`px-4 py-2 rounded-sm uppercase tracking-wider whitespace-nowrap transition-all cursor-pointer ${
                filterState.category === 'cda_sectors'
                  ? 'bg-[#D4AF37] text-[#001B3D] shadow-md shadow-[#D4AF37]/20'
                  : 'bg-[#001B3D] text-gray-300 hover:text-white border border-gray-700'
              }`}
            >
              CDA Sectors (C-14, C-15, I-15, F-10, F-11, E-11)
            </button>

            <button
              onClick={() => setFilterState(prev => ({ ...prev, category: 'noc_societies' }))}
              id="filter-tab-noc"
              className={`px-4 py-2 rounded-sm uppercase tracking-wider whitespace-nowrap transition-all cursor-pointer ${
                filterState.category === 'noc_societies'
                  ? 'bg-[#D4AF37] text-[#001B3D] shadow-md shadow-[#D4AF37]/20'
                  : 'bg-[#001B3D] text-gray-300 hover:text-white border border-gray-700'
              }`}
            >
              NOC Societies (B-17, Faisal Hills & Town, F-17)
            </button>

            <button
              onClick={() => setFilterState(prev => ({ ...prev, category: 'faisal_jewel' }))}
              id="filter-tab-faisal-jewel"
              className={`px-4 py-2 rounded-sm uppercase tracking-wider whitespace-nowrap transition-all flex items-center gap-1.5 cursor-pointer ${
                filterState.category === 'faisal_jewel'
                  ? 'bg-[#D4AF37] text-[#001B3D] shadow-md shadow-[#D4AF37]/20'
                  : 'bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/30'
              }`}
            >
              <Gem className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Faisal Jewel Luxury Suites</span>
            </button>

            <button
              onClick={() => setFilterState(prev => ({ ...prev, category: 'transfer_cases' }))}
              id="filter-tab-transfer"
              className={`px-4 py-2 rounded-sm uppercase tracking-wider whitespace-nowrap transition-all cursor-pointer ${
                filterState.category === 'transfer_cases'
                  ? 'bg-[#D4AF37] text-[#001B3D] shadow-md shadow-[#D4AF37]/20'
                  : 'bg-[#001B3D] text-gray-300 hover:text-white border border-gray-700'
              }`}
            >
              Transfer & Family Cases
            </button>
          </div>

          {/* Detailed Inputs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {/* Search Input */}
            <div className="relative">
              <label className="block text-[10px] uppercase font-bold text-gray-300 mb-1">
                Search Keyword
              </label>
              <div className="relative">
                <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5 pointer-events-none" />
                <input
                  type="text"
                  placeholder="Plot number, Margalla View, 1 Kanal..."
                  value={filterState.searchTerm}
                  onChange={(e) => setFilterState(prev => ({ ...prev, searchTerm: e.target.value }))}
                  id="filter-input-search"
                  className="w-full bg-[#001B3D] border border-gray-700 rounded-sm pl-9 pr-3.5 py-2.5 text-xs text-[#FDFDFD] placeholder-gray-500 focus:outline-none focus:border-[#D4AF37] transition-colors"
                />
              </div>
            </div>

            {/* Sector / Location Select */}
            <div>
              <label className="block text-[10px] uppercase font-bold text-gray-300 mb-1">
                Sector / Society
              </label>
              <select
                value={filterState.sectorSociety}
                onChange={(e) => setFilterState(prev => ({ ...prev, sectorSociety: e.target.value }))}
                id="filter-select-sector"
                className="w-full bg-[#001B3D] border border-gray-700 rounded-sm px-3 py-2.5 text-xs text-[#FDFDFD] focus:outline-none focus:border-[#D4AF37] transition-colors"
              >
                <option value="">All Sectors & Societies</option>
                <option value="C-14">Sector C-14 Islamabad</option>
                <option value="C-15">Sector C-15 Islamabad</option>
                <option value="C-16">Sector C-16 Islamabad</option>
                <option value="I-14">Sector I-14 Islamabad</option>
                <option value="I-15">Sector I-15 Islamabad</option>
                <option value="I-16">Sector I-16 Islamabad</option>
                <option value="F-10">Sector F-10 Islamabad</option>
                <option value="F-11">Sector F-11 Islamabad</option>
                <option value="E-11">Sector E-11 Islamabad</option>
                <option value="B-17 Multi Gardens">B-17 Multi Gardens (MPCHS)</option>
                <option value="F-17 Tele Gardens">F-17 Tele Gardens</option>
                <option value="Residencia Orchard MPCHS">Residencia Orchard MPCHS</option>
                <option value="Faisal Town">Faisal Town (Zedem)</option>
                <option value="Faisal Hills">Faisal Hills (Taxila / Margalla)</option>
                <option value="Faisal Jewel">Faisal Jewel (Tower)</option>
              </select>
            </div>

            {/* Property Type Select */}
            <div>
              <label className="block text-[10px] uppercase font-bold text-gray-300 mb-1">
                Property Type
              </label>
              <select
                value={filterState.propertyType}
                onChange={(e) => setFilterState(prev => ({ ...prev, propertyType: e.target.value }))}
                id="filter-select-type"
                className="w-full bg-[#001B3D] border border-gray-700 rounded-sm px-3 py-2.5 text-xs text-[#FDFDFD] focus:outline-none focus:border-[#D4AF37] transition-colors"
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

            {/* Size Select */}
            <div>
              <label className="block text-[10px] uppercase font-bold text-gray-300 mb-1">
                Plot / Unit Size
              </label>
              <select
                value={filterState.size}
                onChange={(e) => setFilterState(prev => ({ ...prev, size: e.target.value }))}
                id="filter-select-size"
                className="w-full bg-[#001B3D] border border-gray-700 rounded-sm px-3 py-2.5 text-xs text-[#FDFDFD] focus:outline-none focus:border-[#D4AF37] transition-colors"
              >
                <option value="">All Sizes</option>
                <option value="5 Marla">5 Marla</option>
                <option value="7 Marla">7 Marla</option>
                <option value="8 Marla">8 Marla</option>
                <option value="10 Marla">10 Marla</option>
                <option value="1 Kanal">1 Kanal</option>
                <option value="2 Bed">2 Bed Apartment</option>
                <option value="3 Bed">3 Bed Apartment</option>
                <option value="4 Bed">4 Bed Penthouse</option>
              </select>
            </div>
          </div>

          {/* Active Filter Chips & Reset */}
          {hasActiveFilters && (
            <div className="mt-4 pt-3 border-t border-[#00346E] flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-gray-400 font-medium">Applied Filters:</span>
                {filterState.category !== 'all' && (
                  <span className="px-2.5 py-0.5 rounded-sm bg-[#D4AF37]/20 text-[#D4AF37] border border-[#D4AF37]/40 uppercase text-[11px] font-semibold">
                    Category: {filterState.category}
                  </span>
                )}
                {filterState.sectorSociety && (
                  <span className="px-2.5 py-0.5 rounded-sm bg-[#001B3D] text-gray-200 border border-gray-700 uppercase text-[11px]">
                    Sector: {filterState.sectorSociety}
                  </span>
                )}
                {filterState.propertyType && (
                  <span className="px-2.5 py-0.5 rounded-sm bg-[#001B3D] text-gray-200 border border-gray-700 uppercase text-[11px]">
                    Type: {filterState.propertyType}
                  </span>
                )}
                {filterState.size && (
                  <span className="px-2.5 py-0.5 rounded-sm bg-[#001B3D] text-gray-200 border border-gray-700 uppercase text-[11px]">
                    Size: {filterState.size}
                  </span>
                )}
                {filterState.searchTerm && (
                  <span className="px-2.5 py-0.5 rounded-sm bg-[#001B3D] text-gray-200 border border-gray-700 uppercase text-[11px]">
                    "{filterState.searchTerm}"
                  </span>
                )}
              </div>

              <button
                onClick={handleResetFilters}
                id="filter-reset-btn"
                className="text-[#D4AF37] hover:text-[#F1C40F] font-semibold uppercase tracking-wider flex items-center gap-1 cursor-pointer text-xs"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Filters</span>
              </button>
            </div>
          )}
        </div>

        {/* Results Counter */}
        <div className="flex items-center justify-between mb-6 text-xs text-gray-400">
          <div>
            Showing <strong className="text-[#D4AF37]">{filteredProperties.length}</strong> of {properties.length} verified listings in Islamabad
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
            <span className="text-emerald-400 font-semibold uppercase tracking-wider text-[11px]">Live CDA / NOC Status Active</span>
          </div>
        </div>

        {/* Properties Grid */}
        {filteredProperties.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredProperties.map(property => (
              <PropertyCard
                key={property.id}
                property={property}
                onViewDetails={onViewDetails}
                onQuickInquire={onQuickInquire}
              />
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="bg-[#002855] border border-[#D4AF37]/20 rounded-lg p-12 text-center max-w-xl mx-auto my-8">
            <div className="w-14 h-14 rounded-full bg-[#001B3D] border border-[#D4AF37]/30 flex items-center justify-center mx-auto mb-4 text-[#D4AF37]">
              <Search className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white font-serif uppercase tracking-wide mb-2">No Matching Properties Found</h3>
            <p className="text-xs text-gray-300 mb-6">
              We have direct offline inventory in all CDA sectors (C-14, C-15, I-15, F-10, B-17, Faisal Hills) that may not be listed online yet. Contact our F-10 Markaz desk directly!
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                onClick={handleResetFilters}
                className="w-full sm:w-auto px-5 py-2.5 rounded-sm bg-[#001B3D] hover:bg-[#00346E] text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer border border-gray-700"
              >
                Clear All Filters
              </button>
              <a
                href="https://wa.me/923318555808?text=Hello%20A2Z%20Marketing,%20I%20am%20looking%20for%20a%20specific%20plot%20in%20Islamabad."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-5 py-2.5 rounded-sm bg-[#D4AF37] hover:bg-[#F1C40F] text-[#001B3D] text-xs font-bold uppercase tracking-wider transition-all shadow-md"
              >
                Ask Agent on WhatsApp
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
