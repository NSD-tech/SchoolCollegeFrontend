import React, { useEffect, useState } from 'react';
import { CalendarDays, MapPin, Newspaper } from 'lucide-react';
import PageIntro from '../../components/common/PageIntro';
import { getNewsEvents } from '../../features/news/newsService';
import { useNotification } from '../../components/common/NotificationProvider';

const apiOrigin = (process.env.REACT_APP_API_BASE_URL || 'https://localhost:7212/api').replace(/\\/api\\/?$/, '');

function formatDate(value) {
  if (!value) return 'Date to be announced';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return 'Date to be announced';
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
}

export default function NewsEventsPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadFailed, setLoadFailed] = useState(false);
  const notify = useNotification();

  useEffect(() => {
    let active = true;
    async function loadNews() {
      setLoading(true);
      setLoadFailed(false);
      try {
        const result = await getNewsEvents();
        if (active) setItems(result);
      } catch (error) {
        if (active) {
          setLoadFailed(true);
          notify(error.response?.data?.message || 'Unable to load news and events. Please try again.', 'error');
        }
      } finally {
        if (active) setLoading(false);
      }
    }
    loadNews();
    return () => { active = false; };
  }, [notify]);

  return (
    <main className="container content-page">
      <PageIntro title="News & Events" description="Updates, announcements and activities from our school community." />
      {loading ? (
        <div className="empty-state" role="status">Loading news and events...</div>
      ) : loadFailed ? (
        <div className="empty-state">
          <Newspaper size={38} />
          <h2>News and events could not be loaded</h2>
          <p>Please check the backend connection and try again.</p>
        </div>
      ) : items.length === 0 ? (
        <div className="empty-state">
          <Newspaper size={38} />
          <h2>No published news or events yet</h2>
          <p>Published school announcements and upcoming events will appear here.</p>
          <CalendarDays size={20} />
        </div>
      ) : (
        <section className="news-events-grid" aria-label="School news and events">
          {items.map((item) => (
            <article className="news-event-card" key={item.id || item.Id || item.title || item.Title}>
              {item.imagePath || item.ImagePath ? (
                <img className="news-event-image" src={String(item.imagePath || item.ImagePath).startsWith('http') ? (item.imagePath || item.ImagePath) : `${apiOrigin}${item.imagePath || item.ImagePath}`} alt={item.title || item.Title || 'School event'} />
              ) : (
                <div className="news-event-image news-event-image-placeholder"><Newspaper size={34} /></div>
              )}
              <div className="news-event-content">
                {(item.category || item.Category) && <span className="news-event-category">{item.category || item.Category}</span>}
                <h2>{item.title || item.Title}</h2>
                <p>{item.description || item.Description}</p>
                <div className="news-event-meta">
                  <span><CalendarDays size={15} /> {formatDate(item.eventDate || item.EventDate)}</span>
                  {(item.venue || item.Venue) && <span><MapPin size={15} /> {item.venue || item.Venue}</span>}
                </div>
              </div>
            </article>
          ))}
        </section>
      )}
    </main>
  );
}
