import React from 'react';
import { Link } from 'react-router-dom';
import PageIntro from '../../components/common/PageIntro';

export default function AdminLoginPage() {
  return <main className="container content-page"><PageIntro title="Administrator Login" description="Admin authentication is not connected in this frontend starter."/><div className="notice-panel"><p>Connect this page to a secure ASP.NET Core authentication endpoint before using it. Do not store passwords or trust admin roles in frontend code.</p><Link className="btn btn-green" to="/admin/dashboard">Preview Dashboard UI</Link></div></main>;
}
