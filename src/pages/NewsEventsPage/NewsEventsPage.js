import React from 'react';
import { CalendarDays, Newspaper } from 'lucide-react';
import PageIntro from '../../components/common/PageIntro';

export default function NewsEventsPage() {
  return <main className="container content-page"><PageIntro title="News & Events" description="Updates, announcements and activities from our school community."/><div className="empty-state"><Newspaper size={38}/><h2>News and events will appear here</h2><p>Connect this page to your ASP.NET Core news/events API when that module is ready.</p><CalendarDays size={20}/></div></main>;
}
