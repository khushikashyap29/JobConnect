
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

function MyApplications() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const token = localStorage.getItem('token');

        if (!token) {
          throw new Error('Please login to view your applications.');
        }

        const response = await fetch(
          'http://localhost:5000/api/applications/my-applications',
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || 'Unable to load applications.');
        }

        setApplications(data.applications || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchApplications();
  }, []);

  return (
    <div style={{
      minHeight: '100vh',
      background: '#f4f7fb',
      padding: '40px 7%'
    }}>
      <Link to="/jobs" style={{
        color: '#2563eb',
        textDecoration: 'none'
      }}>
        ← Back to Jobs
      </Link>

      <h1 style={{ marginTop: '25px', color: '#172033' }}>
        My Applications
      </h1>

      <p style={{ color: '#64748b', marginTop: '8px' }}>
        Track all your submitted job applications.
      </p>

      {loading && <p style={{ marginTop: '30px' }}>Loading applications...</p>}

      {error && (
        <p style={{ marginTop: '30px', color: 'red' }}>{error}</p>
      )}

      {!loading && !error && applications.length === 0 && (
        <p style={{ marginTop: '30px' }}>
          You haven't applied for any jobs yet.
        </p>
      )}

      <div style={{
        display: 'grid',
        gap: '20px',
        marginTop: '30px'
      }}>
        {applications.map((application) => (
          <div key={application._id} style={{
            background: '#fff',
            padding: '25px',
            borderRadius: '12px',
            boxShadow: '0 4px 15px rgba(0,0,0,0.05)'
          }}>
            <h2 style={{ color: '#172033' }}>
              {application.job?.title || 'Job no longer available'}
            </h2>

            <p style={{ marginTop: '8px', color: '#64748b' }}>
              {application.job?.company || 'Company unavailable'}
            </p>

            <p style={{ marginTop: '12px' }}>
              Location: {application.job?.location || 'Not available'}
            </p>

            <p style={{ marginTop: '8px' }}>
              Applied on: {new Date(application.createdAt).toLocaleDateString()}
            </p>

            <p style={{ marginTop: '12px' }}>
              Status: <strong>{application.status}</strong>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MyApplications;
