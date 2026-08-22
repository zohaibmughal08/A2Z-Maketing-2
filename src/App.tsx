import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { FeaturedProperties } from './components/FeaturedProperties';
import { PropertyListings } from './components/PropertyListings';
import { FaisalJewelSpotlight } from './components/FaisalJewelSpotlight';
import { SectorSocietyGuide } from './components/SectorSocietyGuide';
import { ServicesSection } from './components/ServicesSection';
import { TestimonialSlider } from './components/TestimonialSlider';
import { AgentContactSection } from './components/AgentContactSection';
import { InteractiveFooter } from './components/InteractiveFooter';
import { FloatingQuickContact } from './components/FloatingQuickContact';
import { PropertyDetailModal } from './components/PropertyDetailModal';
import { PROPERTIES, COMPANY_INFO } from './data/propertiesData';
import { FilterState, Property, Category } from './types';

export default function App() {
  const [filterState, setFilterState] = useState<FilterState>({
    searchTerm: '',
    category: 'all',
    sectorSociety: '',
    propertyType: '',
    size: ''
  });

  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);

  const handleSearchSubmit = () => {
    const listingsEl = document.getElementById('listings-section');
    if (listingsEl) {
      listingsEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleViewDetails = (property: Property) => {
    setSelectedProperty(property);
  };

  const handleQuickInquire = (property: Property) => {
    const url = `https://wa.me/${COMPANY_INFO.phoneRaw}?text=${encodeURIComponent(
      `Hello A2Z Marketing, I want details regarding: ${property.title} in ${property.sectorSociety}.`
    )}`;
    window.open(url, '_blank');
  };

  const handleSelectPropertyById = (propertyId: string) => {
    const found = PROPERTIES.find(p => p.id === propertyId);
    if (found) {
      setSelectedProperty(found);
    }
  };

  const handleSectorFilter = (sectorName: string, category: any) => {
    setFilterState(prev => ({
      ...prev,
      sectorSociety: sectorName,
      category: category || 'all',
      searchTerm: ''
    }));
    handleSearchSubmit();
  };

  const handleExploreAll = () => {
    setFilterState({
      searchTerm: '',
      category: 'all',
      sectorSociety: '',
      propertyType: '',
      size: ''
    });
    handleSearchSubmit();
  };

  return (
    <div className="min-h-screen bg-[#001B3D] text-[#FDFDFD] selection:bg-[#D4AF37]/30 selection:text-[#ECC86A]">
      {/* Top Navbar */}
      <Navbar 
        onFilterSelect={(category, sector) => handleSectorFilter(sector || '', category as Category)}
      />

      {/* Hero Section with Filter Console */}
      <HeroSection
        filterState={filterState}
        setFilterState={setFilterState}
        onSearchSubmit={handleSearchSubmit}
      />

      {/* Featured Properties Showcase */}
      <FeaturedProperties
        properties={PROPERTIES}
        onViewDetails={handleViewDetails}
        onQuickInquire={handleQuickInquire}
        onExploreAll={handleExploreAll}
      />

      {/* Faisal Jewel Exclusive High-Rise Spotlight */}
      <FaisalJewelSpotlight
        onSelectProperty={handleSelectPropertyById}
      />

      {/* Complete Dynamic Property Listings Catalog */}
      <PropertyListings
        properties={PROPERTIES}
        filterState={filterState}
        setFilterState={setFilterState}
        onViewDetails={handleViewDetails}
        onQuickInquire={handleQuickInquire}
      />

      {/* Interactive CDA Sectors & NOC Societies Guide */}
      <SectorSocietyGuide
        onSectorFilter={handleSectorFilter}
      />

      {/* Comprehensive Services: Sale, Purchase, Transfers, Family Cases */}
      <ServicesSection
        onSelectServiceInquiry={(serviceTitle) => {
          const contactEl = document.getElementById('contact-section');
          if (contactEl) contactEl.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* Client Reviews / Testimonial Slider */}
      <TestimonialSlider />

      {/* Agent Contact & Office Location Section */}
      <AgentContactSection />

      {/* Interactive Footer */}
      <InteractiveFooter
        onSectorClick={handleSectorFilter}
      />

      {/* Floating Quick Action Widget (WhatsApp & Call) */}
      <FloatingQuickContact />

      {/* Property Details Modal */}
      {selectedProperty && (
        <PropertyDetailModal
          property={selectedProperty}
          onClose={() => setSelectedProperty(null)}
        />
      )}
    </div>
  );
}
