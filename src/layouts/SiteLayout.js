import React from 'react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import { NotificationProvider } from '../components/common/NotificationProvider';

export default function SiteLayout({ children }) {
  return (
    <NotificationProvider>
      <Header />
      <div className="site-content">{children}</div>
      <Footer />
    </NotificationProvider>
  );
}
