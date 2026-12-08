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

  // Load the job and fill the form with its current values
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
      requiredSkills: requiredSkills.split(',').map((s) => s.trim()).filter(Boolean),
      questions: questions.split(',').map((q) => q.trim()).filter(Boolean),
    };

    try {
      await apiRequest(`/jobs/${jobId}`, 'PUT', jobData);
      navigate('/my-jobs');
    } catch (err) {
      setMessage(err.message);
    }
  };

  return (
    <section className="form-card">
      <h2>Edit job</h2>
      <form onSubmit={handleSubmit}>
        <label>Job title</label>
        <input value={title} onChange={(e) => setTitle(e.target.value)} required />

        <label>Description</label>
        <textarea value={description} onChange={(e) => setDescription(e.target.value)} required />

        <label>Location</label>
        <input value={location} onChange={(e) => setLocation(e.target.value)} />

        <label>Required skills (comma separated)</label>
        <input value={requiredSkills} onChange={(e) => setRequiredSkills(e.target.value)} />

        <label>Screening questions (comma separated)</label>
        <textarea value={questions} onChange={(e) => setQuestions(e.target.value)} />

        {message && <p className="error">{message}</p>}

        <button type="submit">Save changes</button>
      </form>
    </section>
  );
}

export default EditJob;
