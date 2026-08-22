import React, { useState } from 'react';
import { 
  Phone, 
  MessageCircle, 
  MapPin, 
  Mail, 
  Clock, 
  ShieldCheck, 
  ChevronRight, 
  Gem, 
  ArrowUp,
  Building2,
  CheckCircle2,
  Send
} from 'lucide-react';
import { COMPANY_INFO } from '../data/propertiesData';

interface InteractiveFooterProps {
  onSectorClick: (sectorName: string, category: string) => void;
}

export const InteractiveFooter: React.FC<InteractiveFooterProps> = ({ onSectorClick }) => {
  const [emailAlert, setEmailAlert] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (emailAlert) {
      setSubscribed(true);
      setTimeout(() => setSubscribed(false), 4000);
      setEmailAlert('');
    }
  };

  return (
    <footer className="bg-[#00142D] text-gray-300 border-t border-[#D4AF37]/30 relative overflow-hidden">
      {/* Top Gold Accent Strip */}
      <div className="h-1 w-full bg-[#D4AF37]"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand & Office Dossier (4 Cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-sm bg-[#D4AF37] flex items-center justify-center p-0.5 shadow-lg">
                <div className="w-full h-full bg-[#00142D] rounded-sm flex flex-col items-center justify-center">
                  <span className="text-[11px] font-black tracking-widest text-[#D4AF37] font-serif">A2Z</span>
                  <span className="text-[6px] font-bold text-gray-300">ISB</span>
                </div>
              </div>
              <span className="text-xl font-extrabold text-white font-serif tracking-tight uppercase">
                A2Z <span className="text-[#D4AF37]">MARKETING</span>
              </span>
            </div>

            <p className="text-xs sm:text-sm text-gray-300 font-light leading-relaxed">
              Islamabad’s most trusted real estate consultancy specializing in CDA Sectors (C-14, C-15, C-16, I-14, I-15, I-16, F-10, F-11, E-11), NOC confirmed master societies (B-17, F-17, Faisal Town, Faisal Hills), Faisal Jewel luxury suites, and complex family inheritance property settlement cases.
            </p>

            <div className="space-y-2.5 pt-2 text-xs text-gray-300">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                <span className="font-light">Office #12, 2nd Floor, Executive Plaza, F-10 Markaz Islamabad</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <a href={`tel:${COMPANY_INFO.phoneRaw}`} className="hover:text-[#D4AF37] font-semibold transition-colors">
                  {COMPANY_INFO.phone}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <a href={COMPANY_INFO.whatsappUrl} target="_blank" rel="noopener noreferrer" className="text-emerald-400 hover:underline font-semibold">
                  WhatsApp: +92 331 8555808
                </a>
              </div>
            </div>
          </div>

          {/* CDA Sectors Directory (3 Cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-sm font-bold text-white font-serif tracking-wider uppercase flex items-center gap-1.5">
              <Building2 className="w-4 h-4 text-[#D4AF37]" />
              <span>CDA Sectors (Islamabad)</span>
            </h4>

            <ul className="space-y-1.5 text-xs text-gray-300 font-light">
              {[
                { name: 'Sector C-14 & C-15', sec: 'C-15' },
                { name: 'Sector C-16 (Boulevard Plots)', sec: 'C-16' },
                { name: 'Sector I-14 (Riphah Corridor)', sec: 'I-14' },
                { name: 'Sector I-15 (Possession Ready)', sec: 'I-15' },
                { name: 'Sector I-16 (Affordable Living)', sec: 'I-16' },
                { name: 'Sector F-10 & F-11 (Luxury Villas)', sec: 'F-10' },
                { name: 'Sector E-11 (Margalla Vistas)', sec: 'E-11' },
                { name: 'All CDA Sectors Transfer Desk', sec: '' }
              ].map((item, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => onSectorClick(item.sec, 'cda_sectors')}
                    className="hover:text-[#D4AF37] transition-colors flex items-center gap-1.5 cursor-pointer text-left"
                  >
                    <ChevronRight className="w-3 h-3 text-[#D4AF37]/60" />
                    <span>{item.name}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* NOC Societies & Special Projects (2 Cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-sm font-bold text-white font-serif tracking-wider uppercase flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
              <span>NOC Societies</span>
            </h4>

            <ul className="space-y-1.5 text-xs text-gray-300 font-light">
              {[
                { name: 'B-17 Multi Gardens', sec: 'B-17 Multi Gardens' },
                { name: 'F-17 Tele Gardens', sec: 'F-17 Tele Gardens' },
                { name: 'Residencia Orchard', sec: 'Residencia Orchard MPCHS' },
                { name: 'Faisal Town Phase 1 & 2', sec: 'Faisal Town' },
                { name: 'Faisal Hills (Blocks A-Exec)', sec: 'Faisal Hills' },
                { name: 'Faisal Jewel High-Rise', sec: 'Faisal Jewel' }
              ].map((item, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => onSectorClick(item.sec, 'noc_societies')}
                    className="hover:text-[#D4AF37] transition-colors flex items-center gap-1.5 cursor-pointer text-left"
                  >
                    <ChevronRight className="w-3 h-3 text-[#D4AF37]/60" />
                    <span>{item.name}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter & Investor Direct Alert (3 Cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-sm font-bold text-white font-serif tracking-wider uppercase flex items-center gap-1.5">
              <Mail className="w-4 h-4 text-[#D4AF37]" />
              <span>Investor Rate Alerts</span>
            </h4>

            <p className="text-xs text-gray-300 font-light">
              Subscribe to receive verified off-market CDA plot deals, balloting updates, and transfer fee guidelines directly.
            </p>

            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="relative">
                <input
                  type="email"
                  required
                  placeholder="Enter your email address..."
                  value={emailAlert}
                  onChange={(e) => setEmailAlert(e.target.value)}
                  id="footer-input-newsletter"
                  className="w-full bg-[#001B3D] border border-[#00346E] rounded-sm px-3.5 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#D4AF37] transition-colors"
                />
              </div>

              <button
                type="submit"
                id="footer-btn-subscribe"
                className="w-full py-2.5 px-4 rounded-sm bg-[#D4AF37] hover:bg-[#F1C40F] text-[#001B3D] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-md"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Subscribe to Alerts</span>
              </button>

              {subscribed && (
                <div className="text-[11px] text-emerald-400 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Subscribed! You will receive daily Islamabad property insights.</span>
                </div>
              )}
            </form>

            <div className="pt-2">
              <a
                href={COMPANY_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-[#D4AF37] hover:underline font-medium uppercase tracking-wider"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Join A2Z WhatsApp Broadcast</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Copyright Bar */}
        <div className="mt-12 pt-8 border-t border-[#00346E] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400">
          <div className="text-center sm:text-left font-light">
            © {new Date().getFullYear()} <strong className="text-white font-serif">A2Z Marketing</strong>. All Rights Reserved. Office in F-10 Markaz Islamabad, Pakistan.
          </div>

          <div className="flex items-center gap-4">
            <span className="text-gray-300 font-light">Sale • Purchase • Transfer Work • Family Cases</span>
            <button
              onClick={scrollToTop}
              id="back-to-top-btn"
              className="p-2 rounded-sm bg-[#001B3D] hover:bg-[#002855] text-[#D4AF37] border border-[#D4AF37]/30 transition-colors cursor-pointer"
              aria-label="Back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
