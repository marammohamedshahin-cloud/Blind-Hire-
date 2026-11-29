import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { apiRequest, saveLogin } from '../utils/api';

function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('applicant');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const data = await apiRequest('/auth/register', 'POST', { name, email, password, role });
      saveLogin(data);
      navigate('/');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section className="form-card">
      <h2>Create an account</h2>
      <form onSubmit={handleSubmit}>
        <label>Name</label>
        <input value={name} onChange={(e) => setName(e.target.value)} required />

        <label>Email</label>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />

        <label>Password</label>
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />

        <label>I am a</label>
        <select value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="applicant">Applicant</option>
          <option value="company">Company</option>
        </select>

        {error && <p className="error">{error}</p>}

        <button type="submit">Register</button>
      </form>
      <p>
        Already have an account? <Link to="/login">Log in</Link>
      </p>
    </section>
  );
}

export default Register;
