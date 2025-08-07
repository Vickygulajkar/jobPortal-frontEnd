import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useJobs } from '../context/JobContext';
import { useAuth } from '../context/AuthContext';
import { FaSearch, FaBriefcase, FaBuilding, FaUsers, FaRocket } from 'react-icons/fa';

const Home = () => {
  const { jobs, getJobs } = useJobs();
  const { isAuthenticated, user } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [featuredJobs, setFeaturedJobs] = useState([]);

  useEffect(() => {
    // Get featured jobs (first 3 jobs)
    setFeaturedJobs(jobs.slice(0, 3));
  }, [jobs]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      getJobs({ search: searchTerm });
    }
  };

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero" style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        padding: '4rem 2rem',
        textAlign: 'center',
        marginBottom: '3rem'
      }}>
        <div className="hero-content" style={{ maxWidth: '800px', margin: '0 auto' }}>
          <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>
            Find Your Dream Job Today
          </h1>
          <p style={{ fontSize: '1.2rem', marginBottom: '2rem', opacity: 0.9 }}>
            Connect with top employers and discover opportunities that match your skills and aspirations
          </p>
          
          {/* Search Bar */}
          <form onSubmit={handleSearch} style={{ 
            display: 'flex', 
            maxWidth: '500px', 
            margin: '0 auto',
            gap: '10px'
          }}>
            <input
              type="text"
              placeholder="Search jobs, companies, or locations..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                flex: 1,
                padding: '12px 16px',
                border: 'none',
                borderRadius: '5px',
                fontSize: '1rem'
              }}
            />
            <button type="submit" className="btn btn-primary" style={{ padding: '12px 24px' }}>
              <FaSearch />
            </button>
          </form>
          
          {!isAuthenticated && (
            <div style={{ marginTop: '2rem' }}>
              <Link to="/register" className="btn btn-success" style={{ marginRight: '1rem' }}>
                Get Started
              </Link>
              <Link to="/jobs" className="btn btn-outline" style={{ color: 'white', borderColor: 'white' }}>
                Browse Jobs
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Features Section */}
      <section style={{ padding: '3rem 0', textAlign: 'center' }}>
        <h2 style={{ marginBottom: '3rem', fontSize: '2.5rem' }}>Why Choose JobPortal?</h2>
        <div className="grid grid-3" style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
            <FaBriefcase style={{ fontSize: '3rem', color: '#007bff', marginBottom: '1rem' }} />
            <h3>Thousands of Jobs</h3>
            <p>Browse through thousands of job opportunities from top companies worldwide</p>
          </div>
          <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
            <FaBuilding style={{ fontSize: '3rem', color: '#28a745', marginBottom: '1rem' }} />
            <h3>Top Companies</h3>
            <p>Connect with leading companies and startups looking for talented professionals</p>
          </div>
          <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
            <FaRocket style={{ fontSize: '3rem', color: '#dc3545', marginBottom: '1rem' }} />
            <h3>Quick Apply</h3>
            <p>Apply to multiple jobs with just a few clicks using your saved profile</p>
          </div>
        </div>
      </section>

      {/* Featured Jobs Section */}
      <section style={{ padding: '3rem 0' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <h2 style={{ fontSize: '2.5rem' }}>Featured Jobs</h2>
          <Link to="/jobs" className="btn btn-primary">View All Jobs</Link>
        </div>
        
        <div className="grid grid-2">
          {featuredJobs.map(job => (
            <div key={job.id} className="card job-card">
              <div className="card-body">
                <h3 className="job-title">{job.title}</h3>
                <p className="job-company">{job.company}</p>
                <p className="job-location">{job.location}</p>
                <p className="job-salary">{job.salary}</p>
                <span className="job-type">{job.jobType}</span>
                <div style={{ marginTop: '1rem' }}>
                  <Link to={`/jobs/${job.id}`} className="btn btn-primary">
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      {!isAuthenticated && (
        <section style={{
          background: '#f8f9fa',
          padding: '3rem 2rem',
          textAlign: 'center',
          marginTop: '3rem',
          borderRadius: '10px'
        }}>
          <h2 style={{ marginBottom: '1rem' }}>Ready to Start Your Career Journey?</h2>
          <p style={{ marginBottom: '2rem', fontSize: '1.1rem' }}>
            Join thousands of professionals who have found their dream jobs through JobPortal
          </p>
          <div>
            <Link to="/register" className="btn btn-success" style={{ marginRight: '1rem' }}>
              Create Account
            </Link>
            <Link to="/jobs" className="btn btn-outline">
              Browse Jobs
            </Link>
          </div>
        </section>
      )}
    </div>
  );
};

export default Home; 