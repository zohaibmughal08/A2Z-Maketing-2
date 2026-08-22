import React, { useState } from 'react';
import { 
  Phone, 
  MessageCircle, 
  MapPin, 
  Mail, 
  Clock, 
  Send, 
  ShieldCheck, 
  Building2, 
  CheckCircle2,
  Calendar,
  Sparkles
} from 'lucide-react';
import { COMPANY_INFO } from '../data/propertiesData';

export const AgentContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    sectorInterest: 'C-15',
    serviceType: 'Buy Residential Plot',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);

    // Build prefilled WhatsApp message
    const msg = `Assalam-o-Alaikum A2Z Marketing,
Name: ${formData.name}
Phone: ${formData.phone}
Email: ${formData.email || 'N/A'}
Sector/Society: ${formData.sectorInterest}
Requirement: ${formData.serviceType}
Message: ${formData.message || 'I would like to discuss available plots/transfers in Islamabad.'}`;

    const waUrl = `https://wa.me/${COMPANY_INFO.phoneRaw}?text=${encodeURIComponent(msg)}`;
    
    // Open WhatsApp in new tab
    window.open(waUrl, '_blank');
  };

  return (
    <section id="contact-section" className="py-20 bg-[#00142D] relative overflow-hidden">
      {/* Glow */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-sm bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-semibold uppercase tracking-wider mb-3">
            <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Direct Agent Consultation</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-extrabold text-white font-serif tracking-tight uppercase">
            Connect with <span className="text-[#D4AF37]">A2Z Marketing</span>
          </h2>
          <p className="text-gray-300 text-sm sm:text-base mt-2 font-light">
            Visit our office in F-10 Markaz Islamabad or send us your inquiry directly. We are ready to assist with plots, files, transfers, and family property cases.
          </p>
        </div>

        {/* Contact Grid: Form + Office Location Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Office Details & Direct Actions (5 Cols) */}
          <div className="lg:col-span-5 bg-[#001B3D] border border-[#D4AF37]/20 rounded-lg p-6 sm:p-8 flex flex-col justify-between space-y-6 shadow-2xl">
            <div>
              <div className="inline-block px-3 py-1 rounded-sm bg-[#D4AF37]/10 text-[#D4AF37] text-xs font-bold uppercase tracking-wider border border-[#D4AF37]/30 mb-4">
                Islamabad Head Office
              </div>

              <h3 className="text-2xl font-bold text-white font-serif uppercase tracking-wide mb-2">
                A2Z Marketing F-10 Desk
              </h3>
              <p className="text-xs sm:text-sm text-gray-300 font-light mb-6">
                Your premier gateway to CDA Sector allotments, NOC confirmed society plots, Faisal Jewel suites, and certified succession transfers.
              </p>

              {/* Direct Info List */}
              <div className="space-y-4 text-xs sm:text-sm">
                <div className="flex items-start gap-3 p-3.5 rounded-sm bg-[#00142D] border border-[#00346E]">
                  <MapPin className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block font-medium uppercase text-[11px] tracking-wide">Head Office Location:</strong>
                    <span className="text-gray-300 font-light">{COMPANY_INFO.officeAddress}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3.5 rounded-sm bg-[#00142D] border border-[#00346E]">
                  <Phone className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block font-medium uppercase text-[11px] tracking-wide">Phone & Hotline:</strong>
                    <a href={`tel:${COMPANY_INFO.phoneRaw}`} className="text-[#D4AF37] hover:underline font-bold">
                      {COMPANY_INFO.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3.5 rounded-sm bg-[#00142D] border border-[#00346E]">
                  <MessageCircle className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block font-medium uppercase text-[11px] tracking-wide">WhatsApp Direct Helpline:</strong>
                    <a 
                      href={COMPANY_INFO.whatsappUrl} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="text-emerald-400 hover:underline font-bold"
                    >
                      +92 331 8555808 (Instant Response)
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3.5 rounded-sm bg-[#00142D] border border-[#00346E]">
                  <Clock className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block font-medium uppercase text-[11px] tracking-wide">Office Timing:</strong>
                    <span className="text-gray-300 font-light">{COMPANY_INFO.workingHours}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick 1-Click Action Buttons */}
            <div className="pt-4 border-t border-[#00346E] grid grid-cols-2 gap-3">
              <a
                href={`tel:${COMPANY_INFO.phoneRaw}`}
                id="contact-section-call-btn"
                className="py-2.5 px-4 rounded-sm bg-[#00142D] hover:bg-[#002855] text-[#D4AF37] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 border border-[#D4AF37]/40 transition-colors shadow-md"
              >
                <Phone className="w-4 h-4 text-[#D4AF37]" />
                <span>Call Now</span>
              </a>

              <a
                href={COMPANY_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                id="contact-section-whatsapp-btn"
                className="py-2.5 px-4 rounded-sm bg-[#D4AF37] hover:bg-[#F1C40F] text-[#001B3D] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-[#00142D] transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Right Column: Agent Inquiry Form (7 Cols) */}
          <div className="lg:col-span-7 bg-[#002855] border border-[#D4AF37]/30 rounded-lg p-6 sm:p-8 shadow-2xl backdrop-blur-xl">
            <div className="mb-6">
              <h3 className="text-xl sm:text-2xl font-bold text-white font-serif uppercase tracking-wide">
                Send Property Inquiry / Request Valuation
              </h3>
              <p className="text-xs sm:text-sm text-gray-300 font-light mt-1">
                Fill in your details below. Our senior estate consultant will get back to you with verified plot rates, layout maps, and transfer instructions.
              </p>
            </div>

            {submitted && (
              <div className="mb-6 p-4 rounded-sm bg-[#001B3D] border border-emerald-500/50 text-emerald-300 text-xs sm:text-sm flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                <span>Thank you! Your inquiry has been dispatched to our F-10 Markaz desk. WhatsApp has been opened for instant communication.</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4" id="agent-contact-form">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Full Name */}
                <div>
                  <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-1.5">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Muhammad Ali"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    id="form-input-name"
                    className="w-full bg-[#001B3D] border border-[#00346E] rounded-sm px-4 py-3 text-xs sm:text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#D4AF37] transition-colors"
                  />
                </div>

                {/* Phone / WhatsApp */}
                <div>
                  <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-1.5">
                    Phone / WhatsApp Number *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. +92 300 1234567"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    id="form-input-phone"
                    className="w-full bg-[#001B3D] border border-[#00346E] rounded-sm px-4 py-3 text-xs sm:text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#D4AF37] transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Sector / Society of Interest */}
                <div>
                  <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-1.5">
                    Sector / Society of Interest
                  </label>
                  <select
                    value={formData.sectorInterest}
                    onChange={(e) => setFormData({ ...formData, sectorInterest: e.target.value })}
                    id="form-select-sector"
                    className="w-full bg-[#001B3D] border border-[#00346E] rounded-sm px-4 py-3 text-xs sm:text-sm text-white focus:outline-none focus:border-[#D4AF37] transition-colors"
                  >
                    <option value="C-14 / C-15 / C-16">CDA Sector C-14, C-15, C-16</option>
                    <option value="I-14 / I-15 / I-16">CDA Sector I-14, I-15, I-16</option>
                    <option value="F-10 / F-11 / E-11">CDA Sector F-10, F-11, E-11</option>
                    <option value="Faisal Jewel (Faisal Hills)">Faisal Jewel Luxury Apartment</option>
                    <option value="B-17 Multi Gardens">Multi Gardens B-17 (MPCHS)</option>
                    <option value="Faisal Town & Faisal Hills">Faisal Town & Faisal Hills</option>
                    <option value="F-17 & Residencia Orchard">F-17 Tele Gardens & Orchard MPCHS</option>
                    <option value="Family Succession / Transfer Case">Family Case / Succession Transfer</option>
                    <option value="Other CDA Sectors">Other Islamabad CDA Sector</option>
                  </select>
                </div>

                {/* Service Type */}
                <div>
                  <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-1.5">
                    Service Required
                  </label>
                  <select
                    value={formData.serviceType}
                    onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                    id="form-select-service"
                    className="w-full bg-[#001B3D] border border-[#00346E] rounded-sm px-4 py-3 text-xs sm:text-sm text-white focus:outline-none focus:border-[#D4AF37] transition-colors"
                  >
                    <option value="Buy Residential Plot">Buy Residential Plot</option>
                    <option value="Sell Residential / Commercial Plot">Sell Plot / Property</option>
                    <option value="Faisal Jewel Apartment Booking">Book Faisal Jewel Apartment</option>
                    <option value="CDA One-Window Transfer Assistance">CDA One-Window Transfer</option>
                    <option value="Family Inheritance & Succession Case">Family Property / Legal Case</option>
                    <option value="Commercial Plaza Investment">Commercial Plaza Investment</option>
                    <option value="Overseas Pakistani Valuation">Overseas Assessment & Valuation</option>
                  </select>
                </div>
              </div>

              {/* Message */}
              <div>
                <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-1.5">
                  Message / Specific Plot Requirements
                </label>
                <textarea
                  rows={3}
                  placeholder="Share your preferred plot size (e.g. 5 Marla, 10 Marla, 1 Kanal), street location, or transfer requirement..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  id="form-textarea-message"
                  className="w-full bg-[#001B3D] border border-[#00346E] rounded-sm p-4 text-xs sm:text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#D4AF37] transition-colors"
                ></textarea>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                id="form-submit-btn"
                className="w-full py-3.5 px-6 rounded-sm bg-[#D4AF37] hover:bg-[#F1C40F] text-[#001B3D] font-black text-xs uppercase tracking-wider shadow-xl flex items-center justify-center gap-2 transition-all cursor-pointer active:scale-[0.99]"
              >
                <Send className="w-4 h-4 text-[#001B3D]" />
                <span>Submit Inquiry & Connect with Agent</span>
              </button>

              <p className="text-[11px] text-gray-400 text-center font-light">
                Strict privacy guarantee. Your contact details are directly routed to A2Z Marketing verified consultants.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
