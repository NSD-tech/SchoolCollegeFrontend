import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import images from '../../utils/imageUrls';

const slides = [
  { first: 'Inspiring Excellence,', second: 'Building Futures', description: 'At NBS Junior High School, we nurture young minds with strong values, modern learning and boundless opportunities.' },
  { first: 'Discover Your', second: 'Bright Future', description: 'A caring community where curiosity grows and every learner can thrive.' },
  { first: 'Learn Today,', second: 'Lead Tomorrow', description: 'Building confidence, character and skills for a changing world.' },
];

export default function HeroSlider() {
  const [active, setActive] = useState(0);
  const change = direction => setActive(index => (index + direction + slides.length) % slides.length);
  const slide = slides[active];

  return <section className="hero" style={{ backgroundImage: `linear-gradient(90deg,rgba(6,25,22,.88),rgba(6,25,22,.38) 55%,rgba(6,25,22,.08)),url(${images.campus})` }}>
    <button className="hero-arrow prev" onClick={() => change(-1)} aria-label="Previous slide">‹</button>
    <div className="container hero-content"><h1>{slide.first}<br /><em>{slide.second}</em></h1><p>{slide.description}</p><div className="hero-actions"><Link className="btn btn-gold" to="/admissions">Admission Open <ArrowRight size={16} /></Link><a className="btn btn-outline" href="#about">Explore Campus <ArrowRight size={16} /></a></div></div>
    <button className="hero-arrow next" onClick={() => change(1)} aria-label="Next slide">›</button>
    <div className="dots">{slides.map((item, index) => <button key={item.first} className={active === index ? 'active' : ''} onClick={() => setActive(index)} aria-label={`Go to slide ${index + 1}`} />)}</div>
  </section>;
}
