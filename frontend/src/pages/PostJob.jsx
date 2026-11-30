
import { useState } from 'react';

function PostJob() {
  const [formData, setFormData] = useState({
    title: '',
    company: '',
    location: '',
    jobType: 'Internship',
    salary: '',
    description: '',
    requirements: ''
  });

  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');

    try {
      const token = localStorage.getItem('token');

      const response = await fetch('http://localhost:5000/api/jobs', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          ...formData,
          requirements: formData.requirements
            .split(',')
            .map(item => item.trim())
            .filter(Boolean)
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Could not post job');
      }

      setMessage('Job posted successfully!');

      setFormData({
        title: '',
        company: '',
        location: '',
        jobType: 'Internship',
        salary: '',
        description: '',
        requirements: ''
      });
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <div className="post-job-page">
      <div className="post-job-container">
        <h1>Post a New Job</h1>
        <p>Find the right candidate for your company.</p>

        {message && <p>{message}</p>}

        <form onSubmit={handleSubmit}>
          <label>Job Title</label>
          <input
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="e.g. Web Developer Intern"
            required
          />

          <label>Company Name</label>
          <input
            name="company"
            value={formData.company}
            onChange={handleChange}
            placeholder="Enter company name"
            required
          />

          <label>Location</label>
          <input
            name="location"
            value={formData.location}
            onChange={handleChange}
            placeholder="e.g. Gurgaon"
            required
          />

          <label>Job Type</label>
          <select
            name="jobType"
            value={formData.jobType}
            onChange={handleChange}
          >
            <option>Internship</option>
            <option>Full-time</option>
            <option>Part-time</option>
          </select>

          <label>Salary / Stipend</label>
          <input
            name="salary"
            value={formData.salary}
            onChange={handleChange}
            placeholder="e.g. ₹10,000/month"
          />

          <label>Job Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Describe the job..."
            required
          />

          <label>Requirements</label>
          <textarea
            name="requirements"
            value={formData.requirements}
            onChange={handleChange}
            placeholder="HTML, CSS, JavaScript (separate with commas)"
          />

          <button type="submit">Post Job</button>
        </form>
      </div>
    </div>
  );
}

export default PostJob;
