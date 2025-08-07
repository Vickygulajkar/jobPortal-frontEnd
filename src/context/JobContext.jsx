import React, { createContext, useContext, useState, useEffect } from 'react';
import { toast } from 'react-toastify';

const JobContext = createContext();

export const useJobs = () => {
  const context = useContext(JobContext);
  if (!context) {
    throw new Error('useJobs must be used within a JobProvider');
  }
  return context;
};

export const JobProvider = ({ children }) => {
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(false);

  // Mock data for demonstration
  const mockJobs = [
    {
      id: '1',
      title: 'Senior React Developer',
      description: 'We are looking for an experienced React developer to join our team. You will be responsible for building user interfaces and implementing new features.',
      company: 'TechCorp Inc.',
      location: 'New York, NY',
      salary: '$80,000 - $120,000',
      jobType: 'Full-time',
      postedBy: 'employer@example.com',
      createdAt: '2024-01-15T10:00:00Z',
      requirements: ['React', 'JavaScript', 'TypeScript', '5+ years experience'],
      benefits: ['Health insurance', '401k', 'Remote work', 'Flexible hours']
    },
    {
      id: '2',
      title: 'Frontend Developer',
      description: 'Join our growing team as a Frontend Developer. You will work on exciting projects and help shape the future of our products.',
      company: 'StartupXYZ',
      location: 'San Francisco, CA',
      salary: '$70,000 - $100,000',
      jobType: 'Full-time',
      postedBy: 'employer@example.com',
      createdAt: '2024-01-14T15:30:00Z',
      requirements: ['HTML', 'CSS', 'JavaScript', 'React', '2+ years experience'],
      benefits: ['Stock options', 'Health insurance', 'Unlimited PTO']
    },
    {
      id: '3',
      title: 'UI/UX Designer',
      description: 'We need a creative UI/UX Designer to help us create beautiful and intuitive user experiences.',
      company: 'Design Studio Pro',
      location: 'Austin, TX',
      salary: '$60,000 - $90,000',
      jobType: 'Contract',
      postedBy: 'employer@example.com',
      createdAt: '2024-01-13T09:15:00Z',
      requirements: ['Figma', 'Adobe Creative Suite', 'User research', '3+ years experience'],
      benefits: ['Flexible schedule', 'Remote work', 'Professional development']
    },
    {
      id: '4',
      title: 'Backend Developer',
      description: 'Looking for a skilled Backend Developer to build robust APIs and scalable systems.',
      company: 'DataTech Solutions',
      location: 'Seattle, WA',
      salary: '$85,000 - $130,000',
      jobType: 'Full-time',
      postedBy: 'employer@example.com',
      createdAt: '2024-01-12T14:20:00Z',
      requirements: ['Node.js', 'Python', 'PostgreSQL', 'AWS', '4+ years experience'],
      benefits: ['Competitive salary', 'Health benefits', '401k matching', 'Remote work']
    },
    {
      id: '5',
      title: 'DevOps Engineer',
      description: 'Join our DevOps team to help us build and maintain our infrastructure and deployment pipelines.',
      company: 'CloudFirst Inc.',
      location: 'Denver, CO',
      salary: '$90,000 - $140,000',
      jobType: 'Full-time',
      postedBy: 'employer@example.com',
      createdAt: '2024-01-11T11:45:00Z',
      requirements: ['Docker', 'Kubernetes', 'AWS', 'CI/CD', '3+ years experience'],
      benefits: ['Health insurance', '401k', 'Professional development', 'Remote work']
    }
  ];

  const mockApplications = [
    {
      id: '1',
      jobId: '1',
      userId: '1',
      status: 'pending',
      appliedAt: '2024-01-16T10:00:00Z',
      job: mockJobs[0],
      user: {
        name: 'John Doe',
        email: 'john@example.com'
      }
    },
    {
      id: '2',
      jobId: '2',
      userId: '1',
      status: 'approved',
      appliedAt: '2024-01-15T14:30:00Z',
      job: mockJobs[1],
      user: {
        name: 'John Doe',
        email: 'john@example.com'
      }
    }
  ];

  useEffect(() => {
    // Load mock data
    setJobs(mockJobs);
    setApplications(mockApplications);
  }, []);

  const getJobs = async (filters = {}) => {
    setLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      
      let filteredJobs = [...mockJobs];
      
      if (filters.search) {
        filteredJobs = filteredJobs.filter(job => 
          job.title.toLowerCase().includes(filters.search.toLowerCase()) ||
          job.company.toLowerCase().includes(filters.search.toLowerCase()) ||
          job.location.toLowerCase().includes(filters.search.toLowerCase())
        );
      }
      
      if (filters.jobType) {
        filteredJobs = filteredJobs.filter(job => job.jobType === filters.jobType);
      }
      
      if (filters.location) {
        filteredJobs = filteredJobs.filter(job => 
          job.location.toLowerCase().includes(filters.location.toLowerCase())
        );
      }
      
      setJobs(filteredJobs);
      return filteredJobs;
    } catch (error) {
      toast.error('Failed to fetch jobs');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const getJobById = async (id) => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 300));
      const job = mockJobs.find(job => job.id === id);
      if (!job) {
        throw new Error('Job not found');
      }
      return job;
    } catch (error) {
      toast.error('Failed to fetch job details');
      throw error;
    }
  };

  const createJob = async (jobData) => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const newJob = {
        id: Date.now().toString(),
        ...jobData,
        createdAt: new Date().toISOString(),
        postedBy: 'employer@example.com'
      };
      
      setJobs(prev => [newJob, ...prev]);
      toast.success('Job posted successfully!');
      return newJob;
    } catch (error) {
      toast.error('Failed to post job');
      throw error;
    }
  };

  const updateJob = async (id, jobData) => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      
      setJobs(prev => prev.map(job => 
        job.id === id ? { ...job, ...jobData, updatedAt: new Date().toISOString() } : job
      ));
      
      toast.success('Job updated successfully!');
    } catch (error) {
      toast.error('Failed to update job');
      throw error;
    }
  };

  const deleteJob = async (id) => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 300));
      
      setJobs(prev => prev.filter(job => job.id !== id));
      toast.success('Job deleted successfully!');
    } catch (error) {
      toast.error('Failed to delete job');
      throw error;
    }
  };

  const applyForJob = async (jobId, userId) => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const job = mockJobs.find(j => j.id === jobId);
      const user = JSON.parse(localStorage.getItem('user'));
      
      const newApplication = {
        id: Date.now().toString(),
        jobId,
        userId,
        status: 'pending',
        appliedAt: new Date().toISOString(),
        job,
        user: {
          name: user.name,
          email: user.email
        }
      };
      
      setApplications(prev => [...prev, newApplication]);
      toast.success('Application submitted successfully!');
      return newApplication;
    } catch (error) {
      toast.error('Failed to submit application');
      throw error;
    }
  };

  const getApplications = async (filters = {}) => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 300));
      
      let filteredApplications = [...mockApplications];
      
      if (filters.jobId) {
        filteredApplications = filteredApplications.filter(app => app.jobId === filters.jobId);
      }
      
      if (filters.userId) {
        filteredApplications = filteredApplications.filter(app => app.userId === filters.userId);
      }
      
      if (filters.status) {
        filteredApplications = filteredApplications.filter(app => app.status === filters.status);
      }
      
      return filteredApplications;
    } catch (error) {
      toast.error('Failed to fetch applications');
      throw error;
    }
  };

  const updateApplicationStatus = async (applicationId, status) => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 300));
      
      setApplications(prev => prev.map(app => 
        app.id === applicationId ? { ...app, status } : app
      ));
      
      toast.success('Application status updated successfully!');
    } catch (error) {
      toast.error('Failed to update application status');
      throw error;
    }
  };

  const value = {
    jobs,
    applications,
    loading,
    getJobs,
    getJobById,
    createJob,
    updateJob,
    deleteJob,
    applyForJob,
    getApplications,
    updateApplicationStatus,
  };

  return (
    <JobContext.Provider value={value}>
      {children}
    </JobContext.Provider>
  );
}; 