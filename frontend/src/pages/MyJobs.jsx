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
      setJobs(jobs.map((job) => (job._id === jobId ? { ...job, status: 'closed' } : job)));
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (jobId) => {
    try {
      await apiRequest(`/jobs/${jobId}`, 'DELETE');
      setJobs(jobs.filter((job) => job._id !== jobId));
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section className="form-card">
      <h2>My jobs</h2>
      <Link to="/post-job">+ Post a new job</Link>

      {error && <p className="error">{error}</p>}
      {jobs.length === 0 && <p>No jobs yet</p>}

      {jobs.map((job) => (
        <div key={job._id} className="list-item">
          <h3>{job.title}</h3>
          <p>{job.location} · Status: {job.status}</p>

          <div className="actions">
            <Link to={`/review-applications/${job._id}`}>View applications</Link>
            <Link to={`/jobs/${job._id}/edit`}>Edit</Link>
            {job.status === 'open' && (
              <button onClick={() => handleClose(job._id)}>Close</button>
            )}
            <button onClick={() => handleDelete(job._id)}>Delete</button>
          </div>
        </div>
      ))}
    </section>
  );
}

export default MyJobs;
