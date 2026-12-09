
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiRequest } from '../utils/api';

function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');

  useEffect(() => {
    apiRequest('/jobs')
      .then((data) => setJobs(data))
      .catch((err) => setError(err.message));
  }, []);

  const filteredJobs = jobs.filter((job) => {
    const searchText = search.toLowerCase();

    return (
      job.title?.toLowerCase().includes(searchText) ||
      job.location?.toLowerCase().includes(searchText) ||
      job.description?.toLowerCase().includes(searchText) ||
      job.requiredSkills?.some((skill) =>
        skill.toLowerCase().includes(searchText)
      )
    );
  });

  return (
    <section className="jobs-page">

      {/* PAGE HEADER */}

      <div className="jobs-header">
        <div>
          <span className="jobs-eyebrow">CAREER OPPORTUNITIES</span>
          <h1>Find your next <span>opportunity.</span></h1>
          <p>
            Discover opportunities where your skills matter more than
            your identity.
          </p>
        </div>

        <div className="jobs-header-decoration">
          <div className="jobs-decoration-icon">✦</div>
        </div>
      </div>

      {/* STATISTICS */}

      <div className="jobs-stats">
        <div className="jobs-stat-card">
          <div className="jobs-stat-icon">⌕</div>
          <div>
            <strong>{jobs.length}</strong>
            <span>Open opportunities</span>
          </div>
        </div>

        <div className="jobs-stat-card">
          <div className="jobs-stat-icon purple">✓</div>
          <div>
            <strong>Skills first</strong>
            <span>Fair recruitment</span>
          </div>
        </div>
      </div>

      {/* SEARCH */}

      <div className="jobs-search-section">
        <div className="jobs-section-heading">
          <div>
            <span className="jobs-eyebrow">EXPLORE</span>
            <h2>Available positions</h2>
          </div>
          <span className="jobs-result-count">
            {filteredJobs.length} {filteredJobs.length === 1 ? 'result' : 'results'}
          </span>
        </div>

        <div className="jobs-search-box">
          <span className="jobs-search-icon">⌕</span>
          <input
            type="text"
            placeholder="Search by job title, location, description or skill..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {search && (
            <button
              type="button"
              className="jobs-clear-search"
              onClick={() => setSearch('')}
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {/* JOB LISTINGS */}

      {error && (
        <div className="jobs-error">
          <strong>Unable to load jobs</strong>
          <p>{error}</p>
        </div>
      )}

      {!error && jobs.length === 0 && (
        <div className="jobs-empty">
          <div className="jobs-empty-icon">⌕</div>
          <h3>No open positions yet</h3>
          <p>New opportunities will appear here when companies publish jobs.</p>
        </div>
      )}

      {!error && jobs.length > 0 && filteredJobs.length === 0 && (
        <div className="jobs-empty">
          <div className="jobs-empty-icon">⌕</div>
          <h3>No matching jobs found</h3>
          <p>Try another search term to discover more opportunities.</p>
          <button
            type="button"
            className="jobs-reset-button"
            onClick={() => setSearch('')}
          >
            Clear search
          </button>
        </div>
      )}

      <div className="jobs-list">
        {filteredJobs.map((job) => (
          <article key={job._id} className="job-card">

            <div className="job-card-top">
              <div className="job-company-icon">
                {job.title?.charAt(0).toUpperCase() || 'J'}
              </div>

              <div className="job-card-title">
                <h3>{job.title}</h3>
                <span>Open opportunity</span>
              </div>

              <span className="job-open-badge">
                <span></span> Open
              </span>
            </div>

            <div className="job-location">
              <span>⌖</span>
              {job.location}
            </div>

            <p className="job-description">
              {job.description}
            </p>

            <div className="job-skills-section">
              <span className="job-skills-label">REQUIRED SKILLS</span>

              <div className="job-skills">
                {job.requiredSkills?.map((skill, index) => (
                  <span key={index}>{skill}</span>
                ))}
              </div>
            </div>

            <div className="job-card-footer">
              <div className="job-anonymous-note">
                <span>✦</span>
                Skills-first recruitment
              </div>

              <Link
                to={`/jobs/${job._id}/apply`}
                className="job-apply-button"
              >
                Apply now <span>→</span>
              </Link>
            </div>

          </article>
        ))}
      </div>

      <div className="jobs-footer-note">
        <span>✦</span>
        Your skills deserve to be seen. Your identity deserves protection.
      </div>

    </section>
  );
}

export default Jobs;
