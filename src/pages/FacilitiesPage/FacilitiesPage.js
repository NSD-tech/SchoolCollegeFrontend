import React from 'react';
import PageIntro from '../../components/common/PageIntro';
import { facilities } from '../../data/homepageData';

export default function FacilitiesPage() {
  return <main className="container content-page"><PageIntro title="Our Facilities" description="Explore classrooms, laboratories, library and student support facilities." /><div className="facility-grid">{facilities.map(({ image, icon: Icon, title, description }) => <article className="facility-card" key={title}><img src={image} alt={title}/><span className="facility-icon"><Icon size={21}/></span><div className="facility-copy"><h3>{title}</h3><p>{description}</p></div></article>)}</div></main>;
}
