import React from 'react';
import { 
  Building2, 
  FileCheck2, 
  Scale, 
  Gem, 
  ShieldCheck, 
  Globe2, 
  CheckCircle2, 
  Phone, 
  MessageCircle,
  ArrowRight
} from 'lucide-react';
import { SERVICES, COMPANY_INFO } from '../data/propertiesData';

interface ServicesSectionProps {
  onSelectServiceInquiry?: (serviceTitle: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectServiceInquiry }) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Building2': return <Building2 className="w-6 h-6 text-[#D4AF37]" />;
      case 'FileCheck2': return <FileCheck2 className="w-6 h-6 text-[#D4AF37]" />;
      case 'Scale': return <Scale className="w-6 h-6 text-[#D4AF37]" />;
      case 'Gem': return <Gem className="w-6 h-6 text-[#D4AF37]" />;
      case 'ShieldCheck': return <ShieldCheck className="w-6 h-6 text-[#D4AF37]" />;
      case 'Globe2': return <Globe2 className="w-6 h-6 text-[#D4AF37]" />;
      default: return <Building2 className="w-6 h-6 text-[#D4AF37]" />;
    }
  };

  return (
    <section id="services-section" className="py-20 bg-[#00142D] relative overflow-hidden border-b border-[#00346E]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-sm bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-semibold uppercase tracking-wider mb-3">
            <FileCheck2 className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Comprehensive Capital Real Estate Solutions</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-extrabold text-white font-serif tracking-tight uppercase">
            Our Core Services: <span className="text-[#D4AF37]">Sale, Transfer & Legal Cases</span>
          </h2>
          <p className="text-gray-300 text-sm sm:text-base mt-2 font-light">
            From seamless plot transactions and CDA one-window transfers to sensitive family inheritance case settlements, A2Z Marketing provides unmatched legal and market proficiency.
          </p>
        </div>

        {/* Services Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {SERVICES.map((service) => (
            <div
              key={service.id}
              className="bg-[#002855] border border-[#D4AF37]/20 hover:border-[#D4AF37]/60 rounded-lg p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 hover:shadow-xl hover:-translate-y-1 group"
            >
              <div>
                <div className="w-12 h-12 rounded-sm bg-[#001B3D] border border-[#D4AF37]/30 flex items-center justify-center mb-5 group-hover:border-[#D4AF37] transition-all">
                  {getIcon(service.iconName)}
                </div>

                <h3 className="text-lg sm:text-xl font-bold text-white font-serif uppercase tracking-wide group-hover:text-[#D4AF37] transition-colors mb-2.5">
                  {service.title}
                </h3>

                <p className="text-xs sm:text-sm text-gray-300 font-light leading-relaxed mb-4">
                  {service.shortDesc}
                </p>

                <div className="space-y-2 pt-3 border-t border-[#00346E] mb-6">
                  {service.highlights.map((hl, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-gray-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                      <span>{hl}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-2">
                <a
                  href={`https://wa.me/${COMPANY_INFO.phoneRaw}?text=Hello%20A2Z%20Marketing,%20I%20am%20interested%20in%20your%20service:%20${encodeURIComponent(service.title)}.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-4 rounded-sm bg-[#001B3D] hover:bg-[#D4AF37] hover:text-[#001B3D] text-[#D4AF37] border border-[#D4AF37]/40 hover:border-[#D4AF37] text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2 group-hover:border-[#D4AF37]"
                >
                  <span>Inquire for {service.title}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Special Notice for Family Succession Cases & Overseas Documentation */}
        <div className="mt-12 bg-[#002855] border border-[#D4AF37]/30 rounded-lg p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-sm bg-[#001B3D] border border-[#D4AF37]/40 flex items-center justify-center shrink-0 mt-1">
              <Scale className="w-6 h-6 text-[#D4AF37]" />
            </div>
            <div>
              <h4 className="text-base sm:text-lg font-bold text-white font-serif uppercase tracking-wide">
                Confidential Family Property & Inheritance Settlement Desk
              </h4>
              <p className="text-xs sm:text-sm text-gray-300 font-light mt-1">
                Facing complex inheritance succession, missing file papers, or disputes in CDA Estate Management? Our legal team resolves cases with lawful compliance at our F-10 Markaz office.
              </p>
            </div>
          </div>

          <div className="shrink-0 w-full md:w-auto">
            <a
              href={`https://wa.me/${COMPANY_INFO.phoneRaw}?text=Hello%20A2Z%20Marketing,%20I%20need%20assistance%20with%20a%20family%20property%20or%20CDA%20transfer%20case.`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full md:w-auto px-5 py-3 rounded-sm bg-[#D4AF37] hover:bg-[#F1C40F] text-[#001B3D] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-[#00142D]"
            >
              <MessageCircle className="w-4 h-4 text-[#001B3D]" />
              <span>Book Confidential Case Review</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
