import React from 'react';
import HeroSlider from '../../components/home/HeroSlider';
import HighlightsSection from '../../components/home/HighlightsSection';
import AboutSection from '../../components/home/AboutSection';
import AcademicsSection from '../../components/home/AcademicsSection';
import FacilitiesSection from '../../components/home/FacilitiesSection';
import GalleryPreview from '../../components/home/GalleryPreview';
import AdmissionBanner from '../../components/home/AdmissionBanner';
import SectionTitle from '../../components/common/SectionTitle';
import AdmissionEnquiryForm from '../../features/admissions/AdmissionEnquiryForm';

export default function HomePage() {
  return <main>
    <HeroSlider />
    <HighlightsSection />
    <AboutSection />
    <AcademicsSection />
    <FacilitiesSection />
    <GalleryPreview />
    <AdmissionBanner />
    <section className="container enquiry-section" id="enquiry">
      <SectionTitle eyebrow="GET IN TOUCH" title="Start Your Admission Enquiry" />
      <AdmissionEnquiryForm />
    </section>
  </main>;
}
