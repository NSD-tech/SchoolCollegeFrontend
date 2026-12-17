import React from 'react';
import AppRoutes from './AppRoutes';
import SiteLayout from '../layouts/SiteLayout';

export default function App() {
  return (
    <SiteLayout>
      <AppRoutes />
    </SiteLayout>
  );
}
