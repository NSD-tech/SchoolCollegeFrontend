import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { galleryImages } from '../../data/homepageData';
import SectionTitle from '../common/SectionTitle';

export default function GalleryPreview() {
  return <section className="container life-section"><div className="life-heading"><SectionTitle eyebrow="STUDENT LIFE" title="Learning Beyond Classrooms" /><Link className="btn btn-light" to="/gallery">View Gallery <ArrowRight size={15} /></Link></div>
    <div className="life-grid">{galleryImages.map(item => <img key={item.src} src={item.src} alt={item.alt} />)}</div>
  </section>;
}
