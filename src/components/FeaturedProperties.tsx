import React from 'react';
import { 
  Sparkles, 
  ArrowRight, 
  ShieldCheck, 
  Gem, 
  MapPin,
  ChevronRight
} from 'lucide-react';
import { Property } from '../types';
import { PropertyCard } from './PropertyCard';
import { COMPANY_INFO } from '../data/propertiesData';

interface FeaturedPropertiesProps {
  properties: Property[];
  onViewDetails: (property: Property) => void;
  onQuickInquire: (property: Property) => void;
  onExploreAll: () => void;
}

export const FeaturedProperties: React.FC<FeaturedPropertiesProps> = ({
  properties,
  onViewDetails,
  onQuickInquire,
  onExploreAll
}) => {
  const featuredList = properties.filter(p => p.isFeatured);

  return (
    <section id="featured-section" className="py-20 bg-[#00142D] relative overflow-hidden border-b border-[#00346E]">
      {/* Subtle Background Glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-semibold uppercase tracking-wider mb-3">
              <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Handpicked Capital Portfolio</span>
            </div>
            
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white font-serif tracking-tight uppercase">
              Featured <span className="text-[#D4AF37]">Exclusive Opportunities</span>
            </h2>
            <p className="text-gray-300 text-sm sm:text-base mt-2 max-w-2xl font-light">
              Prime residential and commercial opportunities across Islamabad CDA sectors, Faisal Jewel luxury suites, and NOC cleared societies ready for immediate transfer.
            </p>
          </div>

          <button
            onClick={onExploreAll}
            id="featured-explore-all-btn"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#D4AF37] hover:text-[#F1C40F] transition-colors group cursor-pointer"
          >
            <span>View All Listings ({properties.length})</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Featured Properties Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {featuredList.map(property => (
            <PropertyCard
              key={property.id}
              property={property}
              onViewDetails={onViewDetails}
              onQuickInquire={onQuickInquire}
            />
          ))}
        </div>

        {/* Banner CTA */}
        <div className="mt-14 rounded-lg bg-[#002855] border border-[#D4AF37]/30 p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-sm bg-[#001B3D] border border-[#D4AF37]/40 flex items-center justify-center shrink-0">
              <Gem className="w-6 h-6 text-[#D4AF37]" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white font-serif uppercase tracking-wide">Looking for a Specific Plot or Sector File?</h3>
              <p className="text-xs sm:text-sm text-gray-300">
                Our direct CDA desk in F-10 Markaz assists with custom sector plot searches, family transfer clearing, and verified NOC files.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0 w-full md:w-auto">
            <a
              href={`tel:${COMPANY_INFO.phoneRaw}`}
              className="flex-1 md:flex-none text-center px-4 py-2.5 rounded-sm bg-[#001B3D] hover:bg-[#00346E] text-[#D4AF37] text-xs font-bold uppercase tracking-wider border border-[#D4AF37]/40 transition-colors"
            >
              Direct Call
            </a>
            <a
              href={COMPANY_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 md:flex-none text-center px-5 py-2.5 rounded-sm bg-[#D4AF37] hover:bg-[#F1C40F] text-[#001B3D] text-xs font-bold uppercase tracking-wider shadow-lg transition-all flex items-center justify-center gap-2"
            >
              <span>Instant WhatsApp Request</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
