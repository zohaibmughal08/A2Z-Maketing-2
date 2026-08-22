import React from 'react';
import { 
  MapPin, 
  Layers, 
  CheckCircle2, 
  MessageCircle, 
  Phone, 
  Eye, 
  ShieldCheck, 
  ArrowUpRight,
  Gem
} from 'lucide-react';
import { Property } from '../types';
import { COMPANY_INFO } from '../data/propertiesData';

interface PropertyCardProps {
  property: Property;
  onViewDetails: (property: Property) => void;
  onQuickInquire: (property: Property) => void;
}

export const PropertyCard: React.FC<PropertyCardProps> = ({
  property,
  onViewDetails,
  onQuickInquire
}) => {
  const whatsappPropertyUrl = `https://wa.me/${COMPANY_INFO.phoneRaw}?text=${encodeURIComponent(
    `Hello A2Z Marketing, I am interested in: ${property.title} (${property.sectorSociety}). Please share complete quotation and transfer details.`
  )}`;

  return (
    <div 
      id={`property-card-${property.id}`}
      className="group relative bg-[#002855] rounded-lg border border-[#D4AF37]/20 hover:border-[#D4AF37]/60 overflow-hidden transition-all duration-300 flex flex-col justify-between hover:shadow-xl hover:shadow-[#00142D] hover:-translate-y-1"
    >
      {/* Top Image & Badges Container */}
      <div className="relative h-60 overflow-hidden bg-[#001B3D]">
        <img 
          src={property.image} 
          alt={property.title}
          loading="lazy"
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#002855] via-transparent to-transparent"></div>

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
          <span className="px-3 py-1 rounded-sm text-xs font-bold uppercase tracking-wider bg-[#001B3D]/90 backdrop-blur-md text-[#D4AF37] border border-[#D4AF37]/40 flex items-center gap-1.5 shadow-md">
            {property.category === 'faisal_jewel' && <Gem className="w-3 h-3 text-[#D4AF37]" />}
            {property.statusBadge}
          </span>

          <span className="px-2.5 py-1 rounded-sm text-[11px] font-semibold uppercase tracking-wider bg-[#001B3D]/90 backdrop-blur-md text-emerald-400 border border-emerald-500/40 flex items-center gap-1 shadow-md">
            <ShieldCheck className="w-3 h-3 text-emerald-400" />
            {property.cdaStatus}
          </span>
        </div>

        {/* Bottom Image Overlay: Sector Location Pill */}
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-xs font-medium text-gray-200 bg-[#001B3D]/90 backdrop-blur-md px-2.5 py-1 rounded-sm border border-[#00346E]">
            <MapPin className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
            <span className="truncate max-w-[200px] uppercase text-[11px] tracking-wider">{property.sectorSociety}</span>
          </div>

          <div className="text-[10px] text-[#D4AF37] bg-[#001B3D]/90 backdrop-blur-md px-2 py-0.5 rounded-sm border border-[#D4AF37]/30 uppercase font-semibold">
            {property.type}
          </div>
        </div>
      </div>

      {/* Card Content Area */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Title */}
          <h3 className="text-base font-bold text-white group-hover:text-[#D4AF37] transition-colors font-serif leading-snug line-clamp-2 mb-2.5 uppercase tracking-wide">
            {property.title}
          </h3>

          {/* Dimensions / Sq.Ft. Spec Row */}
          <div className="flex items-center gap-4 py-2 px-3 rounded-sm bg-[#001B3D] border border-[#00346E] text-xs text-gray-300 mb-3.5">
            <div className="flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
              <span className="font-semibold text-white">{property.size}</span>
            </div>
            <span className="text-gray-600">|</span>
            <div className="truncate text-gray-300">
              <span className="text-gray-400 mr-1">Dim:</span>
              <strong className="text-[#D4AF37] font-medium">{property.dimensions}</strong>
            </div>
          </div>

          {/* Key Feature Bullets (3 highlights) */}
          <div className="space-y-1.5 mb-4">
            {property.features.slice(0, 3).map((feat, idx) => (
              <div key={idx} className="flex items-start gap-2 text-xs text-gray-300">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF37] shrink-0 mt-0.5" />
                <span className="line-clamp-1">{feat}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Pricing / Quotation & Action Buttons */}
        <div className="pt-3 border-t border-[#00346E] space-y-3">
          {/* Price Policy: Direct User to Contact */}
          <div className="flex items-center justify-between">
            <div className="text-[10px] uppercase tracking-wider text-gray-400 font-semibold">
              Official Valuation
            </div>
            <div className="text-xs font-bold text-[#D4AF37] flex items-center gap-1">
              <span>Price on Request</span>
              <span className="text-[10px] text-gray-400 font-normal">(Contact Us)</span>
            </div>
          </div>

          {/* Action Button Grid */}
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => onViewDetails(property)}
              id={`view-details-${property.id}`}
              className="w-full py-2 px-3 rounded-sm bg-[#001B3D] hover:bg-[#00346E] text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all border border-[#D4AF37]/40 hover:border-[#D4AF37] cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Details</span>
            </button>

            <a
              href={whatsappPropertyUrl}
              target="_blank"
              rel="noopener noreferrer"
              id={`inquire-whatsapp-${property.id}`}
              className="w-full py-2 px-3 rounded-sm bg-[#D4AF37] hover:bg-[#F1C40F] text-[#001B3D] text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all shadow-md cursor-pointer"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>Inquire</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
