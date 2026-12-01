import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { apiRequest } from '../utils/api';

function Apply() {
  // The job id comes from the page address (/jobs/:jobId/apply).
  // Until real jobs exist, a placeholder is used. Connected to real jobs by 10 Dec.
  const { jobId = 'PLACEHOLDER_JOB_ID' } = useParams();

  const [skills, setSkills] = useState('');
  const [yearsOfExperience, setYearsOfExperience] = useState(0);
  const [answers, setAnswers] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    try {
      await apiRequest('/applications/' + jobId, 'POST', {
        skills: skills.split(',').map((s) => s.trim()).filter(Boolean),
        yearsOfExperience: Number(yearsOfExperience),
        answers: [answers],
      });
      setSuccess('Your application was submitted. Status: pending');
      setTimeout(() => navigate('/'), 1500);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section className="form-card">
      <h2>Apply anonymously</h2>
      <p>Your name, email and university stay hidden until the company shortlists you.</p>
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

        <label>Answers to the screening questions</label>
        <textarea value={answers} onChange={(e) => setAnswers(e.target.value)} required />

        {error && <p className="error">{error}</p>}
        {success && <p>{success}</p>}

        <button type="submit">Apply</button>
      </form>
    </section>
  );
}

export default Apply;
