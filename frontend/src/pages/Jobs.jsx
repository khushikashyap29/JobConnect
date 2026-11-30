
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Jobs() {
  const navigate = useNavigate();

  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [search, setSearch] = useState('');
  const [locationFilter, setLocationFilter] = useState('');
  const [typeFilter, setTypeFilter] = useState('');

  // Fetch jobs from backend
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/jobs');

        if (!response.ok) {
          throw new Error('Unable to fetch jobs');
        }

        const data = await response.json();
        setJobs(data.jobs || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  // Search and filter jobs
  const filteredJobs = jobs.filter((job) => {
    const title = (job.title || '').toLowerCase();
    const company = (job.company || '').toLowerCase();
    const location = (job.location || '').toLowerCase();

    const matchesSearch =
      title.includes(search.toLowerCase()) ||
      company.includes(search.toLowerCase());

    const matchesLocation =
      location.includes(locationFilter.toLowerCase());

    const matchesType =
      typeFilter === '' || job.jobType === typeFilter;

    return matchesSearch && matchesLocation && matchesType;
  });

  return (
    <div className="jobs-modern-page">

      {/* Navbar */}
      <nav className="jobs-navbar">
        <Link to="/" className="jobs-logo">
          JobConnect
        </Link>

        <div className="jobs-nav-links">
          <Link to="/">Home</Link>
          <Link to="/jobs">Find Jobs</Link>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/login">Login</Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="jobs-hero">
        <span className="jobs-eyebrow">
          YOUR CAREER STARTS HERE
        </span>

        <h1>
          Find a job that fits your <span>future.</span>
        </h1>

        <p>
          Explore opportunities and take the next step in your career.
        </p>

        <div className="jobs-hero-count">
          <strong>{jobs.length}</strong>
          <span>Available opportunities</span>
        </div>
      </section>

      {/* Main Content */}
      <main className="jobs-content">

        {/* Search and Filters */}
        <div className="jobs-filter-bar">
          <input
            type="text"
            placeholder="Search by job title or company..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <input
            type="text"
            placeholder="Filter by location..."
            value={locationFilter}
            onChange={(e) => setLocationFilter(e.target.value)}
          />

          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
          >
            <option value="">All Job Types</option>
            <option value="Internship">Internship</option>
            <option value="Full-time">Full-time</option>
            <option value="Part-time">Part-time</option>
          </select>
        </div>

        {/* Heading */}
        <div className="jobs-section-heading">
          <div>
            <span>EXPLORE OPPORTUNITIES</span>
            <h2>Latest Jobs</h2>
          </div>

          <p>Discover your next opportunity</p>
        </div>

        {/* Loading */}
        {loading && <p>Loading jobs...</p>}

        {/* Error */}
        {error && <p>{error}</p>}

        {/* No Jobs */}
        {!loading && !error && filteredJobs.length === 0 && (
          <p>No matching jobs found. Try changing your filters.</p>
        )}

        {/* Job Cards */}
        <div className="jobs-card-list">
          {!loading && !error && filteredJobs.map((job) => (
            <article className="modern-job-card" key={job._id}>

              <div className="job-card-top">
                <div className="company-avatar">
                  {(job.company || 'C').charAt(0).toUpperCase()}
                </div>

                <span className="job-type-badge">
                  {job.jobType}
                </span>
              </div>

              <h3>{job.title}</h3>

              <p className="job-company">
                {job.company}
              </p>

              <div className="job-details">
                <span>📍 {job.location}</span>
                <span>💰 {job.salary || 'Not disclosed'}</span>
              </div>

              <p className="job-description">
                {job.description}
              </p>

              <div className="job-requirements">
                {(job.requirements || []).map((item, index) => (
                  <span key={index}>{item}</span>
                ))}
              </div>

              <div className="job-card-footer">
                <span>
                  Posted {job.createdAt
                    ? new Date(job.createdAt).toLocaleDateString()
                    : 'Recently'}
                </span>

                <button
                  type="button"
                  onClick={() => navigate(`/apply/${job._id}`)}
                >
                  Apply Now →
                </button>
              </div>

            </article>
          ))}
        </div>

      </main>

      {/* Footer */}
      <footer className="jobs-footer">
        © 2026 JobConnect. Connecting talent with opportunity.
      </footer>

    </div>
  );
}

export default Jobs;
