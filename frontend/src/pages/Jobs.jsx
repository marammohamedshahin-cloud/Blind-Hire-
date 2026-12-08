import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiRequest } from '../utils/api';

function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [error, setError] = useState('');

  // Load all open jobs once, when the page opens
  useEffect(() => {
    apiRequest('/jobs')
      .then((data) => setJobs(data))
      .catch((err) => setError(err.message));
  }, []);

  return (
    <section className="form-card">
      <h2>Open jobs</h2>

      {error && <p className="error">{error}</p>}
      {jobs.length === 0 && <p>No open jobs right now</p>}

      {jobs.map((job) => (
        <div key={job._id} className="list-item">
          <h3>{job.title}</h3>
          <p>{job.location}</p>
          <p>{job.description}</p>
          <p>Skills: {job.requiredSkills.join(', ')}</p>
          <Link to={`/jobs/${job._id}/apply`}>Apply</Link>
        </div>
      ))}
    </section>
  );
}

export default Jobs;
