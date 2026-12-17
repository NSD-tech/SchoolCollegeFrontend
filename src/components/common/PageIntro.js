import React from 'react';

export default function PageIntro({ eyebrow = 'NBS JUNIOR HIGH SCHOOL', title, description }) {
  return (
    <section className="page-intro">
      <span className="eyebrow">{eyebrow}</span>
      <h1>{title}</h1>
      <p>{description}</p>
    </section>
  );
}
