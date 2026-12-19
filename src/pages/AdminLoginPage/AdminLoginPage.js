import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LockKeyhole, LogIn, Mail } from 'lucide-react';
import PageIntro from '../../components/common/PageIntro';
import { useNotification } from '../../components/common/NotificationProvider';
import { loginUser, logoutUser } from '../../features/auth/authService';

export default function AdminLoginPage() {
  const navigate = useNavigate();
  const notify = useNotification();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    try {
      const result = await loginUser({ email, password });
      if (!result?.isSuccess) {
        notify(result?.message || 'Login failed.', 'error');
        return;
      }
      if ((result.role || '').toLowerCase() !== 'admin') {
        logoutUser();
        notify('This account does not have administrator access.', 'error');
        return;
      }
      notify('Administrator login successful.', 'success');
      navigate('/admin/dashboard', { replace: true });
    } catch (error) {
      notify(error.response?.data?.message || error.message || 'Unable to sign in.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="container content-page admin-login-page">
      <PageIntro title="Administrator Login" description="Sign in with an account that has the Admin role to manage school news and events." />
      <form className="admin-login-form" onSubmit={submit}>
        <label>Email address<div><Mail size={17} /><input type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="username" required /></div></label>
        <label>Password<div><LockKeyhole size={17} /><input type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" required /></div></label>
        <button className="btn btn-green" type="submit" disabled={submitting}><LogIn size={16} /> {submitting ? 'Signing in...' : 'Admin Sign In'}</button>
      </form>
      <p className="admin-login-back"><Link to="/login">Return to student login</Link></p>
    </main>
  );
}
