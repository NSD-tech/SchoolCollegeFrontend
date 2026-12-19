import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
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
  const [notification, setNotification] = useState(location.state?.notification || '');

  useEffect(() => {
    const message = location.state?.notification;
    if (!message) return;

    setNotification(message);
    const timeoutId = window.setTimeout(() => {
      setNotification('');
      navigate(location.pathname, { replace: true, state: {} });
    }, 4000);

    return () => window.clearTimeout(timeoutId);
  }, [location.key, location.pathname, location.state, navigate]);

  return (
    <>
      {notification && (
        <div
          role="status"
          aria-live="polite"
          style={{
            position: 'fixed',
            top: '18px',
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 2000,
            background: '#e8f7ee',
            color: '#14532d',
            border: '1px solid #86c99c',
            borderRadius: '8px',
            padding: '14px 22px',
            boxShadow: '0 4px 18px rgba(0,0,0,0.18)',
            fontWeight: 600
          }}
        >
          {notification}
        </div>
      )}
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
