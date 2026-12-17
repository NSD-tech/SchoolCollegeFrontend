import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { facilities } from '../../data/homepageData';
import SectionTitle from '../common/SectionTitle';

export default function FacilitiesSection() {
  return <section className="container facilities-section"><SectionTitle eyebrow="FACILITIES" title="World-Class Infrastructure" />
    <div className="facility-grid">{facilities.map(({ image, icon: Icon, title, description }) => <article className="facility-card" key={title}><img src={image} alt={title} /><span className="facility-icon"><Icon size={21} /></span><div className="facility-copy"><h3>{title}</h3><p>{description}</p></div></article>)}</div>
    <div className="center-action"><Link className="btn btn-light" to="/facilities">View All Facilities <ArrowRight size={15} /></Link></div>
  </section>;
}
