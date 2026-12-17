import React from 'react';
import { ArrowRight, GraduationCap } from 'lucide-react';
import { Link } from 'react-router-dom';
import siteConfig from '../../utils/siteConfig';

export default function AdmissionBanner() {
  return <section className="container admission-banner"><GraduationCap size={54} /><h2>Admissions Open for<br />Academic Year {siteConfig.academicSession}</h2><span className="admission-divider" /><p>Give your child the best start<br />for a bright tomorrow.</p><Link className="btn btn-gold" to="/admissions">Enquire Now <ArrowRight size={16} /></Link></section>;
}
