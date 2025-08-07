import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './App.css';

// Components
import Navbar from './components/Navbar.jsx';
import Home from './components/Home.jsx';
import Login from './components/auth/Login.jsx';
import Register from './components/auth/Register.jsx';
import JobList from './components/jobs/JobList.jsx';
import JobDetail from './components/jobs/JobDetail.jsx';
import PostJob from './components/jobs/PostJob.jsx';
import Profile from './components/profile/Profile.jsx';
import Applications from './components/applications/Applications.jsx';
import Dashboard from './components/dashboard/Dashboard.jsx';

// Context
import { AuthProvider } from './context/AuthContext';
import { JobProvider } from './context/JobContext';

// Protected Route Component
const ProtectedRoute = ({ children, allowedRoles = [] }) => {
  const user = JSON.parse(localStorage.getItem('user'));
  
  if (!user) {
    return <Navigate to="/login" />;
  }
  
  if (allowedRoles.length > 0 && !allowedRoles.includes(user.role)) {
    return <Navigate to="/" />;
  }
  
  return children;
};

function App() {
  return (
    <AuthProvider>
      <JobProvider>
        <Router>
          <div className="App">
            <Navbar />
            <main className="main-content">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/jobs" element={<JobList />} />
                <Route path="/jobs/:id" element={<JobDetail />} />
                <Route 
                  path="/post-job" 
                  element={
                    <ProtectedRoute allowedRoles={['employer', 'admin']}>
                      <PostJob />
                    </ProtectedRoute>
                  } 
                />
                <Route 
                  path="/profile" 
                  element={
                    <ProtectedRoute>
                      <Profile />
                    </ProtectedRoute>
                  } 
                />
                <Route 
                  path="/applications" 
                  element={
                    <ProtectedRoute allowedRoles={['employer', 'admin']}>
                      <Applications />
                    </ProtectedRoute>
                  } 
                />
                <Route 
                  path="/dashboard" 
                  element={
                    <ProtectedRoute>
                      <Dashboard />
                    </ProtectedRoute>
                  } 
                />
              </Routes>
            </main>
            <ToastContainer position="top-right" autoClose={3000} />
          </div>
        </Router>
      </JobProvider>
    </AuthProvider>
  );
}

export default App;
