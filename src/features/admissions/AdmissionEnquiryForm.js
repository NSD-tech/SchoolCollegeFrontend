import React, { useState } from 'react';
import { submitAdmissionEnquiry } from './admissionService';
import { validateAdmissionForm } from './admissionValidation';
import useFormStatus from '../../hooks/useFormStatus';

const initialValues = { studentName: '', parentName: '', email: '', mobile: '', course: '', session: '2026-27', message: '', consent: false };

export default function AdmissionEnquiryForm() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const { status, setStatus } = useFormStatus();
  function update(event) {
    const { name, value, type, checked } = event.target;
    setValues(current => ({ ...current, [name]: type === 'checkbox' ? checked : value }));
  }
  async function handleSubmit(event) {
    event.preventDefault();
    const validationErrors = validateAdmissionForm(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length) return;
    setSubmitting(true);
    setStatus({ type: 'info', message: 'Submitting enquiry...' });
    try {
      await submitAdmissionEnquiry(values);
      setStatus({ type: 'success', message: 'Thank you! Your enquiry has been submitted.' });
      setValues(initialValues);
    } catch {
      setStatus({ type: 'error', message: 'Could not submit. Check that the backend is running and try again.' });
    } finally { setSubmitting(false); }
  }
  return <form className="enquiry-form" onSubmit={handleSubmit} noValidate>
    <div><input name="studentName" placeholder="Student name" value={values.studentName} onChange={update} aria-invalid={!!errors.studentName} required />{errors.studentName && <small className="field-error">{errors.studentName}</small>}</div>
    <div><input name="parentName" placeholder="Parent / Guardian name" value={values.parentName} onChange={update} aria-invalid={!!errors.parentName} required />{errors.parentName && <small className="field-error">{errors.parentName}</small>}</div>
    <div><input name="email" type="email" placeholder="Email address" value={values.email} onChange={update} aria-invalid={!!errors.email} required />{errors.email && <small className="field-error">{errors.email}</small>}</div>
    <div><input name="mobile" type="tel" placeholder="Mobile number" value={values.mobile} onChange={update} aria-invalid={!!errors.mobile} required />{errors.mobile && <small className="field-error">{errors.mobile}</small>}</div>
    <div><input name="course" placeholder="Class / Course interested in" value={values.course} onChange={update} aria-invalid={!!errors.course} required />{errors.course && <small className="field-error">{errors.course}</small>}</div>
    <select name="session" value={values.session} onChange={update}><option value="2026-27">2026–27</option><option value="2027-28">2027–28</option></select>
    <textarea name="message" rows="3" placeholder="Message (optional)" value={values.message} onChange={update} />
    <div className="consent-wrap"><label className="consent"><input type="checkbox" name="consent" checked={values.consent} onChange={update} /> I agree to be contacted about this enquiry.</label>{errors.consent && <small className="field-error">{errors.consent}</small>}</div>
    <button className="btn btn-green" type="submit" disabled={submitting}>{submitting ? 'Submitting...' : 'Submit Enquiry'}</button>
    {status.message && <p className={`form-status ${status.type}`} role="status">{status.message}</p>}
  </form>;
}
