import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useJobs } from '../../context/JobContext';
import { useAuth } from '../../context/AuthContext';
import { FaMapMarkerAlt, FaBuilding, FaDollarSign, FaClock, FaCalendar, FaCheck, FaTimes } from 'react-icons/fa';

const JobDetail = () => {
  const { id } = useParams();
  const { getJobById, applyForJob } = useJobs();
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState(false);
  const [hasApplied, setHasApplied] = useState(false);

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const jobData = await getJobById(id);
        setJob(jobData);
      } catch (error) {
        console.error('Error fetching job:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchJob();
  }, [id, getJobById]);

  const handleApply = async () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    setApplying(true);
    try {
      await applyForJob(id, user.id);
      setHasApplied(true);
    } catch (error) {
      console.error('Error applying for job:', error);
    } finally {
      setApplying(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '3rem' }}>
        <div style={{ fontSize: '1.2rem', color: '#6c757d' }}>Loading job details...</div>
      </div>
    );
  }

  if (!job) {
    return (
      <div style={{ textAlign: 'center', padding: '3rem' }}>
        <h2>Job not found</h2>
        <p style={{ color: '#6c757d', marginBottom: '2rem' }}>
          The job you're looking for doesn't exist or has been removed.
        </p>
        <Link to="/jobs" className="btn btn-primary">
          Browse Other Jobs
        </Link>
      </div>
    );
  }

  return (
    <div className="job-detail">
      <div style={{ marginBottom: '2rem' }}>
        <Link to="/jobs" style={{ color: '#007bff', textDecoration: 'none', marginBottom: '1rem', display: 'inline-block' }}>
          ← Back to Jobs
        </Link>
      </div>

      <div className="grid grid-2" style={{ gap: '2rem' }}>
        {/* Main Job Content */}
        <div>
          <div className="card" style={{ marginBottom: '2rem' }}>
            <div className="card-body">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                <div>
                  <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>{job.title}</h1>
                  <p style={{ fontSize: '1.2rem', color: '#6c757d', marginBottom: '1rem' }}>{job.company}</p>
                </div>
                <span className="job-type">{job.jobType}</span>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <FaMapMarkerAlt style={{ color: '#dc3545' }} />
                  <span>{job.location}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <FaDollarSign style={{ color: '#28a745' }} />
                  <span>{job.salary}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <FaCalendar style={{ color: '#6c757d' }} />
                  <span>Posted {formatDate(job.createdAt)}</span>
                </div>
              </div>

              <div style={{ marginBottom: '2rem' }}>
                <h3 style={{ marginBottom: '1rem' }}>Job Description</h3>
                <p style={{ lineHeight: '1.6', color: '#333' }}>{job.description}</p>
              </div>

              {job.requirements && (
                <div style={{ marginBottom: '2rem' }}>
                  <h3 style={{ marginBottom: '1rem' }}>Requirements</h3>
                  <ul style={{ listStyle: 'none', padding: 0 }}>
                    {job.requirements.map((req, index) => (
                      <li key={index} style={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        gap: '0.5rem',
                        marginBottom: '0.5rem',
                        padding: '0.5rem',
                        background: '#f8f9fa',
                        borderRadius: '5px'
                      }}>
                        <FaCheck style={{ color: '#28a745', fontSize: '0.8rem' }} />
                        {req}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {job.benefits && (
                <div style={{ marginBottom: '2rem' }}>
                  <h3 style={{ marginBottom: '1rem' }}>Benefits</h3>
                  <ul style={{ listStyle: 'none', padding: 0 }}>
                    {job.benefits.map((benefit, index) => (
                      <li key={index} style={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        gap: '0.5rem',
                        marginBottom: '0.5rem',
                        padding: '0.5rem',
                        background: '#f8f9fa',
                        borderRadius: '5px'
                      }}>
                        <FaCheck style={{ color: '#28a745', fontSize: '0.8rem' }} />
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div>
          <div className="card" style={{ position: 'sticky', top: '2rem' }}>
            <div className="card-body">
              <h3 style={{ marginBottom: '1rem' }}>Quick Apply</h3>
              
              {hasApplied ? (
                <div style={{ 
                  textAlign: 'center', 
                  padding: '1rem',
                  background: '#d4edda',
                  color: '#155724',
                  borderRadius: '5px',
                  marginBottom: '1rem'
                }}>
                  <FaCheck style={{ marginRight: '8px' }} />
                  Application Submitted!
                </div>
              ) : (
                <div style={{ marginBottom: '1rem' }}>
                  <p style={{ color: '#6c757d', marginBottom: '1rem' }}>
                    Ready to apply for this position? Click the button below to submit your application.
                  </p>
                  
                  {isAuthenticated ? (
                    <button
                      onClick={handleApply}
                      disabled={applying}
                      className="btn btn-success"
                      style={{ width: '100%', padding: '12px' }}
                    >
                      {applying ? 'Submitting Application...' : 'Apply Now'}
                    </button>
                  ) : (
                    <div>
                      <p style={{ color: '#6c757d', marginBottom: '1rem', fontSize: '0.9rem' }}>
                        You need to be logged in to apply for this job.
                      </p>
                      <Link to="/login" className="btn btn-primary" style={{ width: '100%', padding: '12px' }}>
                        Login to Apply
                      </Link>
                    </div>
                  )}
                </div>
              )}

              <div style={{ borderTop: '1px solid #dee2e6', paddingTop: '1rem' }}>
                <h4 style={{ marginBottom: '1rem' }}>Job Summary</h4>
                <div style={{ fontSize: '0.9rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                    <span>Company:</span>
                    <span>{job.company}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                    <span>Location:</span>
                    <span>{job.location}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                    <span>Job Type:</span>
                    <span>{job.jobType}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                    <span>Salary:</span>
                    <span>{job.salary}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Posted:</span>
                    <span>{formatDate(job.createdAt)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobDetail; 