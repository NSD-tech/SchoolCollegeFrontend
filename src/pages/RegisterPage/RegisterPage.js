
import React, { useState } from 'react';
import { registerUser } from '../../features/auth/authService';
import { useNotification } from '../../components/common/NotificationProvider';
import { Link, useNavigate } from 'react-router-dom';
import {
  GraduationCap,
  UserRound,
  UserRoundPlus,
  Mail,
  Phone,
  LockKeyhole,
  Bell,
  BookOpen
} from 'lucide-react';

const schoolImage = `${process.env.PUBLIC_URL}/Images/School_student_image.jpg`;

export default function RegisterPage() {
  const notify = useNotification();
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    mobile: '',
    password: '',
    confirmPassword: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      notify('Passwords do not match.', 'error');
      return;
    }
    setSubmitting(true);
    notify('Creating your account...', 'info');
    try {
      const result = await registerUser({
        firstName: formData.firstName,
        lastName: formData.lastName || null,
        email: formData.email,
        mobile: formData.mobile,
        password: formData.password,
      });
      if (!result?.isSuccess) {
        notify(result?.message || 'Registration failed.', 'error');
        return;
      }
      notify(result.message || 'Account created successfully. Please log in.', 'success');
      setFormData({ firstName: '', lastName: '', email: '', mobile: '', password: '', confirmPassword: '' });
      navigate('/login');
    } catch (error) {
      notify(error.response?.data?.message || error.message || 'Unable to connect to the registration API.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="register-page">
      <div className="register-wrapper">

        {/* LEFT SIDE */}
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
>          <div className="register-visual-overlay"></div>

          <div className="register-visual-content">
            <GraduationCap size={48} className="register-main-icon" />

            <h1>
              Join the
              <br />
              NBS Family
            </h1>

            <div className="register-gold-line"></div>

            <p>
              Create your account to access admissions,
              updates, academic resources and more.
            </p>

            <div className="register-benefits">
              <div className="register-benefit">
                <span><UserRound size={21} /></span>
                <strong>Apply for Admissions</strong>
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

        {/* RIGHT SIDE */}
        <div className="register-form-panel">
          <div className="register-heading-icon">
            <UserRoundPlus size={28} />
          </div>

          <h2>Create Account</h2>
          <div className="register-title-line"></div>

          <p className="register-subtitle">
            Register to get started with NBS
          </p>

          <form onSubmit={handleSubmit} className="register-form">

            <div className="register-field">
              <label>First Name <span>*</span></label>
              <div className="register-input-wrap">
                <UserRound size={19} />
                <input
                  type="text"
                  name="firstName"
                  placeholder="Enter first name"
                  value={formData.firstName}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="register-field">
              <label>Last Name</label>
              <div className="register-input-wrap">
                <UserRound size={19} />
                <input
                  type="text"
                  name="lastName"
                  placeholder="Enter last name"
                  value={formData.lastName}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="register-field">
              <label>Email Address <span>*</span></label>
              <div className="register-input-wrap">
                <Mail size={19} />
                <input
                  type="email"
                  name="email"
                  placeholder="Enter email address"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="register-field">
              <label>Mobile Number <span>*</span></label>
              <div className="register-input-wrap">
                <Phone size={19} />
                <input
                  type="tel"
                  name="mobile"
                  placeholder="Enter mobile number"
                  value={formData.mobile}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="register-field">
              <label>Password <span>*</span></label>
              <div className="register-input-wrap">
                <LockKeyhole size={19} />
                <input
                  type="password"
                  name="password"
                  placeholder="Enter password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="register-field">
              <label>Confirm Password <span>*</span></label>
              <div className="register-input-wrap">
                <LockKeyhole size={19} />
                <input
                  type="password"
                  name="confirmPassword"
                  placeholder="Confirm password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <button type="submit" className="register-submit-btn" disabled={submitting}>
              <UserRoundPlus size={20} />
              {submitting ? "Creating account..." : "Create Account"}
            </button>


          </form>

          <div className="register-login-link">
            Already have an account?
            <Link to="/login">Login Here</Link>
          </div>
        </div>

      </div>
    </section>
  );
}
