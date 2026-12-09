
import { useEffect, useState } from 'react';
import { apiRequest } from '../utils/api';

function MyApplications() {
  const [applications, setApplications] = useState([]);
  const [error, setError] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editSkills, setEditSkills] = useState('');
  const [editAnswers, setEditAnswers] = useState([]);

  // Load my applications once, when the page opens
  useEffect(() => {
    apiRequest('/my-applications')
      .then((data) => setApplications(data))
      .catch((err) => setError(err.message));
  }, []);

  const startEdit = (application) => {
    setEditingId(application._id);
    setEditSkills(application.skills.join(', '));
    setEditAnswers(application.answers);
  };

  const handleAnswerChange = (index, value) => {
    const copy = [...editAnswers];
    copy[index] = value;
    setEditAnswers(copy);
  };

  const handleSave = async (applicationId) => {
    try {
      const data = await apiRequest(`/my-applications/${applicationId}`, 'PUT', {
        skills: editSkills.split(',').map((s) => s.trim()).filter(Boolean),
        answers: editAnswers,
      });

      setApplications((currentApplications) =>
        currentApplications.map((application) =>
          application._id === applicationId
            ? { ...application, skills: data.skills, answers: data.answers }
            : application
        )
      );

      setEditingId(null);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleWithdraw = async (applicationId) => {
    try {
      await apiRequest(`/my-applications/${applicationId}`, 'DELETE');

      setApplications((currentApplications) =>
        currentApplications.filter(
          (application) => application._id !== applicationId
        )
      );
    } catch (err) {
      setError(err.message);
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

  return (
    <section className="my-applications-page">
      <div className="my-applications-header">
        <div>
          <span className="my-applications-eyebrow">
            APPLICANT WORKSPACE
          </span>
          <h1>Your next opportunity starts here.</h1>
          <p>
            Keep track of your applications, monitor your progress,
            and manage your candidate profile.
          </p>
        </div>

        <div className="my-applications-header-icon">✦</div>
      </div>

      <div className="my-applications-stats">
        <div className="my-applications-stat-card">
          <div className="my-applications-stat-icon total-stat-icon">▤</div>
          <div>
            <span>Total applications</span>
            <strong>{applications.length}</strong>
            <small>Opportunities you've applied for</small>
          </div>
        </div>

        <div className="my-applications-stat-card">
          <div className="my-applications-stat-icon pending-stat-icon">◷</div>
          <div>
            <span>Under review</span>
            <strong>{pendingCount}</strong>
            <small>Waiting for a hiring decision</small>
          </div>
        </div>

        <div className="my-applications-stat-card">
          <div className="my-applications-stat-icon shortlisted-stat-icon">✓</div>
          <div>
            <span>Shortlisted</span>
            <strong>{shortlistedCount}</strong>
            <small>You've moved to the next stage</small>
          </div>
        </div>

        <div className="my-applications-stat-card">
          <div className="my-applications-stat-icon rejected-stat-icon">—</div>
          <div>
            <span>Not selected</span>
            <strong>{rejectedCount}</strong>
            <small>Keep exploring new opportunities</small>
          </div>
        </div>
      </div>

      <div className="my-applications-section-heading">
        <div>
          <h2>Your applications</h2>
          <p>All your submitted applications in one place.</p>
        </div>

        <span className="my-applications-count">
          {applications.length}{' '}
          {applications.length === 1 ? 'application' : 'applications'}
        </span>
      </div>

      {error && (
        <div className="my-applications-error">
          <span>!</span>
          {error}
        </div>
      )}

      {applications.length === 0 ? (
        <div className="my-applications-empty">
          <div className="my-applications-empty-icon">✦</div>
          <h3>Your journey starts with one application.</h3>
          <p>
            You haven't applied to any jobs yet. Explore available
            opportunities and find a role that matches your skills.
          </p>
          <a href="/jobs" className="my-applications-explore-btn">
            Explore opportunities <span>→</span>
          </a>
        </div>
      ) : (
        <div className="my-applications-list">
          {applications.map((application) => (
            <article
              key={application._id}
              className="my-application-card"
            >
              <div className="my-application-top">
                <div className="my-application-title-group">
                  <div className="my-application-company-icon">B</div>

                  <div>
                    <h3>
                      {application.job
                        ? application.job.title
                        : 'Job removed'}
                    </h3>
                    <p>
                      {application.job
                        ? application.job.location
                        : 'This job is no longer available'}
                    </p>
                  </div>
                </div>

                <span
                  className={`my-application-status status-${application.status}`}
                >
                  <span className="my-application-status-dot"></span>
                  {application.status === 'pending'
                    ? 'Under review'
                    : application.status === 'shortlisted'
                    ? 'Shortlisted'
                    : application.status === 'rejected'
                    ? 'Not selected'
                    : application.status}
                </span>
              </div>

              {editingId === application._id ? (
                <div className="my-application-edit">
                  <div className="my-application-edit-heading">
                    <h4>Edit your application</h4>
                    <p>Keep your skills and answers up to date.</p>
                  </div>

                  <div className="my-application-field">
                    <label>Skills</label>
                    <input
                      value={editSkills}
                      onChange={(e) => setEditSkills(e.target.value)}
                      placeholder="e.g. Python, Excel, Data Analysis"
                    />
                    <small>Separate each skill with a comma.</small>
                  </div>

                  {editAnswers.map((answer, i) => (
                    <div className="my-application-field" key={i}>
                      <label>Screening answer {i + 1}</label>
                      <textarea
                        value={answer}
                        onChange={(e) => handleAnswerChange(i, e.target.value)}
                        rows={3}
                      />
                    </div>
                  ))}

                  <div className="my-application-edit-actions">
                    <button
                      className="my-application-save-btn"
                      onClick={() => handleSave(application._id)}
                    >
                      Save changes
                    </button>

                    <button
                      className="my-application-cancel-btn"
                      onClick={() => setEditingId(null)}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="my-application-details">
                    <div className="my-application-detail-label">
                      Submitted skills
                    </div>

                    <div className="my-application-skills">
                      {application.skills.map((skill, index) => (
                        <span key={index}>{skill}</span>
                      ))}
                    </div>
                  </div>

                  <div className="my-application-actions">
                    {application.status === 'pending' && (
                      <button
                        className="my-application-edit-btn"
                        onClick={() => startEdit(application)}
                      >
                        Edit application
                      </button>
                    )}

                    <button
                      className="my-application-withdraw-btn"
                      onClick={() => handleWithdraw(application._id)}
                    >
                      Withdraw application
                    </button>
                  </div>
                </>
              )}
            </article>
          ))}
        </div>
      )}

      <div className="my-applications-footer">
        <span className="my-applications-footer-mark">B</span>
        <p>
          Your skills speak first. Your identity stays protected
          throughout the blind hiring process.
        </p>
      </div>
    </section>
  );
}

export default MyApplications;
