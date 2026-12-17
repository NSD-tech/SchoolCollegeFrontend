import React from 'react';
import { academicFeatures } from '../../data/homepageData';
import SectionTitle from '../common/SectionTitle';
import images from '../../utils/imageUrls';

export default function AcademicsSection() {
  return <section className="container academics-section">
    <div className="academics-main"><SectionTitle eyebrow="ACADEMICS" title="Explore. Learn. Excel." /><div className="academic-grid">
      {academicFeatures.map(({ icon: Icon, title, description }) => <article className="academic-card" key={title}><Icon size={31} /><h3>{title}</h3><p>{description}</p></article>)}
    </div></div>
    <div className="growth-card"><img src={images.students} alt="Students growing through learning" /><div><h3>Holistic Growth</h3><p>Mind · Body · Values</p></div></div>
  </section>;
}
