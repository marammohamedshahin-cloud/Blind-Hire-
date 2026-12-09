
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiRequest } from '../utils/api';

function MyJobs() {
  const [jobs, setJobs] = useState([]);
  const [error, setError] = useState('');

  // Load the company's jobs once, when the page opens
  useEffect(() => {
    apiRequest('/jobs/mine')
      .then((data) => setJobs(data))
      .catch((err) => setError(err.message));
  }, []);

  const handleClose = async (jobId) => {
    try {
      await apiRequest(`/jobs/${jobId}/close`, 'PATCH');

      setJobs((currentJobs) =>
        currentJobs.map((job) =>
          job._id === jobId ? { ...job, status: 'closed' } : job
        )
      );
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (jobId) => {
    try {
      await apiRequest(`/jobs/${jobId}`, 'DELETE');

      setJobs((currentJobs) =>
        currentJobs.filter((job) => job._id !== jobId)
      );
    } catch (err) {
      setError(err.message);
    }
  };

  const openJobs = jobs.filter((job) => job.status === 'open').length;
  const closedJobs = jobs.filter((job) => job.status === 'closed').length;

  return (
    <section className="my-jobs-page">
      <div className="my-jobs-header">
        <div>
          <span className="my-jobs-eyebrow">RECRUITER WORKSPACE</span>
          <h1>Manage your opportunities.</h1>
          <p>
            Keep track of your job openings, review candidates,
            and manage your hiring process in one place.
          </p>
        </div>

        <Link to="/post-job" className="my-jobs-create-btn">
          <span>+</span> Post a new job
        </Link>
      </div>

      <div className="my-jobs-stats">
        <div className="my-jobs-stat-card">
          <div className="my-jobs-stat-icon total-icon">▤</div>
          <div>
            <span className="my-jobs-stat-label">Total jobs</span>
            <strong>{jobs.length}</strong>
            <span className="my-jobs-stat-description">
              All your posted opportunities
            </span>
          </div>
        </div>

        <div className="my-jobs-stat-card">
          <div className="my-jobs-stat-icon open-icon">↗</div>
          <div>
            <span className="my-jobs-stat-label">Open positions</span>
            <strong>{openJobs}</strong>
            <span className="my-jobs-stat-description">
              Currently accepting applications
            </span>
          </div>
        </div>

        <div className="my-jobs-stat-card">
          <div className="my-jobs-stat-icon closed-icon">✓</div>
          <div>
            <span className="my-jobs-stat-label">Closed positions</span>
            <strong>{closedJobs}</strong>
            <span className="my-jobs-stat-description">
              No longer accepting applications
            </span>
          </div>
        </div>
      </div>

      <div className="my-jobs-section-heading">
        <div>
          <h2>Your job listings</h2>
          <p>Manage and monitor your published opportunities.</p>
        </div>

        <span className="my-jobs-count">
          {jobs.length} {jobs.length === 1 ? 'position' : 'positions'}
        </span>
      </div>

      {error && (
        <div className="my-jobs-error">
          <span>!</span>
          {error}
        </div>
      )}

      {jobs.length === 0 ? (
        <div className="my-jobs-empty">
          <div className="my-jobs-empty-icon">▤</div>
          <h3>No job listings yet</h3>
          <p>
            Your next great hire starts with a job post.
            Create your first opportunity to get started.
          </p>
          <Link to="/post-job" className="my-jobs-create-btn">
            + Create your first job
          </Link>
        </div>
      ) : (
        <div className="my-jobs-list">
          {jobs.map((job) => (
            <article key={job._id} className="my-job-card">
              <div className="my-job-main">
                <div className="my-job-heading">
                  <div className="my-job-title-group">
                    <h3>{job.title}</h3>
                    <span
                      className={`my-job-status ${
                        job.status === 'open' ? 'status-open' : 'status-closed'
                      }`}
                    >
                      <span className="my-job-status-dot"></span>
                      {job.status}
                    </span>
                  </div>

                  <p className="my-job-location">
                    <span>⌖</span> {job.location}
                  </p>
                </div>

                <div className="my-job-actions">
                  <Link
                    to={`/review-applications/${job._id}`}
                    className="my-job-action primary-action"
                  >
                    View applications <span>→</span>
                  </Link>

                  <Link
                    to={`/jobs/${job._id}/edit`}
                    className="my-job-action secondary-action"
                  >
                    Edit job
                  </Link>

                  {job.status === 'open' && (
                    <button
                      className="my-job-action close-action"
                      onClick={() => handleClose(job._id)}
                    >
                      Close job
                    </button>
                  )}

                  <button
                    className="my-job-action delete-action"
                    onClick={() => handleDelete(job._id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      <div className="my-jobs-footer">
        <span className="my-jobs-footer-mark">B</span>
        <p>
          BlindHire puts skills first. Every opportunity starts with
          potential, not personal identity.
        </p>
      </div>
    </section>
  );
}

export default MyJobs;
