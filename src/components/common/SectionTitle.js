import React from 'react';

export default function SectionTitle({ eyebrow, title, className = '' }) {
  return (
    <div className={`section-title ${className}`}>
      <span>{eyebrow}</span>
      <h2>{title}</h2>
    </div>
  );
}
