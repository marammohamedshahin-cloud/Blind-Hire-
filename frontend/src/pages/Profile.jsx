import { useState } from 'react';
// Add the same apiRequest import used in Register.jsx

function Profile() {
  const [skills, setSkills] = useState('');
  const [yearsOfExperience, setYearsOfExperience] = useState('');
  const [bio, setBio] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await apiRequest('/profile', 'POST', {
        skills: skills.split(',').map(skill => skill.trim()),
        yearsOfExperience: Number(yearsOfExperience),
        bio
      });

      alert('Profile saved successfully!');

    } catch (error) {
      console.error(error);
      alert('Could not save profile.');
    }
  };

  return (
    <div className="form-card">
      <h2>Build Your Anonymous Profile</h2>

      <form onSubmit={handleSubmit}>

        <label>Skills</label>
        <input
          type="text"
          placeholder="JavaScript, Excel, SQL"
          value={skills}
          onChange={(e) => setSkills(e.target.value)}
          required
        />

        <label>Years of Experience</label>
        <input
          type="number"
          min="0"
          value={yearsOfExperience}
          onChange={(e) => setYearsOfExperience(e.target.value)}
          required
        />

        <label>Short Bio</label>
        <textarea
          placeholder="Write a short description about yourself..."
          value={bio}
          onChange={(e) => setBio(e.target.value)}
          required
        />

        <button type="submit">
          Save Profile
        </button>

      </form>
    </div>
  );
}

export default Profile;