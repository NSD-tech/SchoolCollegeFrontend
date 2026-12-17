import React from 'react';
import PageIntro from '../../components/common/PageIntro';
import SectionTitle from '../../components/common/SectionTitle';
import AdmissionEnquiryForm from '../../features/admissions/AdmissionEnquiryForm';
import siteConfig from '../../utils/siteConfig';

export default function AdmissionsPage() {
  return <main className="container content-page"><PageIntro title="Admissions" description={`Admission enquiries are open for academic year ${siteConfig.academicSession}. Submit the form and our team will contact you.`}/><section className="admissions-form-section"><SectionTitle eyebrow="APPLY NOW" title="Admission Enquiry"/><AdmissionEnquiryForm/></section></main>;
}
