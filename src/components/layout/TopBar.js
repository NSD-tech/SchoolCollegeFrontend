import React from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import siteConfig from '../../utils/siteConfig';

export default function TopBar() {
  return (
    <div className="topbar">
      <div className="container topbar-inner">
        <div className="contact-mini">
          <span><Phone size={12} /> {siteConfig.phone}</span>
          <span><Mail size={12} /> {siteConfig.email}</span>
          <span><MapPin size={12} /> {siteConfig.address}</span>
        </div>
        <div className="top-links">
          <Link to="/news">News & Events</Link>
          <Link to="/contact">Contact</Link>
          <Link className="top-admission" to="/admissions">Admission Open</Link>
        </div>
      </div>
    </div>
  );
}
