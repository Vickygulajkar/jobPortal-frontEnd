import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useJobs } from '../../context/JobContext';
import { FaPlus, FaSave, FaTimes } from 'react-icons/fa';

const PostJob = () => {
  const navigate = useNavigate();
  const { createJob } = useJobs();
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    company: '',
    location: '',
    salary: '',
    jobType: 'Full-time',
    requirements: '',
    benefits: ''
  });
  
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Job title is required';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Job description is required';
    } else if (formData.description.length < 50) {
      newErrors.description = 'Description must be at least 50 characters';
    }

    if (!formData.company.trim()) {
      newErrors.company = 'Company name is required';
    }

    if (!formData.location.trim()) {
      newErrors.location = 'Location is required';
    }

    if (!formData.salary.trim()) {
      newErrors.salary = 'Salary information is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setLoading(true);
    try {
      // Convert requirements and benefits strings to arrays
      const jobData = {
        ...formData,
        requirements: formData.requirements ? formData.requirements.split('\n').filter(req => req.trim()) : [],
        benefits: formData.benefits ? formData.benefits.split('\n').filter(benefit => benefit.trim()) : []
      };

      await createJob(jobData);
      navigate('/dashboard');
    } catch (error) {
      console.error('Error creating job:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    navigate('/dashboard');
  };

  return (
    <div className="post-job">
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Post a New Job</h1>
        <p style={{ color: '#6c757d', fontSize: '1.1rem' }}>
          Create a compelling job posting to attract the best candidates
        </p>
      </div>

      <div className="form-container" style={{ maxWidth: '800px' }}>
        <form onSubmit={handleSubmit}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
            <div className="form-group">
              <label className="form-label">Job Title *</label>
              <input
                type="text"
                name="title"
                className={`form-control ${errors.title ? 'error' : ''}`}
                placeholder="e.g., Senior React Developer"
                value={formData.title}
                onChange={handleChange}
                style={errors.title ? { borderColor: '#dc3545' } : {}}
              />
              {errors.title && (
                <small style={{ color: '#dc3545', fontSize: '0.875rem' }}>
                  {errors.title}
                </small>
              )}
            </div>

            <div className="form-group">
              <label className="form-label">Company Name *</label>
              <input
                type="text"
                name="company"
                className={`form-control ${errors.company ? 'error' : ''}`}
                placeholder="e.g., TechCorp Inc."
                value={formData.company}
                onChange={handleChange}
                style={errors.company ? { borderColor: '#dc3545' } : {}}
              />
              {errors.company && (
                <small style={{ color: '#dc3545', fontSize: '0.875rem' }}>
                  {errors.company}
                </small>
              )}
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
            <div className="form-group">
              <label className="form-label">Location *</label>
              <input
                type="text"
                name="location"
                className={`form-control ${errors.location ? 'error' : ''}`}
                placeholder="e.g., New York, NY or Remote"
                value={formData.location}
                onChange={handleChange}
                style={errors.location ? { borderColor: '#dc3545' } : {}}
              />
              {errors.location && (
                <small style={{ color: '#dc3545', fontSize: '0.875rem' }}>
                  {errors.location}
                </small>
              )}
            </div>

            <div className="form-group">
              <label className="form-label">Job Type</label>
              <select
                name="jobType"
                value={formData.jobType}
                onChange={handleChange}
                className="form-select"
              >
                <option value="Full-time">Full-time</option>
                <option value="Part-time">Part-time</option>
                <option value="Contract">Contract</option>
                <option value="Internship">Internship</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Salary *</label>
              <input
                type="text"
                name="salary"
                className={`form-control ${errors.salary ? 'error' : ''}`}
                placeholder="e.g., $80,000 - $120,000"
                value={formData.salary}
                onChange={handleChange}
                style={errors.salary ? { borderColor: '#dc3545' } : {}}
              />
              {errors.salary && (
                <small style={{ color: '#dc3545', fontSize: '0.875rem' }}>
                  {errors.salary}
                </small>
              )}
            </div>
          </div>

          <div className="form-group" style={{ marginBottom: '2rem' }}>
            <label className="form-label">Job Description *</label>
            <textarea
              name="description"
              className={`form-control ${errors.description ? 'error' : ''}`}
              placeholder="Provide a detailed description of the role, responsibilities, and what you're looking for in a candidate..."
              value={formData.description}
              onChange={handleChange}
              rows="6"
              style={errors.description ? { borderColor: '#dc3545' } : {}}
            />
            {errors.description && (
              <small style={{ color: '#dc3545', fontSize: '0.875rem' }}>
                {errors.description}
              </small>
            )}
          </div>

          <div className="form-group" style={{ marginBottom: '2rem' }}>
            <label className="form-label">Requirements (Optional)</label>
            <textarea
              name="requirements"
              className="form-control"
              placeholder="List the key requirements for this position (one per line):&#10;• React experience&#10;• 3+ years of development&#10;• Bachelor's degree"
              value={formData.requirements}
              onChange={handleChange}
              rows="4"
            />
            <small style={{ color: '#6c757d', fontSize: '0.875rem' }}>
              Enter each requirement on a new line
            </small>
          </div>

          <div className="form-group" style={{ marginBottom: '2rem' }}>
            <label className="form-label">Benefits (Optional)</label>
            <textarea
              name="benefits"
              className="form-control"
              placeholder="List the benefits you offer (one per line):&#10;• Health insurance&#10;• 401k matching&#10;• Remote work options"
              value={formData.benefits}
              onChange={handleChange}
              rows="4"
            />
            <small style={{ color: '#6c757d', fontSize: '0.875rem' }}>
              Enter each benefit on a new line
            </small>
          </div>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
            <button
              type="button"
              onClick={handleCancel}
              className="btn btn-outline"
              style={{ padding: '12px 24px' }}
            >
              <FaTimes style={{ marginRight: '8px' }} />
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="btn btn-success"
              style={{ padding: '12px 24px' }}
            >
              {loading ? (
                <>
                  <FaSave style={{ marginRight: '8px' }} />
                  Posting Job...
                </>
              ) : (
                <>
                  <FaPlus style={{ marginRight: '8px' }} />
                  Post Job
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PostJob; 