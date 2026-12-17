import React from 'react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';

export default function SiteLayout({ children }) {
  return <><Header /><div className="site-content">{children}</div><Footer /></>;
}
