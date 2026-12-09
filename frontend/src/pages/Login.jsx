
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { apiRequest, saveLogin } from '../utils/api';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const data = await apiRequest('/auth/login', 'POST', {
        email,
        password
      });

      saveLogin(data);
      navigate(data.user.role === 'company' ? '/my-jobs' : '/jobs');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="auth-page">

      {/* Left Branding Panel */}
      <section className="auth-brand-panel">
        <Link to="/" className="auth-brand-logo">
          Blind Hire<span>.</span>
        </Link>

        <div className="auth-brand-content">
          <span className="auth-label">
            THE FUTURE OF RECRUITMENT
          </span>

          <h1>
            Your talent.
            <br />
            Your future.
            <br />
            <span>Without bias.</span>
          </h1>

          <p>
            A smarter recruitment experience where
            skills matter more than names.
          </p>

          <div className="auth-brand-decoration">
            <div className="decoration-circle circle-one"></div>
            <div className="decoration-circle circle-two"></div>
            <div className="decoration-circle circle-three"></div>
            <div className="decoration-center">BH</div>
          </div>
        </div>

        <div className="auth-brand-footer">
          Hiring based on skills, not names.
        </div>
      </section>

      {/* Right Login Panel */}
      <section className="auth-form-panel">
        <div className="auth-form-wrapper">

          <div className="auth-mobile-logo">
            <Link to="/">Blind Hire<span>.</span></Link>
          </div>

          <span className="auth-form-label">WELCOME BACK</span>

          <h2>Welcome back!</h2>

          <p className="auth-subtitle">
            Log in to continue your journey with Blind Hire.
          </p>

          <form onSubmit={handleSubmit} className="auth-form">

            <div className="auth-input-group">
              <label htmlFor="login-email">Email address</label>
              <input
                id="login-email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="auth-input-group">
              <label htmlFor="login-password">Password</label>
              <input
                id="login-password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            {error && (
              <p className="error auth-error">{error}</p>
            )}

            <button type="submit" className="auth-submit-button">
              Log in <span>→</span>
            </button>

          </form>

          <p className="auth-switch">
            Don't have an account?
            <Link to="/register"> Create one</Link>
          </p>

          <div className="auth-bottom-note">
            Your skills deserve to be seen.
          </div>

        </div>
      </section>

    </div>
  );
}

export default Login;
