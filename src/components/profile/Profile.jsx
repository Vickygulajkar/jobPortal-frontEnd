import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { toast } from 'react-toastify';
import { FaUser, FaEdit, FaSave, FaTimes } from 'react-icons/fa';

const Profile = () => {
  const { user, updateProfile } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    skills: '',
    experience: '',
    resume: null
  });

  // Extract actual user data (since it's nested inside user.data)
  const userData = user?.data || {};

  // Populate form data when user is available
  useEffect(() => {
    if (userData) {
      setFormData({
        name: userData.name || '',
        email: userData.email || '',
        skills: userData.skills?.join(', ') || '',
        experience: userData.experience || '',
        resume: null
      });
    }
  }, [userData]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: files ? files[0] : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const profileData = {
        ...formData,
        skills: formData.skills
          .split(',')
          .map(skill => skill.trim())
          .filter(skill => skill)
      };
      await updateProfile(profileData);
      setIsEditing(false);
      toast.success('Profile updated successfully!');
    } catch (error) {
      toast.error('Failed to update profile');
    }
  };

  if (!userData || !userData.name) {
    return <div className="container">Loading...</div>;
  }

  return (
    <div className="container">
      <div className="profile-container">
        <div className="profile-header">
          <h1><FaUser /> Profile</h1>
          <button
            className={`btn ${isEditing ? 'btn-secondary' : 'btn-primary'}`}
            onClick={() => setIsEditing(!isEditing)}
          >
            {isEditing ? <><FaTimes /> Cancel</> : <><FaEdit /> Edit Profile</>}
          </button>
        </div>

        <div className="profile-content">
          <div className="profile-info">
            {/* Name */}
            <div className="info-group">
              <label>Name:</label>
              {isEditing ? (
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="form-input"
                />
              ) : (
                <span>{userData.name}</span>
              )}
            </div>

            {/* Email */}
            <div className="info-group">
              <label>Email:</label>
              {isEditing ? (
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="form-input"
                />
              ) : (
                <span>{userData.email}</span>
              )}
            </div>

            {/* Role */}
            <div className="info-group">
              <label>Role:</label>
              <span className="role-badge">{userData.role}</span>
            </div>

            {/* Jobseeker Info */}
            {userData.role === 'jobseeker' && (
              <>
                <div className="info-group">
                  <label>Skills:</label>
                  {isEditing ? (
                    <textarea
                      name="skills"
                      value={formData.skills}
                      onChange={handleChange}
                      className="form-input"
                      placeholder="Enter skills separated by commas"
                    />
                  ) : (
                    <span>{userData.skills?.length ? userData.skills.join(', ') : 'No skills listed'}</span>
                  )}
                </div>

                <div className="info-group">
                  <label>Experience:</label>
                  {isEditing ? (
                    <textarea
                      name="experience"
                      value={formData.experience}
                      onChange={handleChange}
                      className="form-input"
                      placeholder="Describe your experience"
                    />
                  ) : (
                    <span>{userData.experience || 'No experience listed'}</span>
                  )}
                </div>

                <div className="info-group">
                  <label>Resume:</label>
                  {isEditing ? (
                    <input
                      type="file"
                      name="resume"
                      onChange={handleChange}
                      accept=".pdf,.doc,.docx"
                      className="form-input"
                    />
                  ) : (
                    <span>{userData.resume ? 'Resume uploaded' : 'No resume uploaded'}</span>
                  )}
                </div>
              </>
            )}

            {/* Employer Info */}
            {userData.role === 'employer' && (
              <div className="info-group">
                <label>Company:</label>
                <span>{userData.company || 'No company listed'}</span>
              </div>
            )}
          </div>

          {/* Save Button in Edit Mode */}
          {isEditing && (
            <form onSubmit={handleSubmit} className="profile-form">
              <button type="submit" className="btn btn-primary">
                <FaSave /> Save Changes
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
