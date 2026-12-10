
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="home-page">

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <p id="project-name" className="hero-label">Blind Hire</p>
          <span className="hero-label">
            THE FUTURE OF FAIR RECRUITMENT
          </span>

          <h1>
            Great talent.
            <br />
            <span>Zero bias.</span>
          </h1>

          <p className="hero-description">
            Your skills should speak louder than your name.
            Blind Hire connects talented people with companies
            through a fairer, skills-first recruitment experience.
          </p>

          <div className="hero-buttons">
            <Link to="/register" className="primary-button">
              Get started <span>→</span>
            </Link>

            <Link to="/login" className="secondary-button">
              Log in
            </Link>
          </div>

          <div className="hero-note">
            <span className="status-dot"></span>
            A smarter way to discover talent
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-glow"></div>

          <div className="floating-card top-card">
            <span className="card-icon">✦</span>
            <div>
              <strong>Skills first</strong>
              <small>Focus on what matters</small>
            </div>
          </div>

          <div className="main-visual-card">
            <div className="visual-card-header">
              <span>BLIND HIRE</span>
              <span className="live-indicator">● LIVE</span>
            </div>

            <div className="profile-placeholder">
              <span>?</span>
            </div>

            <h3>Candidate #0248</h3>
            <p>Anonymous candidate profile</p>

            <div className="skill-heading">CORE SKILLS</div>

            <div className="skill-list">
              <span>Problem Solving</span>
              <span>Communication</span>
              <span>Data Analysis</span>
            </div>

            <div className="match-container">
              <div className="match-info">
                <span>Skills match</span>
                <strong>94%</strong>
              </div>
              <div className="match-bar">
                <div></div>
              </div>
            </div>

            <div className="anonymous-note">
              <span>◈</span> Identity protected during initial review
            </div>
          </div>

          <div className="floating-card bottom-card">
            <span className="success-icon">✓</span>
            <div>
              <strong>Fair opportunities</strong>
              <small>Talent without boundaries</small>
            </div>
          </div>
        </div>
      </section>

      {/* Value Proposition */}
      <section className="intro-section">
        <span className="section-label">WHY BLIND HIRE?</span>
        <h2>
          Look beyond the profile.
          <br />
          <span>Discover the potential.</span>
        </h2>
        <p>
          Traditional recruitment can be influenced by personal details.
          Blind Hire puts skills, qualifications, and experience at the
          center of the hiring process.
        </p>
      </section>

      {/* Features */}
      <section className="features-section">
        <div className="section-heading">
          <span className="section-label">WHAT MAKES US DIFFERENT</span>
          <h2>Recruitment, reimagined.</h2>
        </div>

        <div className="feature-grid">
          <article className="feature-card">
            <div className="feature-icon purple-icon">◈</div>
            <h3>Identity protection</h3>
            <p>
              Keep personal identity hidden during the initial
              application review so recruiters can focus on qualifications.
            </p>
          </article>

          <article className="feature-card">
            <div className="feature-icon blue-icon">✦</div>
            <h3>Skills-first hiring</h3>
            <p>
              Highlight the skills, experience, and abilities that
              make each candidate valuable.
            </p>
          </article>

          <article className="feature-card">
            <div className="feature-icon pink-icon">↗</div>
            <h3>Equal opportunities</h3>
            <p>
              Create a recruitment experience that encourages
              fairer consideration of every applicant.
            </p>
          </article>
        </div>
      </section>

      {/* How It Works */}
      <section className="steps-section">
        <div className="section-heading">
          <span className="section-label">SIMPLE BY DESIGN</span>
          <h2>How Blind Hire works.</h2>
        </div>

        <div className="steps-grid">
          <div className="step-item">
            <span className="step-number">01</span>
            <h3>Create your profile</h3>
            <p>
              Applicants and companies join the platform and
              create their accounts.
            </p>
          </div>

          <div className="step-item">
            <span className="step-number">02</span>
            <h3>Focus on qualifications</h3>
            <p>
              Applicants submit their skills and experience.
              Recruiters review anonymous applications.
            </p>
          </div>

          <div className="step-item">
            <span className="step-number">03</span>
            <h3>Discover the right match</h3>
            <p>
              Companies shortlist candidates based on their
              qualifications and move forward in recruitment.
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="final-cta">
        <span className="section-label">YOUR NEXT OPPORTUNITY STARTS HERE</span>
        <h2>
          Ready to change the
          <br />
          way hiring works?
        </h2>
        <p>Let talent take the spotlight.</p>
        <Link to="/register" className="primary-button cta-button">
          Join Blind Hire <span>→</span>
        </Link>
      </section>

      {/* Footer */}
      <footer className="home-footer">
        <Link to="/" className="footer-logo">Blind Hire.</Link>
        <p>Hiring based on skills, not names.</p>
        <span>© 2026 Blind Hire. All rights reserved.</span>
      </footer>

    </div>
  );
}

export default Home;
