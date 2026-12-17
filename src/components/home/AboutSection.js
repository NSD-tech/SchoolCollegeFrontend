import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import SectionTitle from '../common/SectionTitle';
import images from '../../utils/imageUrls';

export default function AboutSection() {
  return <section className="container about-section" id="about">
    <div className="about-image"><img src={images.students} alt="Students learning together" /></div>
    <div className="about-copy"><span className="eyebrow">WELCOME TO</span><h2>NBS Junior High School</h2><p>We are committed to developing confident, compassionate and responsible citizens. We blend academic excellence with character building to prepare students for a successful future.</p>
      <div className="stats"><div><strong>UPBORD</strong><small>Affiliation</small></div><div><strong>1:20</strong><small>Teacher Ratio</small></div><div><strong>20+</strong><small>Years of Excellence</small></div><div><strong>100%</strong><small>Commitment</small></div></div>
      <Link className="btn btn-green" to="/about">Read More About Us <ArrowRight size={15} /></Link>
    </div>
  </section>;
}
