import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useNotification } from '../../components/common/NotificationProvider';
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
  const location = useLocation();
  const navigate = useNavigate();
  const notify = useNotification();

  useEffect(() => {
    const message = location.state?.notification;
    if (!message) return;
    notify(message, 'success');
    navigate(location.pathname, { replace: true, state: {} });
  }, [location.key, location.pathname, location.state, navigate, notify]);

  return () => window.clearTimeout(timeoutId);
  }, [location.key, location.pathname, location.state, navigate]);

  return (
    <>
      <main>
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
      </main>
    </>
  );
}
