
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

      const data = await apiRequest(
        `/reviews/${applicationId}/status`,
        'PATCH',
        { status }
      );

      setApplications((currentApplications) =>
        currentApplications.map((application) =>
          application._id === applicationId
            ? {
                ...application,
                status: data.application.status,
                applicant: data.application.applicant,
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

  const pendingCount = applications.filter(
    (application) => application.status === 'pending'
  ).length;

  const shortlistedCount = applications.filter(
    (application) => application.status === 'shortlisted'
  ).length;

  const rejectedCount = applications.filter(
    (application) => application.status === 'rejected'
  ).length;

  if (loading) {
    return (
      <div className="review-loading">
        <div className="review-loading-spinner"></div>
        <p>Loading applications...</p>
      </div>
    );
  }

  return (
    <section className="review-page">

      {/* HEADER */}

      <div className="review-header">
        <div>
          <span className="review-eyebrow">RECRUITER WORKSPACE</span>
          <h1>Review <span>applications.</span></h1>
          <p>
            Evaluate candidates based on their skills, experience,
            and answers — without seeing their identity prematurely.
          </p>
        </div>

        <Link to="/my-jobs" className="review-back-button">
          <span>←</span> Back to my jobs
        </Link>
      </div>

      {/* JOB INFORMATION */}

      <div className="review-job-banner">
        <div className="review-job-icon">B</div>

        <div className="review-job-info">
          <span>APPLICATIONS FOR</span>
          <h2>{job ? job.title : 'This job'}</h2>
          <p>
            {job?.location || 'Location not specified'}
          </p>
        </div>

        <div className="review-privacy-badge">
          <span>✦</span> Anonymous review
        </div>
      </div>

      {/* STATISTICS */}

      <div className="review-stats">

        <div className="review-stat-card">
          <div className="review-stat-icon total">▤</div>
          <div>
            <strong>{applications.length}</strong>
            <span>Total applications</span>
          </div>
        </div>

        <div className="review-stat-card">
          <div className="review-stat-icon pending">◷</div>
          <div>
            <strong>{pendingCount}</strong>
            <span>Pending review</span>
          </div>
        </div>

        <div className="review-stat-card">
          <div className="review-stat-icon shortlisted">✓</div>
          <div>
            <strong>{shortlistedCount}</strong>
            <span>Shortlisted</span>
          </div>
        </div>

        <div className="review-stat-card">
          <div className="review-stat-icon rejected">×</div>
          <div>
            <strong>{rejectedCount}</strong>
            <span>Rejected</span>
          </div>
        </div>

      </div>

      {/* ERROR */}

      {error && (
        <div className="review-error">
          <span>!</span>
          {error}
        </div>
      )}

      {/* APPLICATION LIST */}

      <div className="review-list-heading">
        <div>
          <span className="review-eyebrow">CANDIDATE EVALUATION</span>
          <h2>Candidate applications</h2>
        </div>

        <span className="review-count">
          {applications.length} {applications.length === 1 ? 'candidate' : 'candidates'}
        </span>
      </div>

      {applications.length === 0 && (
        <div className="review-empty">
          <div className="review-empty-icon">▤</div>
          <h3>No applications yet</h3>
          <p>
            Applications for this position will appear here
            once candidates start applying.
          </p>
        </div>
      )}

      <div className="review-applications-list">

        {applications.map((application, index) => (
          <article key={application._id} className="review-candidate-card">

            {/* CANDIDATE HEADER */}

            <div className="review-candidate-header">

              <div className="review-candidate-identity">
                <div className="review-candidate-avatar">
                  {application.status === 'shortlisted' &&
                  application.applicant?.name
                    ? application.applicant.name.charAt(0).toUpperCase()
                    : 'A'}
                </div>

                <div>
                  <span className="review-candidate-label">
                    CANDIDATE
                  </span>

                  <h3>
                    {application.status === 'shortlisted' &&
                    application.applicant
                      ? application.applicant.name
                      : `Applicant #${index + 1}`}
                  </h3>

                  <p>
                    {application.status === 'shortlisted' &&
                    application.applicant
                      ? application.applicant.email
                      : 'Identity protected'}
                  </p>
                </div>
              </div>

              <span className={`review-status ${application.status}`}>
                {application.status}
              </span>

            </div>

            {/* ANONYMITY NOTICE */}

            {application.status !== 'shortlisted' && (
              <div className="review-anonymous-notice">
                <span>♢</span>
                This candidate's identity is protected until you shortlist them.
              </div>
            )}

            {/* EXPERIENCE */}

            <div className="review-candidate-section">
              <span className="review-section-label">EXPERIENCE</span>

              <div className="review-experience">
                <strong>{application.yearsOfExperience}</strong>
                <span>
                  {Number(application.yearsOfExperience) === 1
                    ? 'year of experience'
                    : 'years of experience'}
                </span>
              </div>
            </div>

            {/* SKILLS */}

            <div className="review-candidate-section">
              <span className="review-section-label">SKILLS & QUALIFICATIONS</span>

              <div className="review-skills">
                {application.skills?.length > 0 ? (
                  application.skills.map((skill, skillIndex) => (
                    <span key={skillIndex}>{skill}</span>
                  ))
                ) : (
                  <p>No skills provided.</p>
                )}
              </div>
            </div>

            {/* SCREENING ANSWERS */}

            {job?.questions?.length > 0 && (
              <div className="review-answers-section">
                <span className="review-section-label">
                  SCREENING RESPONSES
                </span>

                <div className="review-answers">
                  {job.questions.map((question, questionIndex) => (
                    <div key={questionIndex} className="review-answer">
                      <strong>
                        {questionIndex + 1}. {question}
                      </strong>

                      <p>
                        {application.answers?.[questionIndex] || 'No answer provided.'}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ACTIONS */}

            <div className="review-candidate-actions">

              <div className="review-action-note">
                {application.status === 'shortlisted'
                  ? 'Candidate identity revealed'
                  : application.status === 'rejected'
                    ? 'Application rejected'
                    : 'Choose your decision'}
              </div>

              <div className="review-action-buttons">

                <button
                  type="button"
                  className="review-reject-button"
                  onClick={() => updateStatus(application._id, 'rejected')}
                  disabled={
                    updatingId === application._id ||
                    application.status === 'rejected'
                  }
                >
                  {updatingId === application._id
                    ? 'Updating...'
                    : application.status === 'rejected'
                      ? 'Rejected'
                      : 'Reject'}
                </button>

                <button
                  type="button"
                  className="review-shortlist-button"
                  onClick={() => updateStatus(application._id, 'shortlisted')}
                  disabled={
                    updatingId === application._id ||
                    application.status === 'shortlisted'
                  }
                >
                  {updatingId === application._id
                    ? 'Updating...'
                    : application.status === 'shortlisted'
                      ? '✓ Shortlisted'
                      : 'Shortlist →'}
                </button>

              </div>
            </div>

          </article>
        ))}

      </div>

      {/* FOOTER */}

      <div className="review-footer-note">
        <span>✦</span>
        Evaluate potential, not identity. That's the BlindHire difference.
      </div>

    </section>
  );
}

export default ReviewApplications;
