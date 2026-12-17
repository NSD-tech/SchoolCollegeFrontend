import React, { useState } from 'react';
import PageIntro from '../../components/common/PageIntro';
import { submitContactMessage } from '../../features/contact/contactService';
import siteConfig from '../../utils/siteConfig';

export default function ContactPage() {
  const [status, setStatus] = useState('');
  const [sending, setSending] = useState(false);
  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setSending(true); setStatus('Sending message...');
    try {
      await submitContactMessage({ name: data.get('name'), email: data.get('email'), phone: data.get('phone'), subject: data.get('subject'), message: data.get('message') });
      form.reset(); setStatus('Your message has been sent.');
    } catch { setStatus('Could not send your message. Please check the API connection.'); }
    finally { setSending(false); }
  }
  return <main className="container content-page"><PageIntro title="Contact Us" description="Contact our team for information about programmes, campus visits and admissions."/><div className="contact-layout"><div className="contact-details"><h2>Get in touch</h2><p>{siteConfig.address}</p><p>{siteConfig.phone}</p><p>{siteConfig.email}</p><p>Monday–Saturday, 8:00 AM–4:00 PM</p></div><form className="enquiry-form contact-form" onSubmit={handleSubmit}><input name="name" required placeholder="Your name"/><input name="email" type="email" required placeholder="Email address"/><input name="phone" placeholder="Phone number"/><input name="subject" required placeholder="Subject"/><textarea name="message" rows="4" required placeholder="Your message"/><button className="btn btn-green" disabled={sending}>{sending ? 'Sending...' : 'Send Message'}</button>{status && <p role="status" className="form-status">{status}</p>}</form></div></main>;
}
