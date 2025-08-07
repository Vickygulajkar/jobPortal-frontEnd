import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useJobs } from '../../context/JobContext';
import { FaSearch, FaFilter, FaMapMarkerAlt, FaBriefcase } from 'react-icons/fa';

const JobList = () => {
  const { jobs, loading, getJobs } = useJobs();
  const [filters, setFilters] = useState({
    search: '',
    jobType: '',
    location: ''
  });
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    getJobs();
  }, []);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSearch = (e) => {
    e.preventDefault();
    getJobs(filters);
  };

  const clearFilters = () => {
    setFilters({
      search: '',
      jobType: '',
      location: ''
    });
    getJobs();
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="job-list">
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Browse Jobs</h1>
        <p style={{ color: '#6c757d', fontSize: '1.1rem' }}>
          Discover opportunities that match your skills and career goals
        </p>
      </div>

      {/* Search and Filters */}
      <div className="card" style={{ marginBottom: '2rem' }}>
        <div className="card-body">
          <form onSubmit={handleSearch}>
            <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
              <div style={{ flex: 1 }}>
                <input
                  type="text"
                  name="search"
                  placeholder="Search jobs, companies, or keywords..."
                  value={filters.search}
                  onChange={handleFilterChange}
                  className="form-control"
                />
              </div>
              <button type="submit" className="btn btn-primary">
                <FaSearch />
              </button>
              <button
                type="button"
                onClick={() => setShowFilters(!showFilters)}
                className="btn btn-outline"
              >
                <FaFilter />
                Filters
              </button>
            </div>

            {showFilters && (
              <div style={{ 
                borderTop: '1px solid #dee2e6', 
                paddingTop: '1rem',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '1rem'
              }}>
                <div>
                  <label className="form-label">Job Type</label>
                  <select
                    name="jobType"
                    value={filters.jobType}
                    onChange={handleFilterChange}
                    className="form-select"
                  >
                    <option value="">All Types</option>
                    <option value="Full-time">Full-time</option>
                    <option value="Part-time">Part-time</option>
                    <option value="Contract">Contract</option>
                    <option value="Internship">Internship</option>
                  </select>
                </div>
                <div>
                  <label className="form-label">Location</label>
                  <input
                    type="text"
                    name="location"
                    placeholder="City, State, or Remote"
                    value={filters.location}
                    onChange={handleFilterChange}
                    className="form-control"
                  />
                </div>
                <div style={{ display: 'flex', alignItems: 'end', gap: '0.5rem' }}>
                  <button type="button" onClick={clearFilters} className="btn btn-outline">
                    Clear Filters
                  </button>
                </div>
              </div>
            )}
          </form>
        </div>
      </div>

      {/* Job Results */}
      <div style={{ marginBottom: '1rem' }}>
        <p style={{ color: '#6c757d' }}>
          {loading ? 'Loading jobs...' : `${jobs.length} job${jobs.length !== 1 ? 's' : ''} found`}
        </p>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '3rem' }}>
          <div style={{ fontSize: '1.2rem', color: '#6c757d' }}>Loading jobs...</div>
        </div>
      ) : jobs.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '3rem' }}>
          <FaBriefcase style={{ fontSize: '4rem', color: '#6c757d', marginBottom: '1rem' }} />
          <h3 style={{ marginBottom: '1rem' }}>No jobs found</h3>
          <p style={{ color: '#6c757d', marginBottom: '2rem' }}>
            Try adjusting your search criteria or check back later for new opportunities.
          </p>
          <button onClick={clearFilters} className="btn btn-primary">
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-2">
          {jobs.map(job => (
            <div key={job.id} className="card job-card">
              <div className="card-body">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                  <div style={{ flex: 1 }}>
                    <h3 className="job-title">{job.title}</h3>
                    <p className="job-company">{job.company}</p>
                  </div>
                  <span className="job-type">{job.jobType}</span>
                </div>
                
                <div style={{ marginBottom: '1rem' }}>
                  <p style={{ color: '#6c757d', marginBottom: '0.5rem' }}>
                    <FaMapMarkerAlt style={{ marginRight: '8px', color: '#dc3545' }} />
                    {job.location}
                  </p>
                  <p className="job-salary">{job.salary}</p>
                </div>
                
                <p style={{ 
                  color: '#6c757d', 
                  fontSize: '0.9rem',
                  marginBottom: '1rem',
                  display: '-webkit-box',
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: 'vertical',
                  overflow: 'hidden'
                }}>
                  {job.description}
                </p>
                
                <div style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center',
                  fontSize: '0.8rem',
                  color: '#6c757d'
                }}>
                  <span>Posted {formatDate(job.createdAt)}</span>
                  <Link to={`/jobs/${job.id}`} className="btn btn-primary">
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default JobList; 