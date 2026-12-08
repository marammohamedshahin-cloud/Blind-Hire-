import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { apiRequest } from '../utils/api';

function ReviewApplications() {
  const { jobId } = useParams();
  const [job, setJob] = useState(null);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [updatingId, setUpdatingId] = useState(null);

  // Load the job's applications when the page opens
  useEffect(() => {
    apiRequest(`/reviews/${jobId}`)
      .then((data) => {
        setJob(data.job);
        setApplications(data.applications || []);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [jobId]);

  const updateStatus = async (applicationId, status) => {
    try {
      setUpdatingId(applicationId);
      setError('');
      const data = await apiRequest(`/reviews/${applicationId}/status`, 'PATCH', { status });

      setApplications(applications.map((application) =>
        application._id === applicationId
          ? { ...application, status: data.application.status, applicant: data.application.applicant }
          : application
      ));
    } catch (err) {
      setError(err.message);
    } finally {
      setUpdatingId(null);
    }
  };

  if (loading) {
    return <p>Loading applications...</p>;
  }

  return (
    <section className="form-card">
      <h2>Applications for {job ? job.title : 'this job'}</h2>
      <Link to="/my-jobs">Back to my jobs</Link>
      <p>Applicants stay anonymous until you shortlist them.</p>

      {error && <p className="error">{error}</p>}
      {applications.length === 0 && <p>No applications have been submitted for this job yet.</p>}

      {applications.map((application, index) => (
        <div key={application._id} className="list-item">
          <h3>Applicant #{index + 1}</h3>

          {application.status === 'shortlisted' && application.applicant && (
            <div>
              <p><strong>Name:</strong> {application.applicant.name}</p>
              <p><strong>Email:</strong> {application.applicant.email}</p>
            </div>
          )}

          <p><strong>Years of experience:</strong> {application.yearsOfExperience}</p>
          <p><strong>Skills:</strong> {application.skills.join(', ') || 'None'}</p>

          {job && job.questions.map((question, i) => (
            <p key={i}>
              <strong>{question}</strong><br />
              {application.answers[i] || 'No answer'}
            </p>
          ))}

          <p><strong>Status:</strong> {application.status}</p>

          <div className="actions">
            <button
              onClick={() => updateStatus(application._id, 'shortlisted')}
              disabled={updatingId === application._id || application.status === 'shortlisted'}
            >
              Shortlist
            </button>
            <button
              onClick={() => updateStatus(application._id, 'rejected')}
              disabled={updatingId === application._id || application.status === 'rejected'}
            >
              Reject
            </button>
          </div>
        </div>
      ))}
    </section>
  );
}

export default ReviewApplications;
