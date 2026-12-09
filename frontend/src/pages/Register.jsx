
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { apiRequest, saveLogin } from '../utils/api';

function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('applicant');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const data = await apiRequest('/auth/register', 'POST', {
        name,
        email,
        password,
        role
      });

      saveLogin(data);
      navigate(data.user.role === 'company' ? '/my-jobs' : '/jobs');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="auth-page register-page">

      {/* Left Branding Panel */}
      <section className="auth-brand-panel register-brand-panel">
        <Link to="/" className="auth-brand-logo">
          Blind Hire<span>.</span>
        </Link>

        <div className="auth-brand-content">
          <span className="auth-label">
            YOUR NEXT CHAPTER STARTS HERE
          </span>

          <h1>
            Be seen for
            <br />
            what you
            <br />
            <span>can do.</span>
          </h1>

          <p>
            Join a recruitment community that puts
            skills, qualifications, and potential first.
          </p>

          <div className="register-benefits">
            <div>
              <span>✓</span> Fairer recruitment experience
            </div>
            <div>
              <span>✓</span> Skills-focused opportunities
            </div>
            <div>
              <span>✓</span> A platform built around potential
            </div>
          </div>
        </div>

        <div className="auth-brand-footer">
          Hiring based on skills, not names.
        </div>
      </section>

      {/* Right Registration Panel */}
      <section className="auth-form-panel register-form-panel">
        <div className="auth-form-wrapper">

          <div className="auth-mobile-logo">
            <Link to="/">Blind Hire<span>.</span></Link>
          </div>

          <span className="auth-form-label">GET STARTED</span>

          <h2>Create your account</h2>

          <p className="auth-subtitle">
            Join Blind Hire and discover a better way to connect.
          </p>

          <form onSubmit={handleSubmit} className="auth-form">

            <div className="auth-input-group">
              <label htmlFor="register-name">Full name</label>
              <input
                id="register-name"
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="auth-input-group">
              <label htmlFor="register-email">Email address</label>
              <input
                id="register-email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="auth-input-group">
              <label htmlFor="register-password">Password</label>
              <input
                id="register-password"
                type="password"
                placeholder="Create a password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            {/* Role Selection */}
            <div className="auth-input-group">
              <label>I want to join as a</label>

              <div className="role-selection">

                <button
                  type="button"
                  className={`role-option ${role === 'applicant' ? 'active' : ''}`}
                  onClick={() => setRole('applicant')}
                >
                  <span className="role-icon">✦</span>
                  <strong>Applicant</strong>
                  <small>Find opportunities</small>
                  <span className="role-radio">
                    {role === 'applicant' ? '✓' : ''}
                  </span>
                </button>

                <button
                  type="button"
                  className={`role-option ${role === 'company' ? 'active' : ''}`}
                  onClick={() => setRole('company')}
                >
                  <span className="role-icon">◈</span>
                  <strong>Company</strong>
                  <small>Discover talent</small>
                  <span className="role-radio">
                    {role === 'company' ? '✓' : ''}
                  </span>
                </button>

              </div>
            </div>

            {error && (
              <p className="error auth-error">{error}</p>
            )}

            <button type="submit" className="auth-submit-button">
              Create account <span>→</span>
            </button>

          </form>

          <p className="auth-switch">
            Already have an account?
            <Link to="/login"> Log in</Link>
          </p>

          <div className="auth-bottom-note">
            Your skills deserve to be seen.
          </div>

        </div>
      </section>

    </div>
  );
}

export default Register;
