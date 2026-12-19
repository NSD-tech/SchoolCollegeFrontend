import React from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';
import { NavLink } from 'react-router-dom';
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
          <NavLink to="/news" className={({ isActive }) => isActive ? "top-link-active" : ""}>News & Events</NavLink>
          <NavLink to="/contact" className={({ isActive }) => isActive ? "top-link-active" : ""}>Contact</NavLink>
          <NavLink className={({ isActive }) => isActive ? "top-admission top-link-active" : "top-admission"} to="/admissions">Admission Open</NavLink>
        </div>
      </div>
    </div>
  );
}
