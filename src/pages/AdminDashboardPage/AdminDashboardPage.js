import React, { useCallback, useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { CalendarDays, ImagePlus, Pencil, Plus, RefreshCw, Trash2, X } from 'lucide-react';
import PageIntro from '../../components/common/PageIntro';
import { useNotification } from '../../components/common/NotificationProvider';
import { logoutUser } from '../../features/auth/authService';
import {
  createNewsEvent, deleteNewsEvent, getAdminNewsEvents,
  updateNewsEvent, uploadNewsEventImage,
} from '../../features/news/newsService';

const emptyForm = {
  id: '', title: '', description: '', category: 'News', imagePath: '',
  eventDate: '', endDate: '', venue: '', organizedBy: '',
  isPublished: false, isFeatured: false, isActive: true,
};
const apiOrigin = (process.env.REACT_APP_API_BASE_URL || 'https://localhost:7212/api').replace(/\/api\/?$/, '');

function getUser() {
  try { return JSON.parse(localStorage.getItem('user') || 'null'); }
  catch { return null; }
}
function dateForInput(value) {
  if (!value) return '';
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? '' : date.toISOString().slice(0, 10);
}

export default function AdminDashboardPage() {
  const notify = useNotification();
  const user = getUser();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [preview, setPreview] = useState('');

  const loadItems = useCallback(async () => {
    setLoading(true);
    try { setItems(await getAdminNewsEvents()); }
    catch (error) { notify(error.response?.data?.message || 'Could not load news/events.', 'error'); }
    finally { setLoading(false); }
  }, [notify]);

  useEffect(() => { if (user?.role?.toLowerCase() === 'admin') loadItems(); }, [loadItems, user?.role]);

  const change = (event) => {
    const { name, value, type, checked } = event.target;
    setForm((current) => ({ ...current, [name]: type === 'checkbox' ? checked : value }));
  };

  const chooseImage = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      notify('Choose a JPG, PNG or WEBP image.', 'error');
      event.target.value = '';
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      notify('Image must be 5 MB or smaller.', 'error');
      event.target.value = '';
      return;
    }
    setPreview(URL.createObjectURL(file));
    setUploading(true);
    try {
      const result = await uploadNewsEventImage(file);
      setForm((current) => ({ ...current, imagePath: result.imagePath }));
      notify('Image uploaded successfully.', 'success');
    } catch (error) {
      setPreview('');
      notify(error.response?.data?.message || 'Image upload failed.', 'error');
    } finally {
      setUploading(false);
      event.target.value = '';
    }
  };

  const editItem = (item) => {
    setForm({
      id: item.id || item.Id,
      title: item.title || item.Title || '',
      description: item.description || item.Description || '',
      category: item.category || item.Category || '',
      imagePath: item.imagePath || item.ImagePath || '',
      eventDate: dateForInput(item.eventDate || item.EventDate),
      endDate: dateForInput(item.endDate || item.EndDate),
      venue: item.venue || item.Venue || '',
      organizedBy: item.organizedBy || item.OrganizedBy || '',
      isPublished: item.isPublished ?? item.IsPublished ?? false,
      isFeatured: item.isFeatured ?? item.IsFeatured ?? false,
      isActive: item.isActive ?? item.IsActive ?? true,
    });
    setPreview('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resetForm = () => { setForm(emptyForm); setPreview(''); };

  const submit = async (event) => {
    event.preventDefault();
    if (!form.title.trim() || !form.description.trim() || !form.eventDate) {
      notify('Title, description and event date are required.', 'error');
      return;
    }
    if (uploading) {
      notify('Please wait until image upload finishes.', 'info');
      return;
    }
    setSaving(true);
    const payload = {
      ...(form.id ? { id: form.id } : {}),
      title: form.title.trim(), description: form.description.trim(),
      category: form.category || null, imagePath: form.imagePath || null,
      eventDate: new Date(`${form.eventDate}T00:00:00.000Z`).toISOString(),
      endDate: form.endDate ? new Date(`${form.endDate}T00:00:00.000Z`).toISOString() : null,
      venue: form.venue || null, organizedBy: form.organizedBy || null,
      isPublished: form.isPublished, isFeatured: form.isFeatured, isActive: form.isActive,
    };
    try {
      const result = form.id ? await updateNewsEvent(payload) : await createNewsEvent(payload);
      if (result?.isSuccess === false) throw new Error(result.message || 'Save failed.');
      notify(form.id ? 'News/Event updated successfully.' : 'News/Event created successfully.', 'success');
      resetForm();
      await loadItems();
    } catch (error) {
      notify(error.response?.data?.message || error.message || 'Could not save news/event.', 'error');
    } finally { setSaving(false); }
  };

  const removeItem = async (item) => {
    const id = item.id || item.Id;
    if (!window.confirm(`Delete "${item.title || item.Title}"? This cannot be undone.`)) return;
    try {
      await deleteNewsEvent(id);
      notify('News/Event deleted successfully.', 'success');
      await loadItems();
      if (form.id === id) resetForm();
    } catch (error) {
      notify(error.response?.data?.message || 'Could not delete news/event.', 'error');
    }
  };

  const togglePublish = async (item) => {
    const id = item.id || item.Id;
    const payload = {
      id, title: item.title || item.Title, description: item.description || item.Description,
      category: item.category || item.Category || null, imagePath: item.imagePath || item.ImagePath || null,
      eventDate: item.eventDate || item.EventDate, endDate: item.endDate || item.EndDate || null,
      venue: item.venue || item.Venue || null, organizedBy: item.organizedBy || item.OrganizedBy || null,
      isPublished: !(item.isPublished ?? item.IsPublished),
      isFeatured: item.isFeatured ?? item.IsFeatured ?? false,
      isActive: item.isActive ?? item.IsActive ?? true,
    };
    try {
      await updateNewsEvent(payload);
      notify(payload.isPublished ? 'Event published.' : 'Event unpublished.', 'success');
      await loadItems();
    } catch (error) {
      notify(error.response?.data?.message || 'Could not update publish status.', 'error');
    }
  };

  if (!user || user.role?.toLowerCase() !== 'admin') return <Navigate to="/admin/login" replace />;

  return (
    <main className="container content-page admin-news-page">
      <div className="admin-news-heading">
        <PageIntro title="News & Events Management" description="Create announcements, upload event photos, and control what visitors can see." />
        <button className="btn btn-light" onClick={() => { logoutUser(); window.location.href = '/admin/login'; }}>Log out</button>
      </div>

      <section className="admin-news-editor">
        <div className="admin-news-section-heading">
          <h2>{form.id ? 'Edit News / Event' : 'Add News / Event'}</h2>
          {form.id && <button type="button" className="btn btn-light" onClick={resetForm}><X size={15} /> Cancel edit</button>}
        </div>
        <form className="admin-news-form" onSubmit={submit}>
          <label>Title *<input name="title" value={form.title} onChange={change} maxLength="200" required /></label>
          <label>Category<input name="category" value={form.category} onChange={change} maxLength="100" placeholder="News, Sports, Cultural..." /></label>
          <label className="admin-news-wide">Description *<textarea name="description" value={form.description} onChange={change} rows="4" maxLength="2000" required /></label>
          <label>Event date *<input type="date" name="eventDate" value={form.eventDate} onChange={change} required /></label>
          <label>End date<input type="date" name="endDate" value={form.endDate} onChange={change} /></label>
          <label>Venue<input name="venue" value={form.venue} onChange={change} maxLength="200" /></label>
          <label>Organized by<input name="organizedBy" value={form.organizedBy} onChange={change} maxLength="100" /></label>
          <div className="admin-news-wide admin-image-upload">
            <span className="admin-field-label">Event photo (JPG, PNG or WEBP, max 5 MB)</span>
            {(preview || form.imagePath) && <img src={preview || `${apiOrigin}${form.imagePath}`} alt="Selected event preview" />}
            <label className="btn btn-light admin-file-button"><ImagePlus size={16} /> {uploading ? 'Uploading...' : 'Choose and upload photo'}<input type="file" accept="image/jpeg,image/png,image/webp" onChange={chooseImage} disabled={uploading} /></label>
            {form.imagePath && <small>Photo uploaded and ready to save.</small>}
          </div>
          <div className="admin-news-flags admin-news-wide">
            <label><input type="checkbox" name="isPublished" checked={form.isPublished} onChange={change} /> Published</label>
            <label><input type="checkbox" name="isFeatured" checked={form.isFeatured} onChange={change} /> Featured</label>
            <label><input type="checkbox" name="isActive" checked={form.isActive} onChange={change} /> Active</label>
          </div>
          <div className="admin-news-actions admin-news-wide">
            <button className="btn btn-green" type="submit" disabled={saving || uploading}><Plus size={16} /> {saving ? 'Saving...' : form.id ? 'Update Event' : 'Save Event'}</button>
            <button className="btn btn-light" type="button" onClick={resetForm}>Clear form</button>
          </div>
        </form>
      </section>

      <section className="admin-news-list">
        <div className="admin-news-section-heading">
          <h2>Existing News & Events</h2>
          <button className="btn btn-light" onClick={loadItems} disabled={loading}><RefreshCw size={15} /> Refresh</button>
        </div>
        {loading ? <p>Loading events...</p> : items.length === 0 ? <div className="empty-state">No news or events have been created yet.</div> : (
          <div className="admin-news-table-wrap">
            <table className="admin-news-table">
              <thead><tr><th>Event</th><th>Date</th><th>Status</th><th>Actions</th></tr></thead>
              <tbody>{items.map((item) => {
                const id = item.id || item.Id;
                const published = item.isPublished ?? item.IsPublished;
                return <tr key={id}>
                  <td><strong>{item.title || item.Title}</strong><small>{item.category || item.Category || 'General'}</small></td>
                  <td><CalendarDays size={14} /> {dateForInput(item.eventDate || item.EventDate) || '—'}</td>
                  <td><span className={published ? 'admin-status published' : 'admin-status draft'}>{published ? 'Published' : 'Draft'}</span></td>
                  <td className="admin-row-actions">
                    <button title="Edit" onClick={() => editItem(item)}><Pencil size={16} /></button>
                    <button title={published ? 'Unpublish' : 'Publish'} onClick={() => togglePublish(item)}>{published ? 'Unpublish' : 'Publish'}</button>
                    <button title="Delete" onClick={() => removeItem(item)}><Trash2 size={16} /></button>
                  </td>
                </tr>;
              })}</tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  );
}
