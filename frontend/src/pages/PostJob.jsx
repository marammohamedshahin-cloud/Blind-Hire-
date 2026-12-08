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
      requiredSkills: requiredSkills.split(',').map((s) => s.trim()).filter(Boolean),
      questions: questions.split(',').map((q) => q.trim()).filter(Boolean),
    };

    try {
      await apiRequest('/jobs', 'POST', jobData);
      navigate('/my-jobs');
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <section className="form-card">
      <h2>Post a job</h2>
      <form onSubmit={handleSubmit}>
        <label>Job title</label>
        <input value={title} onChange={(e) => setTitle(e.target.value)} required />

        <label>Description</label>
        <textarea value={description} onChange={(e) => setDescription(e.target.value)} required />

        <label>Location</label>
        <input value={location} onChange={(e) => setLocation(e.target.value)} />

        <label>Required skills (comma separated)</label>
        <input
          value={requiredSkills}
          onChange={(e) => setRequiredSkills(e.target.value)}
          placeholder="JavaScript, React, MongoDB"
        />

        <label>Screening questions (comma separated)</label>
        <textarea
          value={questions}
          onChange={(e) => setQuestions(e.target.value)}
          placeholder="Why this role?, How many hours per week?"
        />

        {message && <p className="error">{message}</p>}

        <button type="submit">Post job</button>
      </form>
    </section>
  );
}

export default PostJob;
