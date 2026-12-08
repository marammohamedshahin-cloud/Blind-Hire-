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
      setApplications(applications.map((application) =>
        application._id === applicationId
          ? { ...application, skills: data.skills, answers: data.answers }
          : application
      ));
      setEditingId(null);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleWithdraw = async (applicationId) => {
    try {
      await apiRequest(`/my-applications/${applicationId}`, 'DELETE');
      setApplications(applications.filter((application) => application._id !== applicationId));
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section className="form-card">
      <h2>My applications</h2>

      {error && <p className="error">{error}</p>}
      {applications.length === 0 && <p>No applications yet.</p>}

      {applications.map((application) => (
        <div key={application._id} className="list-item">
          <h3>{application.job ? application.job.title : 'Job removed'}</h3>
          <p>Status: {application.status}</p>

          {editingId === application._id ? (
            <div>
              <label>Skills (comma separated)</label>
              <input value={editSkills} onChange={(e) => setEditSkills(e.target.value)} />

              {editAnswers.map((answer, i) => (
                <div key={i}>
                  <label>Answer {i + 1}</label>
                  <textarea value={answer} onChange={(e) => handleAnswerChange(i, e.target.value)} />
                </div>
              ))}

              <div className="actions">
                <button onClick={() => handleSave(application._id)}>Save</button>
                <button onClick={() => setEditingId(null)}>Cancel</button>
              </div>
            </div>
          ) : (
            <div>
              <p>Skills: {application.skills.join(', ')}</p>
              <div className="actions">
                <button
                  onClick={() => startEdit(application)}
                  disabled={application.status !== 'pending'}
                >
                  Edit
                </button>
                <button onClick={() => handleWithdraw(application._id)}>Withdraw</button>
              </div>
            </div>
          )}
        </div>
      ))}
    </section>
  );
}

export default MyApplications;
