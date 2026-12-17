import React from 'react';
import { Routes, Route } from 'react-router-dom';
import HomePage from '../pages/HomePage/HomePage';
import AboutPage from '../pages/AboutPage/AboutPage';
import AcademicsPage from '../pages/AcademicsPage/AcademicsPage';
import FacilitiesPage from '../pages/FacilitiesPage/FacilitiesPage';
import LoginPage from '../pages/Login/LoginPage';
import RegisterPage from '../pages/RegisterPage/RegisterPage';



import AdmissionsPage from '../pages/AdmissionsPage/AdmissionsPage';
import GalleryPage from '../pages/GalleryPage/GalleryPage';
import NewsEventsPage from '../pages/NewsEventsPage/NewsEventsPage';
import ContactPage from '../pages/ContactPage/ContactPage';
import AdminLoginPage from '../pages/AdminLoginPage/AdminLoginPage';
import AdminDashboardPage from '../pages/AdminDashboardPage/AdminDashboardPage';
import NotFoundPage from '../pages/NotFoundPage/NotFoundPage';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/academics" element={<AcademicsPage />} />
      <Route path="/facilities" element={<FacilitiesPage />} />

      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/admissions" element={<AdmissionsPage />} />
      <Route path="/gallery" element={<GalleryPage />} />
      <Route path="/news" element={<NewsEventsPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/admin/login" element={<AdminLoginPage />} />
      <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
