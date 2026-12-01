
import { useState } from "react";

export default function PostJob() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const [requiredSkills, setRequiredSkills] = useState("");
  const [questions, setQuestions] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");

    const jobData = {
      title,
      description,
      location,
      requiredSkills: requiredSkills
        .split(",")
        .map(skill => skill.trim())
        .filter(Boolean),
      questions: questions
        .split(",")
        .map(question => question.trim())
        .filter(Boolean)
    };

    try {
      // Connect this to the project's existing apiRequest helper.
      // Example: await apiRequest("/jobs", "POST", jobData);
      console.log("Job data:", jobData);
      setMessage("Job form prepared. API connection pending.");
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <div className="form-card">
      <h2>Post a Job</h2>

      <form onSubmit={handleSubmit}>
        <label>Job Title</label>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <label>Description</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />

        <label>Location</label>
        <input
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />

        <label>Required Skills (comma separated)</label>
        <input
          value={requiredSkills}
          onChange={(e) => setRequiredSkills(e.target.value)}
          placeholder="JavaScript, React, MongoDB"
        />

        <label>Screening Questions (comma separated)</label>
        <textarea
          value={questions}
          onChange={(e) => setQuestions(e.target.value)}
          placeholder="Why this role, Years of experience"
        />

        <button type="submit">Post Job</button>
      </form>

      {message && <p>{message}</p>}
    </div>
  );
}
