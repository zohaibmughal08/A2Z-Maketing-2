import React, { useState, useEffect } from 'react';
import { 
  Phone, 
  MessageCircle, 
  MapPin, 
  Clock, 
  Menu, 
  X, 
  Building2, 
  ShieldCheck, 
  Award,
  ChevronRight,
  Gem
} from 'lucide-react';
import { COMPANY_INFO } from '../data/propertiesData';

interface NavbarProps {
  onOpenContactModal?: () => void;
  onFilterSelect?: (category: string, sector?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenContactModal, onFilterSelect }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (sectionId: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      {/* Top Notification / Info Bar */}
      <div className="bg-[#00142D] border-b border-[#D4AF37]/20 text-xs text-gray-300 py-2 px-4 hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-1.5 text-gray-300 hover:text-[#D4AF37] transition-colors">
              <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Head Office: <strong className="text-[#D4AF37] font-medium">F-10 Markaz Islamabad</strong></span>
            </div>
            <div className="flex items-center gap-1.5 text-gray-300">
              <Clock className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Mon - Sat: 10:00 AM - 8:30 PM</span>
            </div>
            <div className="flex items-center gap-1.5 text-[#D4AF37] bg-[#D4AF37]/10 px-2 py-0.5 rounded border border-[#D4AF37]/30">
              <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>100% CDA & NOC Verified Listings</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <a 
              href={`tel:${COMPANY_INFO.phoneRaw}`}
              id="top-bar-call-btn"
              className="flex items-center gap-1.5 text-gray-200 hover:text-[#D4AF37] font-medium transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>{COMPANY_INFO.phone}</span>
            </a>
            <span className="text-[#D4AF37]/30">|</span>
            <a 
              href={COMPANY_INFO.whatsappUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              id="top-bar-whatsapp-btn"
              className="flex items-center gap-1.5 bg-[#D4AF37] hover:bg-[#F1C40F] text-[#001B3D] px-3 py-0.5 rounded text-xs font-bold transition-all shadow-sm"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp Direct</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav className={`transition-all duration-300 ${
        isScrolled 
          ? 'bg-[#00142D]/95 backdrop-blur-md border-b border-[#D4AF37]/30 shadow-2xl py-3' 
          : 'bg-[#00142D]/85 backdrop-blur-sm border-b border-[#D4AF37]/20 py-4'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo & Brand Identity */}
          <a 
            href="#" 
            className="flex items-center gap-3 group"
            id="brand-logo-link"
          >
            <div className="w-10 h-10 bg-[#D4AF37] flex items-center justify-center rounded-sm font-serif text-2xl font-bold text-[#001B3D] shadow-lg shadow-[#D4AF37]/20 group-hover:scale-105 transition-all duration-300">
              A
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xl font-bold tracking-tight text-[#D4AF37] font-serif">
                  A2Z <span className="text-white">MARKETING</span>
                </span>
              </div>
              <p className="text-[10px] uppercase tracking-widest text-gray-400 font-medium flex items-center gap-1.5">
                <span>Real Estate</span>
                <span className="w-1 h-1 rounded-full bg-[#D4AF37]"></span>
                <span>CDA Sectors</span>
                <span className="w-1 h-1 rounded-full bg-[#D4AF37]"></span>
                <span>F-10 Markaz</span>
              </p>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-7 text-sm font-medium uppercase tracking-wide text-gray-200">
            <button 
              onClick={() => handleNavClick('featured-section')}
              id="nav-link-featured"
              className="hover:text-[#D4AF37] transition-colors cursor-pointer"
            >
              Featured
            </button>

            <button 
              onClick={() => handleNavClick('listings-section')}
              id="nav-link-properties"
              className="hover:text-[#D4AF37] transition-colors cursor-pointer"
            >
              Properties
            </button>

            <button 
              onClick={() => handleNavClick('faisal-jewel-section')}
              id="nav-link-faisal-jewel"
              className="flex items-center gap-1 text-[#D4AF37] hover:text-[#F1C40F] font-semibold cursor-pointer"
            >
              <Gem className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Faisal Jewel</span>
            </button>

            <button 
              onClick={() => handleNavClick('sectors-guide-section')}
              id="nav-link-sectors"
              className="hover:text-[#D4AF37] transition-colors cursor-pointer"
            >
              CDA Sectors
            </button>

            <button 
              onClick={() => handleNavClick('services-section')}
              id="nav-link-services"
              className="hover:text-[#D4AF37] transition-colors cursor-pointer"
            >
              Services & Transfers
            </button>

            <button 
              onClick={() => handleNavClick('testimonials-section')}
              id="nav-link-testimonials"
              className="hover:text-[#D4AF37] transition-colors cursor-pointer"
            >
              Reviews
            </button>

            <button 
              onClick={() => handleNavClick('contact-section')}
              id="nav-link-contact"
              className="hover:text-[#D4AF37] transition-colors cursor-pointer"
            >
              Contact
            </button>
          </div>

          {/* Call & Inquiry Action Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <div className="text-right mr-2 hidden xl:block">
              <p className="text-[10px] uppercase opacity-60 text-gray-300">Contact Today</p>
              <p className="text-sm font-bold text-[#D4AF37]">+92 331 8555808</p>
            </div>

            <a 
              href={`tel:${COMPANY_INFO.phoneRaw}`}
              id="nav-call-agent-btn"
              className="px-3.5 py-2 rounded-sm border border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#001B3D] text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all shadow-md"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Call Us</span>
            </a>

            <a 
              href={COMPANY_INFO.whatsappUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              id="nav-whatsapp-btn"
              className="px-4 py-2 rounded-sm bg-[#D4AF37] text-[#001B3D] hover:bg-[#F1C40F] font-bold text-xs uppercase tracking-wider shadow-lg shadow-[#D4AF37]/20 flex items-center gap-2 transition-all cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Book Consultation</span>
            </a>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <a 
              href={COMPANY_INFO.whatsappUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-2 rounded-sm bg-[#D4AF37] text-[#001B3D] flex items-center justify-center text-xs font-bold"
              aria-label="WhatsApp A2Z Marketing"
            >
              <MessageCircle className="w-4 h-4" />
            </a>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              id="mobile-menu-toggle-btn"
              className="p-2 rounded-sm bg-[#002855] text-gray-200 border border-[#D4AF37]/30 hover:text-[#D4AF37] focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#00142D] border-b border-[#D4AF37]/30 px-4 pt-4 pb-6 space-y-3 mt-2 shadow-2xl">
            <div className="grid grid-cols-1 gap-2 text-sm font-medium">
              <button 
                onClick={() => handleNavClick('featured-section')}
                className="w-full text-left px-3 py-2.5 rounded-sm bg-[#002855]/60 hover:bg-[#002855] text-gray-200 hover:text-[#D4AF37] flex items-center justify-between uppercase tracking-wider text-xs"
              >
                <span>Featured Listings</span>
                <ChevronRight className="w-4 h-4 text-[#D4AF37]" />
              </button>

              <button 
                onClick={() => handleNavClick('listings-section')}
                className="w-full text-left px-3 py-2.5 rounded-sm bg-[#002855]/60 hover:bg-[#002855] text-gray-200 hover:text-[#D4AF37] flex items-center justify-between uppercase tracking-wider text-xs"
              >
                <span>All Properties (CDA & NOC)</span>
                <ChevronRight className="w-4 h-4 text-[#D4AF37]" />
              </button>

              <button 
                onClick={() => handleNavClick('faisal-jewel-section')}
                className="w-full text-left px-3 py-2.5 rounded-sm bg-[#D4AF37]/15 border border-[#D4AF37]/30 text-[#D4AF37] flex items-center justify-between font-semibold uppercase tracking-wider text-xs"
              >
                <div className="flex items-center gap-2">
                  <Gem className="w-4 h-4 text-[#D4AF37]" />
                  <span>Faisal Jewel Luxury Apartments</span>
                </div>
                <ChevronRight className="w-4 h-4 text-[#D4AF37]" />
              </button>

              <button 
                onClick={() => handleNavClick('sectors-guide-section')}
                className="w-full text-left px-3 py-2.5 rounded-sm bg-[#002855]/60 hover:bg-[#002855] text-gray-200 hover:text-[#D4AF37] flex items-center justify-between uppercase tracking-wider text-xs"
              >
                <span>CDA Sectors (C-14, C-15, F-10, etc.)</span>
                <ChevronRight className="w-4 h-4 text-[#D4AF37]" />
              </button>

              <button 
                onClick={() => handleNavClick('services-section')}
                className="w-full text-left px-3 py-2.5 rounded-sm bg-[#002855]/60 hover:bg-[#002855] text-gray-200 hover:text-[#D4AF37] flex items-center justify-between uppercase tracking-wider text-xs"
              >
                <span>Transfer Work & Family Cases</span>
                <ChevronRight className="w-4 h-4 text-[#D4AF37]" />
              </button>

              <button 
                onClick={() => handleNavClick('testimonials-section')}
                className="w-full text-left px-3 py-2.5 rounded-sm bg-[#002855]/60 hover:bg-[#002855] text-gray-200 hover:text-[#D4AF37] flex items-center justify-between uppercase tracking-wider text-xs"
              >
                <span>Client Reviews</span>
                <ChevronRight className="w-4 h-4 text-[#D4AF37]" />
              </button>

              <button 
                onClick={() => handleNavClick('contact-section')}
                className="w-full text-left px-3 py-2.5 rounded-sm bg-[#002855]/60 hover:bg-[#002855] text-gray-200 hover:text-[#D4AF37] flex items-center justify-between uppercase tracking-wider text-xs"
              >
                <span>Contact Office (F-10 Markaz)</span>
                <ChevronRight className="w-4 h-4 text-[#D4AF37]" />
              </button>
            </div>

            <div className="pt-3 border-t border-[#D4AF37]/20 space-y-2">
              <div className="text-xs text-gray-400 flex items-center gap-1.5 px-2">
                <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>Office: F-10 Markaz Islamabad</span>
              </div>
              <a 
                href={`tel:${COMPANY_INFO.phoneRaw}`}
                className="w-full py-2.5 rounded-sm border border-[#D4AF37] text-[#D4AF37] text-center font-bold text-xs uppercase flex items-center justify-center gap-2 hover:bg-[#D4AF37] hover:text-[#001B3D]"
              >
                <Phone className="w-4 h-4" />
                <span>Direct Call: {COMPANY_INFO.phone}</span>
              </a>
              <a 
                href={COMPANY_INFO.whatsappUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-full py-2.5 rounded-sm bg-[#D4AF37] text-[#001B3D] hover:bg-[#F1C40F] text-center font-bold text-xs uppercase flex items-center justify-center gap-2 shadow-lg"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat on WhatsApp (+92 331 8555808)</span>
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
