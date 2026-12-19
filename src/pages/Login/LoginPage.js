
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { loginUser } from '../../features/auth/authService';
import {
  GraduationCap,
  UserRound,
  Bell,
  BookOpen,
  Mail,
  LockKeyhole,
  LogIn,
  Eye,
  EyeOff
} from 'lucide-react';

const schoolImage = `${process.env.PUBLIC_URL}/Images/School_student_image.jpg`;

export default function LoginPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

    setMessage('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.email || !formData.password) {
      setMessage('Please enter your email and password.');
      return;
    }
    setSubmitting(true);
    setMessage('Signing in...');
    try {
      const result = await loginUser({ email: formData.email, password: formData.password });
      if (result?.isSuccess) {
        navigate('/', { state: { notification: 'Login successful! Welcome back.' } });
      } else {
        setMessage(result?.message || 'Login failed.');
      }
    } catch (error) {
      setMessage(error.response?.data?.message || error.message || 'Unable to connect to the login API.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleForgotPassword = (e) => {
    e.preventDefault();
    setMessage('Password recovery will be available soon.');
  };

  return (
    <section className="register-page">
      <div className="login-wrapper">

        {/* LEFT SIDE - SCHOOL IMAGE */}
        <div
          className="register-visual"
          style={{
            backgroundImage: `
              linear-gradient(
                90deg,
                #064e3bef 0%,
                #064e3bce 55%,
                #064e3b45 100%
              ),
              url("${schoolImage}")
            `
          }}
        >
          <div className="register-visual-overlay"></div>

          <div className="register-visual-content">
            <GraduationCap
              size={48}
              className="register-main-icon"
            />

            <h1>
              Welcome Back
              <br />
              to NBS
            </h1>

            <div className="register-gold-line"></div>

            <p>
              Login to your account and stay connected
              with your school activities, admissions,
              academic resources and updates.
            </p>

            <div className="register-benefits">
              <div className="register-benefit">
                <span><UserRound size={21} /></span>
                <strong>Manage Your Profile</strong>
              </div>

              <div className="register-benefit">
                <span><Bell size={21} /></span>
                <strong>Get School Updates</strong>
              </div>

              <div className="register-benefit">
                <span><BookOpen size={21} /></span>
                <strong>Access Academic Information</strong>
              </div>
            </div>

            <div className="register-visual-footer">
              <span>NBS JUNIOR HIGH SCHOOL</span>
              <span>Learn • Grow • Succeed</span>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE - LOGIN FORM */}
        <div className="register-form-panel login-form-panel">

          <div className="register-heading-icon">
            <LogIn size={28} />
          </div>

          <h2>Welcome Back</h2>

          <div className="register-title-line"></div>

          <p className="register-subtitle">
            Login to continue with NBS
          </p>

          <form onSubmit={handleSubmit} className="login-form">

            {/* EMAIL */}
            <div className="register-field">
              <label>
                Email Address <span>*</span>
              </label>

              <div className="register-input-wrap">
                <Mail size={19} />

                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email address"
                  value={formData.email}
                  onChange={handleChange}
                  autoComplete="email"
                  required
                />
              </div>
            </div>

            {/* PASSWORD */}
            <div className="register-field">
              <label>
                Password <span>*</span>
              </label>

              <div className="register-input-wrap">
                <LockKeyhole size={19} />

                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  autoComplete="current-password"
                  required
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
            </div>

            {/* REMEMBER ME AND FORGOT PASSWORD */}
            <div className="login-options">
              <label className="remember-option">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                <span>Remember Me</span>
              </label>

              <a href="#forgot-password" onClick={handleForgotPassword}>
                Forgot Password?
              </a>
            </div>

            {/* MESSAGE */}
            {message && (
              <p className="login-message" role="status">
                {message}
              </p>
            )}

            {/* LOGIN BUTTON */}
            <button type="submit" className="register-submit-btn" disabled={submitting}>
              <LogIn size={20} />
              {submitting ? "Signing in..." : "Login to Account"}
            </button>

          </form>

          <div className="register-login-link">
            Don't have an account?
            <Link to="/register">Register Here</Link>
          </div>

        </div>
      </div>
    </section>
  );
}
