import React from 'react';
import PageIntro from '../../components/common/PageIntro';
import images from '../../utils/imageUrls';

export default function AboutPage() {
  return <main className="container content-page"><PageIntro title="About Us" description="Discover our values, vision, leadership and commitment to every learner." /><div className="content-feature"><img src={images.students} alt="Students learning together" /><div><h2>Learning with purpose</h2><p>We aim to create a supportive learning environment where students build knowledge, confidence, kindness and responsibility.</p><p>Replace this sample content with your institution's approved history, vision, mission and principal's message.</p></div></div></main>;
}
