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

  const handleAnswerChange = (index, value) => {
    const copy = [...answers];
    copy[index] = value;
    setAnswers(copy);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    try {
      await apiRequest(`/applications/${jobId}`, 'POST', {
        skills: skills.split(',').map((s) => s.trim()).filter(Boolean),
        yearsOfExperience: Number(yearsOfExperience),
        answers,
      });
      setSuccess('Your application was submitted. Status: pending');
      setTimeout(() => navigate('/my-applications'), 1500);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section className="form-card">
      <h2>Apply anonymously</h2>
      <p>Your name, email and university stay hidden until the company shortlists you.</p>

      {job && (
        <div>
          <h3>{job.title}</h3>
          <p>{job.description}</p>
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <label>Skills (comma separated)</label>
        <input
          value={skills}
          onChange={(e) => setSkills(e.target.value)}
          placeholder="React, Node.js, SQL"
          required
        />

        <label>Years of experience</label>
        <input
          type="number"
          min="0"
          value={yearsOfExperience}
          onChange={(e) => setYearsOfExperience(e.target.value)}
          required
        />

        {job && job.questions.map((question, i) => (
          <div key={i}>
            <label>{question}</label>
            <textarea
              value={answers[i] || ''}
              onChange={(e) => handleAnswerChange(i, e.target.value)}
              required
            />
          </div>
        ))}

        {error && <p className="error">{error}</p>}
        {success && <p>{success}</p>}

        <button type="submit">Apply</button>
      </form>
    </section>
  );
}

export default Apply;
