import React, { useState } from 'react';
import PageIntro from '../../components/common/PageIntro';
import { galleryImages } from '../../data/homepageData';

export default function GalleryPage() {
  const [category, setCategory] = useState('All');
  const categories = ['All', ...new Set(galleryImages.map(item => item.category))];
  const shown = category === 'All' ? galleryImages : galleryImages.filter(item => item.category === category);
  return <main className="container content-page"><PageIntro title="School Gallery" description="Explore snapshots of learning, sports, culture and school life."/><div className="gallery-filters">{categories.map(item => <button key={item} className={category === item ? 'selected' : ''} onClick={() => setCategory(item)}>{item}</button>)}</div><div className="gallery-page-grid">{shown.map(item => <figure key={item.src}><img src={item.src} alt={item.alt}/><figcaption>{item.alt}</figcaption></figure>)}</div></main>;
}
