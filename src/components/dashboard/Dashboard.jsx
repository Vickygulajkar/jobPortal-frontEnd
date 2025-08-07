import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useJobs } from '../../context/JobContext';
import { Link } from 'react-router-dom';
import { FaBriefcase, FaUser, FaFileAlt, FaChartBar, FaPlus, FaEye } from 'react-icons/fa';

const Dashboard = () => {
  const { user } = useAuth();
  const { getJobs, getApplications } = useJobs();
  const [stats, setStats] = useState({
    totalJobs: 0,
    myJobs: 0,
    myApplications: 0,
    pendingApplications: 0
  });
  const [recentJobs, setRecentJobs] = useState([]);
  const [recentApplications, setRecentApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      
      // Load all jobs
      const allJobs = await getJobs();
      setStats(prev => ({ ...prev, totalJobs: allJobs.length }));

      if (user.role === 'employer') {
        // For employers: count their posted jobs and applications
        const myJobs = allJobs.filter(job => job.postedBy === user.id);
        setStats(prev => ({ ...prev, myJobs: myJobs.length }));
        setRecentJobs(myJobs.slice(0, 5));

        // Load applications for their jobs
        const applications = await getApplications();
        const myApplications = applications.filter(app => 
          myJobs.some(job => job.id === app.job.id)
        );
        setStats(prev => ({ 
          ...prev, 
          myApplications: myApplications.length,
          pendingApplications: myApplications.filter(app => app.status === 'pending').length
        }));
        setRecentApplications(myApplications.slice(0, 5));
      } else if (user.role === 'jobseeker') {
        // For jobseekers: count their applications
        const applications = await getApplications();
        const myApplications = applications.filter(app => app.user.id === user.id);
        setStats(prev => ({ 
          ...prev, 
          myApplications: myApplications.length,
          pendingApplications: myApplications.filter(app => app.status === 'pending').length
        }));
        setRecentApplications(myApplications.slice(0, 5));
        setRecentJobs(allJobs.slice(0, 5));
      }
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    } finally {
      setLoading(false);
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

  if (loading) {
    return <div className="container">Loading dashboard...</div>;
  }

  return (
    <div className="container">
      <div className="dashboard-container">
        <div className="dashboard-header">
          <h1>Dashboard</h1>
          <p>Welcome back, {user.name}!</p>
        </div>

        {/* Statistics Cards */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">
              <FaBriefcase />
            </div>
            <div className="stat-content">
              <h3>{stats.totalJobs}</h3>
              <p>Total Jobs</p>
            </div>
          </div>

          {user.role === 'employer' && (
            <div className="stat-card">
              <div className="stat-icon">
                <FaFileAlt />
              </div>
              <div className="stat-content">
                <h3>{stats.myJobs}</h3>
                <p>My Posted Jobs</p>
              </div>
            </div>
          )}

          <div className="stat-card">
            <div className="stat-icon">
              <FaUser />
            </div>
            <div className="stat-content">
              <h3>{stats.myApplications}</h3>
              <p>{user.role === 'employer' ? 'Total Applications' : 'My Applications'}</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">
              <FaChartBar />
            </div>
            <div className="stat-content">
              <h3>{stats.pendingApplications}</h3>
              <p>Pending Applications</p>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="quick-actions">
          <h2>Quick Actions</h2>
          <div className="actions-grid">
            {user.role === 'employer' && (
              <Link to="/post-job" className="action-card">
                <FaPlus />
                <h3>Post New Job</h3>
                <p>Create a new job posting</p>
              </Link>
            )}
            
            <Link to="/jobs" className="action-card">
              <FaEye />
              <h3>Browse Jobs</h3>
              <p>View all available jobs</p>
            </Link>

            <Link to="/applications" className="action-card">
              <FaFileAlt />
              <h3>View Applications</h3>
              <p>Manage job applications</p>
            </Link>

            <Link to="/profile" className="action-card">
              <FaUser />
              <h3>Update Profile</h3>
              <p>Edit your profile information</p>
            </Link>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="recent-activity">
          <div className="recent-jobs">
            <h2>Recent Jobs</h2>
            {recentJobs.length === 0 ? (
              <p>No recent jobs</p>
            ) : (
              <div className="jobs-list">
                {recentJobs.map(job => (
                  <div key={job.id} className="job-item">
                    <div className="job-info">
                      <h4>{job.title}</h4>
                      <p>{job.company} • {job.location}</p>
                      <span className="job-type">{job.jobType}</span>
                    </div>
                    <Link to={`/jobs/${job.id}`} className="btn btn-outline">
                      View Details
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="recent-applications">
            <h2>Recent Applications</h2>
            {recentApplications.length === 0 ? (
              <p>No recent applications</p>
            ) : (
              <div className="applications-list">
                {recentApplications.map(application => (
                  <div key={application.id} className="application-item">
                    <div className="application-info">
                      <h4>
                        {user.role === 'employer' 
                          ? application.user.name 
                          : application.job.title
                        }
                      </h4>
                      <p>
                        {user.role === 'employer' 
                          ? `Applied for ${application.job.title}`
                          : `Applied to ${application.job.company}`
                        }
                      </p>
                      <span className={`status-badge ${getStatusBadgeClass(application.status)}`}>
                        {application.status}
                      </span>
                    </div>
                    <span className="application-date">
                      {new Date(application.appliedAt).toLocaleDateString()}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard; 