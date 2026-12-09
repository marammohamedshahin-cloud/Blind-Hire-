
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiRequest } from '../utils/api';

function PostJob() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [requiredSkills, setRequiredSkills] = useState('');
  const [questions, setQuestions] = useState('');
  const [message, setMessage] = useState('');

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');

    const jobData = {
      title,
      description,
      location,
      requiredSkills: requiredSkills
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      questions: questions
        .split(',')
        .map((q) => q.trim())
        .filter(Boolean),
    };

    try {
      await apiRequest('/jobs', 'POST', jobData);
      navigate('/my-jobs');
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <section className="post-job-page">

      {/* PAGE HEADER */}

      <div className="post-job-header">
        <div>
          <span className="post-job-eyebrow">RECRUITER WORKSPACE</span>
          <h1>Build your next <span>great team.</span></h1>
          <p>
            Create an opportunity where candidates are evaluated
            for their skills, experience, and potential.
          </p>
        </div>

        <div className="post-job-header-icon">
          <span>✦</span>
        </div>
      </div>

      {/* FORM LAYOUT */}

      <div className="post-job-layout">

        <div className="post-job-main">

          <div className="post-job-card">

            <div className="post-job-card-heading">
              <div>
                <span className="post-job-step">NEW OPPORTUNITY</span>
                <h2>Job details</h2>
                <p>Start by telling candidates about the position.</p>
              </div>

              <div className="post-job-card-icon">01</div>
            </div>

            <form onSubmit={handleSubmit} className="post-job-form">

              <div className="post-job-field">
                <label htmlFor="job-title">Job title <span>*</span></label>
                <input
                  id="job-title"
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Frontend Developer"
                  required
                />
                <small>Choose a clear title that describes the role.</small>
              </div>

              <div className="post-job-field">
                <label htmlFor="job-description">Job description <span>*</span></label>
                <textarea
                  id="job-description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe the role, responsibilities, and what the successful candidate will do..."
                  rows={7}
                  required
                />
                <small>Give candidates a clear understanding of the opportunity.</small>
              </div>

              <div className="post-job-field">
                <label htmlFor="job-location">Location</label>
                <input
                  id="job-location"
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. Cairo, Egypt or Remote"
                />
                <small>Specify the workplace location or remote arrangement.</small>
              </div>

              <div className="post-job-divider"></div>

              <div className="post-job-card-heading post-job-section-heading">
                <div>
                  <span className="post-job-step">CANDIDATE REQUIREMENTS</span>
                  <h2>Skills and screening</h2>
                  <p>Help identify candidates based on relevant abilities.</p>
                </div>

                <div className="post-job-card-icon">02</div>
              </div>

              <div className="post-job-field">
                <label htmlFor="job-skills">Required skills</label>
                <input
                  id="job-skills"
                  type="text"
                  value={requiredSkills}
                  onChange={(e) => setRequiredSkills(e.target.value)}
                  placeholder="JavaScript, React, MongoDB"
                />
                <small>Separate each skill with a comma.</small>
              </div>

              <div className="post-job-field">
                <label htmlFor="job-questions">Screening questions</label>
                <textarea
                  id="job-questions"
                  value={questions}
                  onChange={(e) => setQuestions(e.target.value)}
                  placeholder="Why are you interested in this role?, How many hours per week can you commit?"
                  rows={4}
                />
                <small>
                  Separate each question with a comma. Applicants will answer
                  these questions when applying.
                </small>
              </div>

              {message && (
                <div className="post-job-error">
                  <span>!</span>
                  {message}
                </div>
              )}

              <div className="post-job-actions">
                <button
                  type="button"
                  className="post-job-cancel"
                  onClick={() => navigate('/my-jobs')}
                >
                  Cancel
                </button>

                <button type="submit" className="post-job-submit">
                  Publish opportunity <span>→</span>
                </button>
              </div>

            </form>
          </div>
        </div>

        {/* SIDE INFORMATION */}

        <aside className="post-job-sidebar">

          <div className="post-job-tip-card">
            <div className="post-job-tip-icon">✦</div>
            <span className="post-job-tip-label">THE BLINDHIRE APPROACH</span>
            <h3>Hire for what matters.</h3>
            <p>
              Focus on skills and qualifications. Give every candidate
              an opportunity to demonstrate what they can do.
            </p>
          </div>

          <div className="post-job-checklist">
            <h3>Before you publish</h3>

            <div className="post-job-check-item">
              <span>01</span>
              <p>Use a clear and descriptive job title.</p>
            </div>

            <div className="post-job-check-item">
              <span>02</span>
              <p>Explain the responsibilities and expectations.</p>
            </div>

            <div className="post-job-check-item">
              <span>03</span>
              <p>List the skills that are genuinely required.</p>
            </div>

            <div className="post-job-check-item">
              <span>04</span>
              <p>Ask relevant screening questions.</p>
            </div>
          </div>

          <div className="post-job-privacy-note">
            <span>♢</span>
            <p>
              <strong>Skills first. Identity protected.</strong>
              BlindHire is designed to help make recruitment more focused
              and fair.
            </p>
          </div>

        </aside>
      </div>
    </section>
  );
}

export default PostJob;
