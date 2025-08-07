import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FaBriefcase, FaUser, FaSignOutAlt, FaPlus } from 'react-icons/fa';

const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          <FaBriefcase style={{ marginRight: '8px' }} />
          JobPortal
        </Link>
        
        <ul className="navbar-nav">
          <li>
            <Link to="/" className="nav-link">Home</Link>
          </li>
          <li>
            <Link to="/jobs" className="nav-link">Browse Jobs</Link>
          </li>
          
          {isAuthenticated ? (
            <>
              {user?.role === 'employer' && (
                <li>
                  <Link to="/post-job" className="nav-link">
                    <FaPlus style={{ marginRight: '4px' }} />
                    Post Job
                  </Link>
                </li>
              )}
              
              {user?.role === 'employer' && (
                <li>
                  <Link to="/applications" className="nav-link">Applications</Link>
                </li>
              )}
              
              <li>
                <Link to="/dashboard" className="nav-link">Dashboard</Link>
              </li>
              
              <li>
                <Link to="/profile" className="nav-link">
                  <FaUser style={{ marginRight: '4px' }} />
                  Profile
                </Link>
              </li>
              
              <li>
                <button onClick={handleLogout} className="nav-link" style={{ background: 'none', border: 'none' }}>
                  <FaSignOutAlt style={{ marginRight: '4px' }} />
                  Logout
                </button>
              </li>
            </>
          ) : (
            <>
              <li>
                <Link to="/login" className="btn btn-outline">Login</Link>
              </li>
              <li>
                <Link to="/register" className="btn btn-primary">Register</Link>
              </li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar; 