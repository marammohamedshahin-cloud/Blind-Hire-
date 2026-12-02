
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { apiRequest } from '../utils/api';

export default function ReviewApplications() {
  const { jobId } = useParams();

  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [updatingId, setUpdatingId] = useState(null);

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        setLoading(true);
        setError('');

        const data = await apiRequest(`/reviews/${jobId}`);

        setApplications(data.applications || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchApplications();
  }, [jobId]);

  const updateStatus = async (applicationId, status) => {
    try {
      setUpdatingId(applicationId);
      setError('');

      const data = await apiRequest(
        `/reviews/${applicationId}/status`,
        'PATCH',
        { status }
      );

      setApplications((previous) =>
  previous.map((application) =>
    application._id === applicationId
      ? {
          ...application,
          status: data.application.status,
          applicant: data.application.applicant
        }
      : application
  )
);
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
    <div className="review-applications">
      <h1>Applications for this job</h1>
      <p>Review applicants anonymously.</p>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      {applications.length === 0 ? (
        <p>No applications have been submitted for this job yet.</p>
      ) : (
        applications.map((application, index) => (
          <div
            key={application._id}
            style={{
              border: '1px solid #ddd',
              borderRadius: '8px',
              padding: '20px',
              marginBottom: '15px'
            }}
          >
            <h2>Applicant #{index + 1}</h2>
            {application.status === 'shortlisted' && application.applicant && (
  <div>
    <p><strong>Name:</strong> {application.applicant.name}</p>
    <p><strong>Email:</strong> {application.applicant.email}</p>
  </div>
)}

            <p>
              <strong>Years of experience:</strong>{' '}
              {application.yearsOfExperience}
            </p>

            <p><strong>Skills:</strong></p>

            {application.skills?.length > 0 ? (
              <ul>
                {application.skills.map((skill, skillIndex) => (
                  <li key={skillIndex}>{skill}</li>
                ))}
              </ul>
            ) : (
              <p>No skills provided.</p>
            )}

            <p>
              <strong>Status:</strong> {application.status}
            </p>

            <button
              onClick={() => updateStatus(application._id, 'shortlisted')}
              disabled={
                updatingId === application._id ||
                application.status === 'shortlisted'
              }
            >
              Shortlist
            </button>

            <button
              onClick={() => updateStatus(application._id, 'rejected')}
              disabled={
                updatingId === application._id ||
                application.status === 'rejected'
              }
              style={{ marginLeft: '10px' }}
            >
              Reject
            </button>
          </div>
        ))
      )}
    </div>
  );
}
