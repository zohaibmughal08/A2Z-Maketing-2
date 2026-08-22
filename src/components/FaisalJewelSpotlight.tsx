import React from 'react';
import { 
  Gem, 
  CheckCircle2, 
  Phone, 
  MessageCircle, 
  Sparkles, 
  ShieldCheck, 
  Building2, 
  ArrowUpRight,
  Eye,
  Award
} from 'lucide-react';
import { COMPANY_INFO } from '../data/propertiesData';
import { Property } from '../types';

interface FaisalJewelSpotlightProps {
  onSelectProperty: (propertyId: string) => void;
}

const FAISAL_JEWEL_UNITS = [
  {
    type: '2-Bed Luxury Sky Suite',
    area: '1,450 Sq.Ft.',
    view: 'Margalla Panoramic Front View',
    features: ['Double Balcony', 'Imported Kitchen', 'Dedicated Parking'],
    propertyId: 'fj-01'
  },
  {
    type: 'Royal Penthouse Duplex',
    area: '3,200 Sq.Ft.',
    view: '360° Mountain & Boulevard Vista',
    features: ['Private Sky Terrace', 'Double Height Living', 'VIP Lift Access'],
    propertyId: 'fj-02'
  },
  {
    type: '1-Bed Executive Studio',
    area: '750 Sq.Ft.',
    view: 'Faisal Hills Boulevard View',
    features: ['Fully Smart Enabled', 'High Rental Yield', 'Furnished Option'],
    propertyId: 'fj-01'
  },
  {
    type: '3-Bed Presidential Suite',
    area: '2,100 Sq.Ft.',
    view: 'Corner Margalla Hills View',
    features: ['Maid Room Attached', 'Walk-in Closets', 'Dual Car Parking'],
    propertyId: 'fj-02'
  }
];

export const FaisalJewelSpotlight: React.FC<FaisalJewelSpotlightProps> = ({ onSelectProperty }) => {
  return (
    <section id="faisal-jewel-section" className="py-20 bg-[#00142D] relative overflow-hidden border-t border-b border-[#D4AF37]/20">
      {/* Background Radiance */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Spotlight Top Badge */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-sm bg-[#D4AF37]/10 border border-[#D4AF37]/40 text-[#D4AF37] text-xs font-bold uppercase tracking-wider mb-3 shadow-lg">
            <Gem className="w-4 h-4 text-[#D4AF37]" />
            <span>Signature High-Rise Milestone</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-serif tracking-tight uppercase">
            Faisal Jewel <span className="text-[#D4AF37]">Luxury Apartments</span>
          </h2>
          <p className="text-gray-300 text-sm sm:text-base mt-3 leading-relaxed font-light">
            The landmark residential & commercial tower in <strong className="text-[#D4AF37]">Faisal Hills (Block A Gateway)</strong>. Experience international standard skyscraper living facing the Margalla Hills.
          </p>
        </div>

        {/* Feature Hero Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-12">
          {/* Main Visual Imagery (7 cols) */}
          <div className="lg:col-span-7 relative group rounded-lg overflow-hidden border border-[#D4AF37]/30 shadow-2xl">
            <div className="relative h-80 sm:h-[420px] overflow-hidden bg-[#001B3D]">
              <img 
                src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=85" 
                alt="Faisal Jewel High Rise Apartments Faisal Hills" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#00142D] via-transparent to-transparent"></div>
              
              <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                <span className="px-3 py-1 rounded-sm bg-[#D4AF37] text-[#001B3D] text-xs font-black uppercase tracking-wider shadow-lg">
                  Zedem International
                </span>
                <span className="px-3 py-1 rounded-sm bg-[#001B3D]/90 backdrop-blur-md text-gray-200 text-xs font-semibold border border-gray-700 uppercase tracking-wider">
                  Faisal Hills Block A
                </span>
              </div>

              <div className="absolute bottom-6 left-6 right-6">
                <div className="flex items-center gap-2 text-xs font-bold text-[#D4AF37] mb-1 uppercase tracking-wider">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>NOC Confirmed • CDA / RDA Approved Highway Corridor</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white font-serif uppercase tracking-wide">
                  Unmatched Skyscraper Architecture with Margalla Views
                </h3>
              </div>
            </div>
          </div>

          {/* Key Advantages Column (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-[#002855] border border-[#D4AF37]/20 rounded-lg p-6 space-y-4 shadow-xl">
              <h3 className="text-lg font-bold text-white font-serif flex items-center gap-2 uppercase tracking-wide">
                <Award className="w-5 h-5 text-[#D4AF37]" />
                <span>Why Invest in Faisal Jewel?</span>
              </h3>

              <ul className="space-y-3 text-xs sm:text-sm text-gray-300">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                  <span><strong>Prime Entrance Location:</strong> Located at the grand entrance of Faisal Hills on GT Road / Margalla Avenue.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                  <span><strong>Developer Credibility:</strong> Developed by Zedem International (Chaudhry Abdul Majeed).</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                  <span><strong>World-Class Amenities:</strong> Infinity swimming pool, rooftop helipad, central air conditioning, high-speed lifts.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                  <span><strong>High Rental Yield:</strong> Huge demand for executive residential suites and luxury corporate offices.</span>
                </li>
              </ul>

              <div className="pt-3 border-t border-[#00346E] flex flex-col sm:flex-row gap-2">
                <a
                  href={`https://wa.me/${COMPANY_INFO.phoneRaw}?text=Hello%20A2Z%20Marketing,%20I%20want%20to%20inquire%20about%20Faisal%20Jewel%20Apartments%20in%20Faisal%20Hills.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-2.5 px-4 rounded-sm bg-[#D4AF37] hover:bg-[#F1C40F] text-[#001B3D] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Inquiry</span>
                </a>

                <a
                  href={`tel:${COMPANY_INFO.phoneRaw}`}
                  className="flex-1 py-2.5 px-4 rounded-sm bg-[#001B3D] hover:bg-[#00346E] text-[#D4AF37] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 border border-[#D4AF37]/40"
                >
                  <Phone className="w-4 h-4 text-[#D4AF37]" />
                  <span>Call Consultant</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Available Unit Configurations */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-white font-serif uppercase tracking-wide">Available Suite Configurations</h3>
            <span className="text-xs text-[#D4AF37] font-medium uppercase tracking-wider">Rates on Request • Official Transfer</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {FAISAL_JEWEL_UNITS.map((unit, idx) => (
              <div 
                key={idx}
                className="bg-[#002855] border border-[#D4AF37]/20 hover:border-[#D4AF37]/60 rounded-lg p-4 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="text-xs font-bold text-[#D4AF37] uppercase tracking-wider mb-1">{unit.type}</div>
                  <div className="text-base font-extrabold text-white">{unit.area}</div>
                  <div className="text-[11px] text-gray-400 mt-1 mb-3">{unit.view}</div>

                  <div className="space-y-1 text-[11px] text-gray-300 border-t border-[#00346E] pt-2 mb-4">
                    {unit.features.map((f, fIdx) => (
                      <div key={fIdx} className="flex items-center gap-1.5">
                        <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                        <span>{f}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => onSelectProperty(unit.propertyId)}
                  className="w-full py-2 rounded-sm bg-[#001B3D] hover:bg-[#D4AF37] hover:text-[#001B3D] text-gray-200 text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-1 cursor-pointer border border-[#D4AF37]/30"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>View Suite Details</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
