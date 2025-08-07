import React, { useState, useEffect } from 'react';
import { useJobs } from '../../context/JobContext';
import { useAuth } from '../../context/AuthContext';
import { toast } from 'react-toastify';
import { FaEye, FaCheck, FaTimes, FaDownload, FaFilter } from 'react-icons/fa';

const Applications = () => {
  const { getApplications, updateApplicationStatus } = useJobs();
  const { user } = useAuth();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedJob, setSelectedJob] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    loadApplications();
  }, [selectedJob, statusFilter]);

  const loadApplications = async () => {
    try {
      setLoading(true);
      const data = await getApplications(selectedJob === 'all' ? null : selectedJob);
      setApplications(data);
      
      // Get user's posted jobs for filter
      if (user.role === 'employer') {
        const userJobs = data.map(app => app.job).filter((job, index, self) => 
          self.findIndex(j => j.id === job.id) === index
        );
        setJobs(userJobs);
      }
    } catch (error) {
      toast.error('Failed to load applications');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (applicationId, newStatus) => {
    try {
      await updateApplicationStatus(applicationId, newStatus);
      toast.success(`Application ${newStatus}`);
      loadApplications();
    } catch (error) {
      toast.error('Failed to update application status');
    }
  };

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'pending': return 'status-pending';
      case 'accepted': return 'status-accepted';
      case 'rejected': return 'status-rejected';
      default: return 'status-pending';
    }
  };

  const filteredApplications = applications.filter(app => {
    if (statusFilter !== 'all' && app.status !== statusFilter) return false;
    if (selectedJob !== 'all' && app.job.id !== selectedJob) return false;
    return true;
  });

  if (loading) {
    return <div className="container">Loading applications...</div>;
  }

  return (
    <div className="container">
      <div className="applications-container">
        <div className="applications-header">
          <h1>Job Applications</h1>
          
          <div className="filters">
            <div className="filter-group">
              <label>Job:</label>
              <select 
                value={selectedJob} 
                onChange={(e) => setSelectedJob(e.target.value)}
                className="form-select"
              >
                <option value="all">All Jobs</option>
                {jobs.map(job => (
                  <option key={job.id} value={job.id}>
                    {job.title} - {job.company}
                  </option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <label>Status:</label>
              <select 
                value={statusFilter} 
                onChange={(e) => setStatusFilter(e.target.value)}
                className="form-select"
              >
                <option value="all">All Status</option>
                <option value="pending">Pending</option>
                <option value="accepted">Accepted</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>
          </div>
        </div>

        {filteredApplications.length === 0 ? (
          <div className="no-applications">
            <p>No applications found.</p>
          </div>
        ) : (
          <div className="applications-list">
            {filteredApplications.map(application => (
              <div key={application.id} className="application-card">
                <div className="application-header">
                  <div className="applicant-info">
                    <h3>{application.user.name}</h3>
                    <p className="applicant-email">{application.user.email}</p>
                    <p className="job-title">Applied for: {application.job.title}</p>
                  </div>
                  <div className="application-status">
                    <span className={`status-badge ${getStatusBadgeClass(application.status)}`}>
                      {application.status}
                    </span>
                    <p className="applied-date">
                      Applied: {new Date(application.appliedAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>

                <div className="application-details">
                  {application.user.skills && (
                    <div className="skills-section">
                      <h4>Skills:</h4>
                      <div className="skills-list">
                        {application.user.skills.map((skill, index) => (
                          <span key={index} className="skill-tag">{skill}</span>
                        ))}
                      </div>
                    </div>
                  )}

                  {application.user.experience && (
                    <div className="experience-section">
                      <h4>Experience:</h4>
                      <p>{application.user.experience}</p>
                    </div>
                  )}

                  {application.user.resume && (
                    <div className="resume-section">
                      <h4>Resume:</h4>
                      <button className="btn btn-outline">
                        <FaDownload /> Download Resume
                      </button>
                    </div>
                  )}
                </div>

                {application.status === 'pending' && (
                  <div className="application-actions">
                    <button
                      className="btn btn-success"
                      onClick={() => handleStatusUpdate(application.id, 'accepted')}
                    >
                      <FaCheck /> Accept
                    </button>
                    <button
                      className="btn btn-danger"
                      onClick={() => handleStatusUpdate(application.id, 'rejected')}
                    >
                      <FaTimes /> Reject
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Applications; 