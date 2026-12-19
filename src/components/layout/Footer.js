import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { subscribeNewsletter } from '../../features/newsletter/newsletterService';
import siteConfig from '../../utils/siteConfig';
import { useNotification } from '../common/NotificationProvider';

export default function Footer() {
  const [email, setEmail] = useState('');
  const notify = useNotification();
  async function handleSubmit(event) {
    event.preventDefault();
    notify('Submitting newsletter subscription...', 'info');
    try {
      await subscribeNewsletter(email);
      notify('Subscribed successfully.', 'success');
      setEmail('');
    } catch {
      notify('Could not subscribe. Please check the API connection.', 'error');
    }
  }

  return <footer className="footer">
    <div className="container footer-grid">
      <div className="footer-brand">
        <Link to="/" className="brand brand-footer"><span className="brand-mark">N</span><span><strong>NBS</strong><small>JUNIOR HIGH SCHOOL</small></span></Link>
        <p>Nurturing young minds with strong values, academic excellence and holistic development.</p>
        <div className="socials"><a href="https://facebook.com" aria-label="Facebook">f</a><a href="https://instagram.com" aria-label="Instagram">◎</a><a href="https://linkedin.com" aria-label="LinkedIn">in</a></div>
      </div>
      <div><h3>QUICK LINKS</h3><Link to="/">Home</Link><Link to="/about">About Us</Link><Link to="/academics">Academics</Link><Link to="/facilities">Facilities</Link><Link to="/admissions">Admissions</Link><Link to="/gallery">Gallery</Link></div>
      <div><h3>INFORMATION</h3><Link to="/admissions">Admission Process</Link><Link to="/news">School Calendar</Link><Link to="/news">News & Events</Link><Link to="/contact">Contact Us</Link><Link to="/admin/login">Admin Login</Link></div>
      <div><h3>CONTACT US</h3><p><MapPin size={14} /> {siteConfig.address}</p><p><Phone size={14} /> {siteConfig.phone}</p><p><Mail size={14} /> {siteConfig.email}</p><p>Mon – Sat: 8:00 AM – 4:00 PM</p></div>
      <div><h3>NEWSLETTER</h3><p>Subscribe for school updates and events.</p><form className="newsletter" onSubmit={handleSubmit}><input type="email" required placeholder="Enter your email" value={email} onChange={e => setEmail(e.target.value)} /><button aria-label="Subscribe">➤</button></form></div>
    </div>
    <div className="footer-bottom"><div className="container"><span>© 2026 {siteConfig.name}. All rights reserved.</span><span><Link to="/privacy">Privacy Policy</Link> · <Link to="/terms">Terms & Conditions</Link></span></div></div>
  </footer>;
}
