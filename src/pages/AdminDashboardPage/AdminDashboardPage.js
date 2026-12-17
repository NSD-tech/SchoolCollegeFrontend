import React from 'react';
import PageIntro from '../../components/common/PageIntro';

const cards = [['Admission Enquiries', '—'], ['Courses', '—'], ['News & Events', '—'], ['Contact Messages', '—']];

export default function AdminDashboardPage() {
  return <main className="container content-page"><PageIntro title="Admin Dashboard" description="Starter dashboard layout. Secure authentication and real data integration are pending."/><div className="dashboard-cards">{cards.map(([title, value]) => <article key={title}><span>{title}</span><strong>{value}</strong></article>)}</div><div className="notice-panel"><h2>Content management modules</h2><p>Hero slides, courses, faculty, facilities, gallery, news, admission enquiries, contact messages and website settings can be added here as backend endpoints are implemented.</p></div></main>;
}
