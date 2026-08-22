import React, { useState } from 'react';
import { Phone, MessageCircle, X, ShieldCheck, MapPin } from 'lucide-react';
import { COMPANY_INFO } from '../data/propertiesData';

export const FloatingQuickContact: React.FC = () => {
  const [showTooltip, setShowTooltip] = useState(true);

  return (
    <aside aria-label="Quick contact" className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3">
      {/* Floating Info Tooltip */}
      {showTooltip && (
        <div className="bg-[#002855] border border-[#D4AF37]/50 text-white p-3 rounded-lg shadow-2xl backdrop-blur-md max-w-xs text-xs relative animate-bounce" style={{ animationDuration: '3s' }}>
          <button
            onClick={() => setShowTooltip(false)}
            className="absolute top-1.5 right-1.5 text-gray-400 hover:text-white p-1"
            aria-label="Dismiss message"
          >
            <X className="w-3.5 h-3.5" />
          </button>
          <div className="flex items-center gap-1.5 text-[#D4AF37] font-bold uppercase tracking-wider mb-1">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
            <span>A2Z Marketing F-10 Desk</span>
          </div>
          <p className="text-gray-300 text-[11px] font-light leading-tight">
            Need urgent CDA transfer assistance or plot rates in C-14, C-15, B-17, or Faisal Hills?
          </p>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex items-center gap-2.5">
        {/* Direct Call Button */}
        <a
          href={`tel:${COMPANY_INFO.phoneRaw}`}
          id="floating-call-btn"
          className="w-12 h-12 rounded-sm bg-[#001B3D] hover:bg-[#002855] text-[#D4AF37] border border-[#D4AF37] flex items-center justify-center shadow-2xl hover:scale-105 transition-all duration-300 group"
          title="Direct Call to Agent"
        >
          <Phone className="w-5 h-5 group-hover:rotate-12 transition-transform" />
        </a>

        {/* Direct WhatsApp Button */}
        <a
          href={COMPANY_INFO.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          id="floating-whatsapp-btn"
          className="h-12 px-4 rounded-sm bg-[#D4AF37] hover:bg-[#F1C40F] text-[#001B3D] font-bold text-xs uppercase tracking-wider flex items-center gap-2 shadow-2xl hover:scale-105 transition-all duration-300 group"
          title="Chat on WhatsApp"
        >
          <MessageCircle className="w-5 h-5 group-hover:rotate-12 transition-transform" />
          <span className="hidden sm:inline">WhatsApp A2Z</span>
        </a>
      </div>
    </aside>
  );
};
