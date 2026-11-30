
import { useState } from 'react';
import './App.css';

function home() {
  const [search, setSearch] = useState('');
  const [location, setLocation] = useState('');

  const jobs = [
    {
      title: 'Frontend Developer Intern',
      company: 'TechSolutions',
      location: 'Gurgaon',
      type: 'Internship',
      salary: '₹10,000/month',
      category: 'Development'
    },
    {
      title: 'React Developer',
      company: 'DigitalWorks',
      location: 'Delhi',
      type: 'Full Time',
      salary: '₹4–6 LPA',
      category: 'Development'
    },
    {
      title: 'UI/UX Design Intern',
      company: 'Creative Labs',
      location: 'Remote',
      type: 'Internship',
      salary: '₹8,000/month',
      category: 'Design'
    },
    {
      title: 'Java Developer',
      company: 'CodeSphere',
      location: 'Noida',
      type: 'Full Time',
      salary: '₹5–7 LPA',
      category: 'Development'
    }
  ];

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch =
      `${job.title} ${job.company} ${job.category}`
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesLocation =
      job.location.toLowerCase().includes(location.toLowerCase());

    return matchesSearch && matchesLocation;
  });

  return (
    <div className="app">
      <nav className="navbar">
        <a href="#" className="logo">
          Job<span>Connect</span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#jobs">Find Jobs</a>
          <a href="#categories">Categories</a>
        </div>

        <div className="nav-actions">
          <button className="login-btn">Login</button>
          <button className="register-btn">Sign Up</button>
        </div>
      </nav>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <span className="tagline">
              YOUR CAREER STARTS HERE
            </span>

            <h1>
              Find Your Dream Job.
              <br />
              <span>Build Your Future.</span>
            </h1>

            <p>
              Discover internships and job opportunities.
              Connect with companies and take the next step
              in your career.
            </p>

            <div className="search-box">
              <input
                type="text"
                placeholder="Job title or company"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

              <input
                type="text"
                placeholder="Location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />

              <button onClick={() =>
                document.getElementById('jobs').scrollIntoView({
                  behavior: 'smooth'
                })
              }>
                Search Jobs
              </button>
            </div>

            <div className="hero-note">
              Explore opportunities and grow your career.
            </div>
          </div>
        </section>

        <section className="jobs-section" id="jobs">
          <div className="section-heading">
            <div>
              <span className="small-heading">OPPORTUNITIES</span>
              <h2>Featured Jobs</h2>
              <p>Explore opportunities selected for your career.</p>
            </div>
          </div>

          <div className="job-grid">
            {filteredJobs.length > 0 ? (
              filteredJobs.map((job, index) => (
                <div className="job-card" key={index}>
                  <div className="job-top">
                    <div className="company-icon">
                      {job.company.charAt(0)}
                    </div>
                    <span className="job-type">{job.type}</span>
                  </div>

                  <h3>{job.title}</h3>
                  <p className="company-name">{job.company}</p>

                  <div className="job-details">
                    <span>📍 {job.location}</span>
                    <span>💰 {job.salary}</span>
                  </div>

                  <button className="apply-btn">
                    View Details →
                  </button>
                </div>
              ))
            ) : (
              <p className="no-results">
                No jobs found. Try another search.
              </p>
            )}
          </div>
        </section>

        <section className="categories-section" id="categories">
          <span className="small-heading">EXPLORE CAREERS</span>
          <h2>Popular Categories</h2>

          <div className="category-grid">
            <div className="category-card">
              <span>💻</span>
              <h3>Development</h3>
              <p>Software and web development</p>
            </div>

            <div className="category-card">
              <span>🎨</span>
              <h3>Design</h3>
              <p>Creative and UI/UX opportunities</p>
            </div>

            <div className="category-card">
              <span>📊</span>
              <h3>Data & Analytics</h3>
              <p>Data science and analytics roles</p>
            </div>

            <div className="category-card">
              <span>📢</span>
              <h3>Marketing</h3>
              <p>Digital marketing and business</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a href="#home" className="logo">
          Job<span>Connect</span>
        </a>
        <p>Connecting talent with opportunities.</p>
        <p>© 2026 JobConnect. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default home;
