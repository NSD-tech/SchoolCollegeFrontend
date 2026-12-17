import React from 'react';
import { highlights } from '../../data/homepageData';

export default function HighlightsSection() {
  return <section className="container feature-wrap"><div className="features">
    {highlights.map(({ icon: Icon, title, description }) => <article className="feature" key={title}><Icon size={30} /><div><h3>{title}</h3><p>{description}</p></div></article>)}
  </div></section>;
}
 