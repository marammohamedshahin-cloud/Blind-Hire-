
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { apiRequest } from '../utils/api';

function Apply() {
  // The job id comes from the page address: /jobs/:jobId/apply
  const { jobId } = useParams();
  const [job, setJob] = useState(null);
  const [skills, setSkills] = useState('');
  const [yearsOfExperience, setYearsOfExperience] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  // Load the job, and make one empty answer per screening question
  useEffect(() => {
    apiRequest(`/jobs/${jobId}`)
      .then((data) => {
        setJob(data);
        setAnswers(data.questions.map(() => ''));
      })
      .catch((err) => setError(err.message));
  }, [jobId]);

  // Pre-fill skills and experience from the applicant's profile (if they have one)
  useEffect(() => {
    apiRequest('/profile')
      .then((profile) => {
        setSkills(profile.skills.join(', '));
        setYearsOfExperience(profile.yearsOfExperience);
      })
      .catch(() => {}); // no profile yet: leave the form empty
  }, []);

  const handleAnswerChange = (index, value) => {
    const copy = [...answers];
    copy[index] = value;
    setAnswers(copy);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setIsSubmitting(true);

    try {
      await apiRequest(`/applications/${jobId}`, 'POST', {
        skills: skills.split(',').map((s) => s.trim()).filter(Boolean),
        yearsOfExperience: Number(yearsOfExperience),
        answers,
      });

      setSuccess('Your application was submitted successfully. Status: pending');

      setTimeout(() => navigate('/my-applications'), 1500);
    } catch (err) {
      setError(err.message);
      setIsSubmitting(false);
    }
  };

  return (
    <section className="apply-page">
      <div className="apply-header">
        <div>
          <span className="apply-eyebrow">YOUR NEXT OPPORTUNITY</span>
          <h1>Show them what you can do.</h1>
          <p>
            Focus on your skills, experience, and potential.
            Let your abilities speak before your identity.
          </p>
        </div>

        <div className="apply-header-mark">B</div>
      </div>

      <div className="apply-layout">
        <div className="apply-main">
          {error && (
            <div className="apply-message apply-error">
              <span>!</span>
              {error}
            </div>
          )}

          {success && (
            <div className="apply-message apply-success">
              <span>✓</span>
              {success}
            </div>
          )}

          {job ? (
            <>
              <div className="apply-job-card">
                <div className="apply-job-card-top">
                  <span className="apply-job-label">JOB OPPORTUNITY</span>
                  <span className="apply-job-open">
                    <span></span> Open position
                  </span>
                </div>

                <h2>{job.title}</h2>

                <p className="apply-job-location">
                  <span>⌖</span> {job.location}
                </p>

                <div className="apply-job-description">
                  {job.description}
                </div>
              </div>

              <form className="apply-form" onSubmit={handleSubmit}>
                <div className="apply-form-heading">
                  <div>
                    <span className="apply-section-number">01</span>
                    <h2>Your professional profile</h2>
                  </div>
                  <p>Tell the employer about your capabilities.</p>
                </div>

                <div className="apply-field">
                  <label htmlFor="apply-skills">Your skills</label>
                  <p className="apply-field-description">
                    Add the skills that make you a strong candidate.
                  </p>

                  <input
                    id="apply-skills"
                    type="text"
                    value={skills}
                    onChange={(e) => setSkills(e.target.value)}
                    placeholder="React, Node.js, SQL, Data Analysis"
                    required
                  />

                  <small>Separate each skill with a comma.</small>
                </div>

                <div className="apply-field">
                  <label htmlFor="apply-experience">
                    Years of experience
                  </label>
                  <p className="apply-field-description">
                    Enter your relevant professional experience.
                  </p>

                  <input
                    id="apply-experience"
                    type="number"
                    min="0"
                    value={yearsOfExperience}
                    onChange={(e) => setYearsOfExperience(e.target.value)}
                    required
                  />
                </div>

                {job.questions.length > 0 && (
                  <div className="apply-questions-section">
                    <div className="apply-form-heading">
                      <div>
                        <span className="apply-section-number">02</span>
                        <h2>Screening questions</h2>
                      </div>
                      <p>
                        Help the employer understand how you think and work.
                      </p>
                    </div>

                    {job.questions.map((question, i) => (
                      <div className="apply-question-card" key={i}>
                        <label htmlFor={`apply-answer-${i}`}>
                          <span>QUESTION {i + 1}</span>
                          {question}
                        </label>

                        <textarea
                          id={`apply-answer-${i}`}
                          value={answers[i] || ''}
                          onChange={(e) =>
                            handleAnswerChange(i, e.target.value)
                          }
                          placeholder="Write your answer here..."
                          rows={4}
                          required
                        />
                      </div>
                    ))}
                  </div>
                )}

                <div className="apply-submit-area">
                  <div>
                    <strong>Ready to submit?</strong>
                    <p>
                      Review your information before sending your application.
                    </p>
                  </div>

                  <button
                    type="submit"
                    className="apply-submit-btn"
                    disabled={isSubmitting || Boolean(success)}
                  >
                    {isSubmitting ? 'Submitting...' : 'Submit application'}
                    {!isSubmitting && <span>→</span>}
                  </button>
                </div>
              </form>
            </>
          ) : (
            !error && (
              <div className="apply-loading">
                <div className="apply-spinner"></div>
                <p>Loading job opportunity...</p>
              </div>
            )
          )}
        </div>

        <aside className="apply-sidebar">
          <div className="apply-privacy-card">
            <div className="apply-privacy-icon">◈</div>
            <span className="apply-sidebar-eyebrow">BLIND HIRING</span>
            <h3>Your identity isn't the first thing they see.</h3>
            <p>
              Your application is evaluated based on your skills,
              experience, and answers.
            </p>

            <div className="apply-privacy-divider"></div>

            <div className="apply-privacy-point">
              <span>✓</span>
              <div>
                <strong>Name protected</strong>
                <small>Your name remains hidden initially.</small>
              </div>
            </div>

            <div className="apply-privacy-point">
              <span>✓</span>
              <div>
                <strong>Email protected</strong>
                <small>Your contact details stay private.</small>
              </div>
            </div>

            <div className="apply-privacy-point">
              <span>✓</span>
              <div>
                <strong>Identity revealed after shortlisting</strong>
                <small>
                  The employer can see your identity only after
                  selecting you for the shortlist.
                </small>
              </div>
            </div>
          </div>

          <div className="apply-tips-card">
            <h3>Before you submit</h3>
            <ul>
              <li>Include relevant skills.</li>
              <li>Be accurate about your experience.</li>
              <li>Answer screening questions carefully.</li>
              <li>Check your answers before submitting.</li>
            </ul>
          </div>
        </aside>
      </div>

      <div className="apply-footer">
        <span className="apply-footer-mark">B</span>
        <p>BlindHire — Skills first. Identity second.</p>
      </div>
    </section>
  );
}

export default Apply;
