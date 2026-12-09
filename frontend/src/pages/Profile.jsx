import { useEffect, useState } from 'react';
import { apiRequest } from '../utils/api';

function Profile() {
  const [skills, setSkills] = useState('');
  const [yearsOfExperience, setYearsOfExperience] = useState('');
  const [bio, setBio] = useState('');
  const [hasProfile, setHasProfile] = useState(false);
  const [message, setMessage] = useState('');

  // Load my profile when the page opens (new users have none: that's fine)
  useEffect(() => {
    apiRequest('/profile')
      .then((profile) => {
        setSkills(profile.skills.join(', '));
        setYearsOfExperience(profile.yearsOfExperience);
        setBio(profile.bio || '');
        setHasProfile(true);
      })
      .catch(() => setHasProfile(false));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    const method = hasProfile ? 'PUT' : 'POST'; // create the first time, update after

    try {
      await apiRequest('/profile', method, {
        skills: skills.split(',').map((s) => s.trim()).filter(Boolean),
        yearsOfExperience: Number(yearsOfExperience),
        bio,
      });
      setHasProfile(true);
      setMessage('Profile saved!');
    } catch (err) {
      setMessage(err.message);
    }
  };

  const handleDelete = async () => {
    try {
      await apiRequest('/profile', 'DELETE');
      setSkills('');
      setYearsOfExperience('');
      setBio('');
      setHasProfile(false);
      setMessage('Profile deleted');
    } catch (err) {
      setMessage(err.message);
    }
  };

  return (
    <section className="form-card">
      <h2>My anonymous profile</h2>
      <p>No name, photo or university: only what you can do.</p>

      <form onSubmit={handleSubmit}>
        <label>Skills (comma separated)</label>
        <input
          value={skills}
          onChange={(e) => setSkills(e.target.value)}
          placeholder="JavaScript, Excel, SQL"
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

        <label>Short bio (max 500 characters)</label>
        <textarea
          value={bio}
          maxLength={500}
          onChange={(e) => setBio(e.target.value)}
          placeholder="Write a short description about yourself..."
        />

        {message && <p>{message}</p>}

        <button type="submit">{hasProfile ? 'Save changes' : 'Create profile'}</button>
      </form>

      {hasProfile && (
        <button type="button" onClick={handleDelete}>Delete profile</button>
      )}
    </section>
  );
}

export default Profile;
