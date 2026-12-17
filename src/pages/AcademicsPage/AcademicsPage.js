import React from 'react';
import PageIntro from '../../components/common/PageIntro';
import { academicFeatures } from '../../data/homepageData';

export default function AcademicsPage() {
  return <main className="container content-page"><PageIntro title="Academics" description="Explore a learning experience built around curiosity, knowledge and growth." /><div className="academic-grid page-card-grid">{academicFeatures.map(({ icon: Icon, title, description }) => <article className="academic-card" key={title}><Icon size={31}/><h3>{title}</h3><p>{description}</p></article>)}</div></main>;
}
