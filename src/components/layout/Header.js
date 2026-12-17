import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, Search, X } from 'lucide-react';
import TopBar from './TopBar';

const navItems = [
  ['Home', '/'],
  ['About Us', '/about'],
  ['Academics', '/academics'],
  ['Facilities', '/facilities'],
  ['Admissions', '/admissions'],
  ['Gallery', '/gallery'],
  ['Contact Us', '/contact'],
  ['Login', '/login'],
  ['Register', '/register'],
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  return <>
    <TopBar />
    <header className="header">
      <div className="container nav-inner">
        <Link to="/" className="brand" onClick={() => setMenuOpen(false)}>
          <span className="brand-mark">N</span>
          <span><strong>NBS</strong><small>JUNIOR HIGH SCHOOL</small></span>
        </Link>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
          {menuOpen ? <X /> : <Menu />}
        </button>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">
          {navItems.map(([label, path]) => (
            <NavLink key={path} to={path} onClick={() => setMenuOpen(false)}>{label}</NavLink>
          ))}
          <button className="search-button" aria-label="Search"><Search size={17} /></button>
        </nav>
      </div>
    </header>
  </>;
}
