
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { apiRequest } from '../utils/api';

function EditJob() {
  const { jobId } = useParams();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [requiredSkills, setRequiredSkills] = useState('');
  const [questions, setQuestions] = useState('');
  const [message, setMessage] = useState('');

  const navigate = useNavigate();

  // Load the existing job details
  useEffect(() => {
    apiRequest(`/jobs/${jobId}`)
      .then((job) => {
        setTitle(job.title);
        setDescription(job.description);
        setLocation(job.location || '');
        setRequiredSkills(job.requiredSkills.join(', '));
        setQuestions(job.questions.join(', '));
      })
      .catch((err) => setMessage(err.message));
  }, [jobId]);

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
      await apiRequest(`/jobs/${jobId}`, 'PUT', jobData);
      navigate('/my-jobs');
    } catch (err) {
      setMessage(err.message);
    }
  };

  return (
    <section className="edit-job-page">

      {/* PAGE HEADER */}

      <div className="edit-job-header">
        <div>
          <span className="edit-job-eyebrow">RECRUITER WORKSPACE</span>
          <h1>Refine your <span>opportunity.</span></h1>
          <p>
            Keep your job listing accurate and up to date.
            Your changes will be reflected in the published opportunity.
          </p>
        </div>

        <div className="edit-job-header-icon">✎</div>
      </div>

      <div className="edit-job-layout">

        <div className="edit-job-main">
          <div className="edit-job-card">

            <div className="edit-job-card-heading">
              <div>
                <span className="edit-job-step">UPDATE LISTING</span>
                <h2>Edit job details</h2>
                <p>Make changes to the information below.</p>
              </div>

              <div className="edit-job-number">✎</div>
            </div>

            <form onSubmit={handleSubmit} className="edit-job-form">

              <div className="edit-job-field">
                <label htmlFor="edit-job-title">
                  Job title <span>*</span>
                </label>
                <input
                  id="edit-job-title"
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Frontend Developer"
                  required
                />
              </div>

              <div className="edit-job-field">
                <label htmlFor="edit-job-description">
                  Job description <span>*</span>
                </label>
                <textarea
                  id="edit-job-description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe the role and its responsibilities..."
                  rows={7}
                  required
                />
              </div>

              <div className="edit-job-field">
                <label htmlFor="edit-job-location">Location</label>
                <input
                  id="edit-job-location"
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. Cairo, Egypt or Remote"
                />
              </div>

              <div className="edit-job-divider"></div>

              <div className="edit-job-card-heading edit-job-section-heading">
                <div>
                  <span className="edit-job-step">CANDIDATE REQUIREMENTS</span>
                  <h2>Skills and screening</h2>
                  <p>Update the skills and questions for applicants.</p>
                </div>

                <div className="edit-job-number">02</div>
              </div>

              <div className="edit-job-field">
                <label htmlFor="edit-job-skills">Required skills</label>
                <input
                  id="edit-job-skills"
                  type="text"
                  value={requiredSkills}
                  onChange={(e) => setRequiredSkills(e.target.value)}
                  placeholder="JavaScript, React, MongoDB"
                />
                <small>Separate each skill with a comma.</small>
              </div>

              <div className="edit-job-field">
                <label htmlFor="edit-job-questions">Screening questions</label>
                <textarea
                  id="edit-job-questions"
                  value={questions}
                  onChange={(e) => setQuestions(e.target.value)}
                  placeholder="Why are you interested in this role?, How many hours per week?"
                  rows={4}
                />
                <small>Separate each question with a comma.</small>
              </div>

              {message && (
                <div className="edit-job-error">
                  <span>!</span>
                  {message}
                </div>
              )}

              <div className="edit-job-actions">
                <button
                  type="button"
                  className="edit-job-cancel"
                  onClick={() => navigate('/my-jobs')}
                >
                  Cancel
                </button>

                <button type="submit" className="edit-job-save">
                  Save changes <span>→</span>
                </button>
              </div>

            </form>
          </div>
        </div>

        <aside className="edit-job-sidebar">

          <div className="edit-job-tip-card">
            <div className="edit-job-tip-icon">✦</div>
            <span>KEEP YOUR LISTING STRONG</span>
            <h3>Small updates make a difference.</h3>
            <p>
              Clear descriptions and relevant skills help candidates
              understand whether an opportunity is right for them.
            </p>
          </div>

          <div className="edit-job-reminder">
            <h3>Editing reminders</h3>

            <div className="edit-job-reminder-item">
              <span>✓</span>
              Review the job title.
            </div>

            <div className="edit-job-reminder-item">
              <span>✓</span>
              Keep responsibilities clear.
            </div>

            <div className="edit-job-reminder-item">
              <span>✓</span>
              Update required skills.
            </div>

            <div className="edit-job-reminder-item">
              <span>✓</span>
              Check screening questions.
            </div>
          </div>

          <div className="edit-job-privacy">
            <span>♢</span>
            <p>
              <strong>Skills first. Identity protected.</strong>
              Your listing remains part of the BlindHire skills-first
              recruitment experience.
            </p>
          </div>

        </aside>
      </div>
    </section>
  );
}

export default EditJob;
