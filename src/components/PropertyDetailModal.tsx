import React, { useState } from 'react';
import { 
  X, 
  MapPin, 
  Layers, 
  CheckCircle2, 
  Phone, 
  MessageCircle, 
  ShieldCheck, 
  FileText, 
  Building, 
  Calendar,
  Share2,
  Gem,
  Award,
  Clock
} from 'lucide-react';
import { Property } from '../types';
import { COMPANY_INFO } from '../data/propertiesData';

interface PropertyDetailModalProps {
  property: Property | null;
  onClose: () => void;
}

export const PropertyDetailModal: React.FC<PropertyDetailModalProps> = ({
  property,
  onClose
}) => {
  if (!property) return null;

  const [activeImage, setActiveImage] = useState(property.image);
  const [copied, setCopied] = useState(false);

  const whatsappInquiryUrl = `https://wa.me/${COMPANY_INFO.phoneRaw}?text=${encodeURIComponent(
    `Assalam-o-Alaikum A2Z Marketing, I would like to inquire about: "${property.title}" in ${property.sectorSociety}. Please share the current price quotation, ground status, and transfer procedure.`
  )}`;

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `${property.title} - A2Z Marketing Islamabad`,
        text: `Check out ${property.title} in ${property.sectorSociety} through A2Z Marketing F-10 Markaz Islamabad.`,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-fadeIn">
      {/* Modal Container */}
      <div 
        id="property-detail-modal"
        className="relative bg-[#001B3D] border border-[#D4AF37]/30 rounded-lg w-full max-w-4xl max-h-[92vh] overflow-y-auto shadow-2xl text-white"
      >
        {/* Modal Sticky Header Bar */}
        <div className="sticky top-0 z-20 bg-[#00142D] border-b border-[#00346E] px-6 py-4 flex items-center justify-between backdrop-blur-md">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-sm text-xs font-bold uppercase tracking-wider bg-[#D4AF37]/20 text-[#D4AF37] border border-[#D4AF37]/40 flex items-center gap-1">
              {property.category === 'faisal_jewel' && <Gem className="w-3.5 h-3.5" />}
              {property.statusBadge}
            </span>
            <span className="text-xs text-gray-400 font-medium">| {property.cdaStatus}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleShare}
              className="p-2 rounded-sm bg-[#002855] hover:bg-[#00346E] text-gray-300 hover:text-[#D4AF37] border border-[#D4AF37]/20 transition-colors text-xs flex items-center gap-1 cursor-pointer"
              title="Share Listing"
            >
              <Share2 className="w-4 h-4" />
              <span className="hidden sm:inline">{copied ? 'Link Copied' : 'Share'}</span>
            </button>

            <button
              onClick={onClose}
              id="close-property-modal-btn"
              className="p-2 rounded-sm bg-[#002855] hover:bg-[#00346E] text-gray-300 hover:text-white border border-[#D4AF37]/20 transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-8">
          {/* Image Showcase Gallery */}
          <div className="space-y-3">
            <div className="relative h-72 sm:h-96 rounded-lg overflow-hidden bg-[#00142D] border border-[#00346E]">
              <img 
                src={activeImage} 
                alt={property.title} 
                className="w-full h-full object-cover object-center transition-all duration-300"
              />
              <div className="absolute top-4 left-4">
                <span className="px-3 py-1.5 rounded-sm bg-[#00142D]/90 backdrop-blur-md text-[#D4AF37] text-xs font-bold uppercase tracking-wider border border-[#D4AF37]/30 flex items-center gap-1.5 shadow-lg">
                  <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
                  {property.sectorSociety}
                </span>
              </div>
            </div>

            {/* Thumbnail Row */}
            {property.galleryImages && property.galleryImages.length > 1 && (
              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                {property.galleryImages.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImage(img)}
                    className={`relative w-20 h-16 rounded-sm overflow-hidden shrink-0 border-2 transition-all cursor-pointer ${
                      activeImage === img ? 'border-[#D4AF37] shadow-md shadow-[#D4AF37]/30 scale-105' : 'border-[#00346E] opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt={`Thumb ${idx}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Title & Core Location */}
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2 text-xs text-[#D4AF37] font-semibold uppercase tracking-wider">
              <span>{property.type}</span>
              <span>•</span>
              <span>{property.sectorSociety}</span>
              <span>•</span>
              <span className="text-emerald-400">{property.possessionStatus}</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-serif uppercase tracking-wide leading-snug">
              {property.title}
            </h2>

            <p className="text-xs sm:text-sm text-gray-300 font-light flex items-center gap-1.5 mt-2">
              <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0" />
              <span>{property.locationDetails}</span>
            </p>
          </div>

          {/* Quick Specifications Matrix */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-[#00142D] border border-[#00346E] p-4 rounded-sm text-center">
            <div className="p-2 border-r border-[#00346E]">
              <div className="text-[11px] text-gray-400 uppercase font-medium">Area / Size</div>
              <div className="text-sm sm:text-base font-bold text-[#D4AF37] mt-0.5">{property.size}</div>
            </div>

            <div className="p-2 border-r border-[#00346E]">
              <div className="text-[11px] text-gray-400 uppercase font-medium">Dimensions</div>
              <div className="text-sm sm:text-base font-bold text-white mt-0.5">{property.dimensions}</div>
            </div>

            <div className="p-2 border-r border-[#00346E]">
              <div className="text-[11px] text-gray-400 uppercase font-medium">Approval Status</div>
              <div className="text-xs sm:text-sm font-bold text-emerald-400 mt-0.5">{property.cdaStatus}</div>
            </div>

            <div className="p-2">
              <div className="text-[11px] text-gray-400 uppercase font-medium">Transfer Method</div>
              <div className="text-xs sm:text-sm font-bold text-[#D4AF37] mt-0.5">{property.transferWorkType}</div>
            </div>
          </div>

          {/* Description */}
          <div>
            <h4 className="text-base font-bold text-white font-serif uppercase tracking-wide mb-2 flex items-center gap-2">
              <FileText className="w-4 h-4 text-[#D4AF37]" />
              <span>Property Overview & Details</span>
            </h4>
            <p className="text-gray-300 font-light text-sm leading-relaxed whitespace-pre-line bg-[#002855] p-4 rounded-sm border border-[#00346E]">
              {property.description}
            </p>
          </div>

          {/* Key Features & Amenities Grid */}
          <div>
            <h4 className="text-base font-bold text-white font-serif uppercase tracking-wide mb-3 flex items-center gap-2">
              <Award className="w-4 h-4 text-[#D4AF37]" />
              <span>Key Features & Specifications</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {property.features.map((feature, idx) => (
                <div key={idx} className="flex items-start gap-2.5 bg-[#002855] p-3 rounded-sm border border-[#00346E] text-xs text-gray-200 font-light">
                  <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Transfer & Legal Verification Guarantee */}
          <div className="bg-[#00142D] border border-[#D4AF37]/30 rounded-sm p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <ShieldCheck className="w-6 h-6 text-[#D4AF37] shrink-0 mt-1" />
              <div>
                <h5 className="text-sm font-bold text-white uppercase tracking-wide">Guaranteed CDA / Society Record Verification</h5>
                <p className="text-xs text-gray-300 font-light mt-0.5">
                  A2Z Marketing verifies all documents directly from CDA Estate Management Directorate or Society Head Offices before transaction.
                </p>
              </div>
            </div>
            <div className="text-xs text-[#D4AF37] bg-[#D4AF37]/10 px-3 py-1.5 rounded-sm border border-[#D4AF37]/30 shrink-0 font-bold uppercase tracking-wider">
              Zero Litigation Policy
            </div>
          </div>

          {/* Pricing Policy Box & Direct Contact Action */}
          <div className="bg-[#002855] border-2 border-[#D4AF37]/40 rounded-lg p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <span className="text-xs uppercase font-bold text-[#D4AF37] tracking-wider">Pricing & Valuation</span>
                <h4 className="text-xl font-extrabold text-white font-serif uppercase tracking-wide">Price Quotation On Request</h4>
              </div>
              <div className="text-xs text-gray-300 font-light">
                Direct owner deals & verified rates. Contact our F-10 Markaz desk for immediate quotation.
              </div>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <a
                href={whatsappInquiryUrl}
                target="_blank"
                rel="noopener noreferrer"
                id="modal-whatsapp-inquire-btn"
                className="py-3 px-4 rounded-sm bg-[#D4AF37] hover:bg-[#F1C40F] text-[#001B3D] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg transition-all cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Inquire on WhatsApp</span>
              </a>

              <a
                href={`tel:${COMPANY_INFO.phoneRaw}`}
                id="modal-call-agent-btn"
                className="py-3 px-4 rounded-sm bg-[#00142D] hover:bg-[#001B3D] text-[#D4AF37] font-bold text-xs uppercase tracking-wider border border-[#D4AF37]/40 flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <Phone className="w-4 h-4 text-[#D4AF37]" />
                <span>Call Agent: {COMPANY_INFO.phone}</span>
              </a>
            </div>

            <div className="text-center text-[11px] text-gray-400 font-light">
              Visit our office in F-10 Markaz Islamabad for complete layout maps and biometric transfer assistance.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
