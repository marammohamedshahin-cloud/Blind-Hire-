import { useState } from 'react';

function MyApplications() {
  // Sample data for now; real data is loaded by 10 Dec
  const [applications, setApplications] = useState([
    { _id: '1', job: 'Frontend Developer', status: 'pending' },
    { _id: '2', job: 'Data Analyst', status: 'shortlisted' },
    { _id: '3', job: 'Backend Developer', status: 'rejected' },
  ]);

  const handleEdit = (id) => {
    console.log('Edit application', id);
  };

  const handleWithdraw = (id) => {
    setApplications(applications.filter((app) => app._id !== id));
  };

  return (
    <div className="form-card">
      <h2>My applications</h2>
      {applications.length === 0 && <p>No applications yet.</p>}
      {applications.map((app) => (
        <div key={app._id}>
          <h3>{app.job}</h3>
          <p>Status: {app.status}</p>
          <button onClick={() => handleEdit(app._id)} disabled={app.status !== 'pending'}>
            Edit
          </button>
          <button onClick={() => handleWithdraw(app._id)}>Withdraw</button>
        </div>
      ))}
    </div>
  );
}

export default MyApplications;