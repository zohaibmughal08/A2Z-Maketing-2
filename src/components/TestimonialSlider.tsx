import React, { useState, useEffect } from 'react';
import { 
  Star, 
  ChevronLeft, 
  ChevronRight, 
  Quote, 
  Sparkles, 
  ShieldCheck,
  Building,
  UserCheck
} from 'lucide-react';
import { TESTIMONIALS } from '../data/propertiesData';

export const TestimonialSlider: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [isPaused]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const activeTestimonial = TESTIMONIALS[currentIndex];

  return (
    <section id="testimonials-section" className="py-20 bg-[#001B3D] relative overflow-hidden border-b border-[#00346E]">
      {/* Background Decor */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-sm bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-semibold uppercase tracking-wider mb-3">
            <UserCheck className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Trusted by Overseas & Local Investors</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-extrabold text-white font-serif tracking-tight uppercase">
            What Our Clients Say About <span className="text-[#D4AF37]">A2Z Marketing</span>
          </h2>
          <p className="text-gray-300 text-sm sm:text-base mt-2 font-light">
            Read real experiences from families, overseas Pakistanis, and commercial builders who completed plot acquisitions and CDA transfers with us.
          </p>
        </div>

        {/* Main Testimonial Slider Card */}
        <div 
          className="max-w-4xl mx-auto bg-[#002855] border border-[#D4AF37]/30 rounded-lg p-6 sm:p-12 shadow-2xl relative backdrop-blur-xl"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <Quote className="w-16 h-16 text-[#D4AF37]/15 absolute top-6 right-8 pointer-events-none" />

          <div className="flex flex-col md:flex-row items-center gap-8">
            {/* Avatar & Profile Badge */}
            <div className="flex flex-col items-center shrink-0">
              <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-lg overflow-hidden border-2 border-[#D4AF37] p-1 shadow-lg shadow-[#00142D]">
                <img 
                  src={activeTestimonial.avatar} 
                  alt={activeTestimonial.name} 
                  className="w-full h-full object-cover rounded-md"
                />
              </div>

              <div className="flex items-center gap-1 mt-3 text-[#D4AF37]">
                {[...Array(activeTestimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#D4AF37] text-[#D4AF37]" />
                ))}
              </div>
            </div>

            {/* Testimonial Quote & Info */}
            <div className="space-y-4 text-center md:text-left flex-1">
              <p className="text-base sm:text-xl text-gray-200 font-light italic leading-relaxed">
                "{activeTestimonial.comment}"
              </p>

              <div className="pt-2">
                <h4 className="text-lg font-bold text-white font-serif uppercase tracking-wide">
                  {activeTestimonial.name}
                </h4>
                <div className="text-xs text-[#D4AF37] font-medium uppercase tracking-wider">
                  {activeTestimonial.role} • <span className="text-gray-400">{activeTestimonial.location}</span>
                </div>
                <div className="inline-block mt-2 px-3 py-1 rounded-sm bg-[#001B3D] text-gray-300 text-[11px] border border-[#00346E] uppercase tracking-wider">
                  Transaction: <strong className="text-[#D4AF37]">{activeTestimonial.projectDealt}</strong>
                </div>
              </div>
            </div>
          </div>

          {/* Controls: Prev / Next & Indicators */}
          <div className="flex items-center justify-between mt-8 pt-6 border-t border-[#00346E]">
            {/* Dots */}
            <div className="flex items-center gap-2">
              {TESTIMONIALS.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    currentIndex === idx ? 'w-8 bg-[#D4AF37]' : 'w-2 bg-[#00346E] hover:bg-gray-500'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            {/* Arrow Buttons */}
            <div className="flex items-center gap-2">
              <button
                onClick={handlePrev}
                id="prev-testimonial-btn"
                className="p-2.5 rounded-sm bg-[#001B3D] hover:bg-[#D4AF37] hover:text-[#001B3D] text-gray-300 border border-[#D4AF37]/30 transition-all cursor-pointer"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <button
                onClick={handleNext}
                id="next-testimonial-btn"
                className="p-2.5 rounded-sm bg-[#001B3D] hover:bg-[#D4AF37] hover:text-[#001B3D] text-gray-300 border border-[#D4AF37]/30 transition-all cursor-pointer"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
