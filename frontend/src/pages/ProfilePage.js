// src/pages/ProfilePage.js - COMPLETE VERSION WITH ALL FIELDS

import React, { useState, useEffect } from 'react';
import { profileAPI } from '../services/api';
import { toast } from 'react-toastify';
import Navbar from '../components/Navbar';
import { User, Save, Plus, Trash2, Briefcase, GraduationCap, Award } from 'lucide-react';

const ProfilePage = () => {
  const [profile, setProfile] = useState({
    full_name: '',
    phone: '',
    email: '',
    address: '',
    linkedin_url: '',
    github_url: '',
    portfolio_url: '',
    current_job_title: '',
    summary: '',
    skills: [],
    languages: [],
    education: [],
    work_experience: [],
    certifications: [],
    projects: [],
    achievements: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await profileAPI.getProfile();
      const data = response.data;
      
      // Ensure arrays are initialized
      setProfile({
        full_name: data.full_name || '',
        phone: data.phone || '',
        email: data.email || '',
        address: data.address || '',
        linkedin_url: data.linkedin_url || '',
        github_url: data.github_url || '',
        portfolio_url: data.portfolio_url || '',
        current_job_title: data.current_job_title || '',
        summary: data.summary || '',
        skills: Array.isArray(data.skills) ? data.skills : [],
        languages: Array.isArray(data.languages) ? data.languages : [],
        education: Array.isArray(data.education) ? data.education : [],
        work_experience: Array.isArray(data.work_experience) ? data.work_experience : [],
        certifications: Array.isArray(data.certifications) ? data.certifications : [],
        projects: Array.isArray(data.projects) ? data.projects : [],
        achievements: Array.isArray(data.achievements) ? data.achievements : []
      });
    } catch (error) {
      toast.error('Failed to load profile');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleArrayChange = (field, index, value) => {
    const newArray = [...profile[field]];
    newArray[index] = value;
    setProfile({ ...profile, [field]: newArray });
  };

  const handleObjectArrayChange = (field, index, key, value) => {
    const newArray = [...profile[field]];
    newArray[index] = { ...newArray[index], [key]: value };
    setProfile({ ...profile, [field]: newArray });
  };

  const handleArrayAdd = (field, defaultValue = '') => {
    setProfile({ ...profile, [field]: [...profile[field], defaultValue] });
  };

  const handleArrayRemove = (field, index) => {
    const newArray = profile[field].filter((_, i) => i !== index);
    setProfile({ ...profile, [field]: newArray });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await profileAPI.updateProfile(profile);
      toast.success('Profile updated successfully!');
    } catch (error) {
      toast.error('Failed to update profile');
      console.error(error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-5xl mx-auto px-4 py-8">
        <div className="mb-6 flex justify-between items-center">
          <div className="flex items-center">
            <User className="h-8 w-8 text-blue-600 mr-3" />
            <h1 className="text-3xl font-bold text-gray-900">My Profile</h1>
          </div>
          <button
            onClick={handleSubmit}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition flex items-center"
          >
            <Save className="h-5 w-5 mr-2" />
            Save Profile
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Personal Information */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
              <User className="h-6 w-6 mr-2 text-blue-600" />
              Personal Information
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Full Name *</label>
                <input
                  type="text"
                  name="full_name"
                  value={profile.full_name}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email *</label>
                <input
                  type="email"
                  name="email"
                  value={profile.email}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="john@example.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Phone *</label>
                <input
                  type="tel"
                  name="phone"
                  value={profile.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="+1 234 567 8900"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Current Job Title</label>
                <input
                  type="text"
                  name="current_job_title"
                  value={profile.current_job_title}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Software Engineer"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">LinkedIn URL</label>
                <input
                  type="url"
                  name="linkedin_url"
                  value={profile.linkedin_url}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="https://linkedin.com/in/johndoe"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">GitHub URL</label>
                <input
                  type="url"
                  name="github_url"
                  value={profile.github_url}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="https://github.com/johndoe"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Portfolio URL</label>
                <input
                  type="url"
                  name="portfolio_url"
                  value={profile.portfolio_url}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="https://johndoe.com"
                />
              </div>
            </div>
            <div className="mt-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">Address</label>
              <input
                type="text"
                name="address"
                value={profile.address}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="123 Main St, City, State, ZIP"
              />
            </div>
            <div className="mt-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">Professional Summary</label>
              <textarea
                name="summary"
                value={profile.summary}
                onChange={handleChange}
                rows={4}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Brief professional summary highlighting your expertise and career goals..."
              />
            </div>
          </div>

          {/* Education */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
              <GraduationCap className="h-6 w-6 mr-2 text-blue-600" />
              Education
            </h2>
            <div className="space-y-4">
              {profile.education.map((edu, index) => (
                <div key={index} className="p-4 border-2 border-gray-200 rounded-lg">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Degree *</label>
                      <input
                        type="text"
                        value={edu.degree || ''}
                        onChange={(e) => handleObjectArrayChange('education', index, 'degree', e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                        placeholder="Bachelor of Science"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Field of Study *</label>
                      <input
                        type="text"
                        value={edu.field || ''}
                        onChange={(e) => handleObjectArrayChange('education', index, 'field', e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                        placeholder="Computer Science"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Institution *</label>
                      <input
                        type="text"
                        value={edu.institution || ''}
                        onChange={(e) => handleObjectArrayChange('education', index, 'institution', e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                        placeholder="University Name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Year</label>
                      <input
                        type="text"
                        value={edu.year || ''}
                        onChange={(e) => handleObjectArrayChange('education', index, 'year', e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                        placeholder="2020"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">GPA (Optional)</label>
                      <input
                        type="text"
                        value={edu.gpa || ''}
                        onChange={(e) => handleObjectArrayChange('education', index, 'gpa', e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                        placeholder="3.8/4.0"
                      />
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleArrayRemove('education', index)}
                    className="mt-3 text-red-600 hover:text-red-800 flex items-center text-sm"
                  >
                    <Trash2 className="h-4 w-4 mr-1" />
                    Remove Education
                  </button>
                </div>
              ))}
              <button
                type="button"
                onClick={() => handleArrayAdd('education', { degree: '', institution: '', year: '', gpa: '', field: '' })}
                className="px-4 py-2 text-blue-600 border-2 border-blue-600 rounded-lg hover:bg-blue-50 transition flex items-center"
              >
                <Plus className="h-5 w-5 mr-2" />
                Add Education
              </button>
            </div>
          </div>

          {/* Work Experience */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
              <Briefcase className="h-6 w-6 mr-2 text-blue-600" />
              Work Experience
            </h2>
            <div className="space-y-4">
              {profile.work_experience.map((exp, index) => (
                <div key={index} className="p-4 border-2 border-gray-200 rounded-lg">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Job Title *</label>
                      <input
                        type="text"
                        value={exp.title || ''}
                        onChange={(e) => handleObjectArrayChange('work_experience', index, 'title', e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                        placeholder="Software Engineer"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Company *</label>
                      <input
                        type="text"
                        value={exp.company || ''}
                        onChange={(e) => handleObjectArrayChange('work_experience', index, 'company', e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                        placeholder="Company Name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Duration</label>
                      <input
                        type="text"
                        value={exp.duration || ''}
                        onChange={(e) => handleObjectArrayChange('work_experience', index, 'duration', e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                        placeholder="Jan 2020 - Dec 2023"
                      />
                    </div>
                  </div>
                  <div className="mt-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Description/Achievements</label>
                    <textarea
                      value={exp.description || ''}
                      onChange={(e) => handleObjectArrayChange('work_experience', index, 'description', e.target.value)}
                      rows={3}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                      placeholder="Key responsibilities and achievements..."
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => handleArrayRemove('work_experience', index)}
                    className="mt-3 text-red-600 hover:text-red-800 flex items-center text-sm"
                  >
                    <Trash2 className="h-4 w-4 mr-1" />
                    Remove Experience
                  </button>
                </div>
              ))}
              <button
                type="button"
                onClick={() => handleArrayAdd('work_experience', { title: '', company: '', duration: '', description: '' })}
                className="px-4 py-2 text-blue-600 border-2 border-blue-600 rounded-lg hover:bg-blue-50 transition flex items-center"
              >
                <Plus className="h-5 w-5 mr-2" />
                Add Work Experience
              </button>
            </div>
          </div>

          {/* Certifications */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
              <Award className="h-6 w-6 mr-2 text-blue-600" />
              Certifications
            </h2>
            <div className="space-y-4">
              {profile.certifications.map((cert, index) => (
                <div key={index} className="p-4 border-2 border-gray-200 rounded-lg">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Certification Name *</label>
                      <input
                        type="text"
                        value={cert.name || ''}
                        onChange={(e) => handleObjectArrayChange('certifications', index, 'name', e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                        placeholder="AWS Certified Solutions Architect"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Issuing Organization</label>
                      <input
                        type="text"
                        value={cert.issuer || ''}
                        onChange={(e) => handleObjectArrayChange('certifications', index, 'issuer', e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                        placeholder="Amazon Web Services"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Year</label>
                      <input
                        type="text"
                        value={cert.year || ''}
                        onChange={(e) => handleObjectArrayChange('certifications', index, 'year', e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                        placeholder="2023"
                      />
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleArrayRemove('certifications', index)}
                    className="mt-3 text-red-600 hover:text-red-800 flex items-center text-sm"
                  >
                    <Trash2 className="h-4 w-4 mr-1" />
                    Remove Certification
                  </button>
                </div>
              ))}
              <button
                type="button"
                onClick={() => handleArrayAdd('certifications', { name: '', issuer: '', year: '' })}
                className="px-4 py-2 text-blue-600 border-2 border-blue-600 rounded-lg hover:bg-blue-50 transition flex items-center"
              >
                <Plus className="h-5 w-5 mr-2" />
                Add Certification
              </button>
            </div>
          </div>

          {/* Skills */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Technical Skills</h2>
            <div className="space-y-2">
              {profile.skills.map((skill, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <input
                    type="text"
                    value={skill}
                    onChange={(e) => handleArrayChange('skills', index, e.target.value)}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    placeholder="e.g., Python, React, AWS"
                  />
                  <button
                    type="button"
                    onClick={() => handleArrayRemove('skills', index)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                  >
                    <Trash2 className="h-5 w-5" />
                  </button>
                </div>
              ))}
              <button
                type="button"
                onClick={() => handleArrayAdd('skills', '')}
                className="px-4 py-2 text-blue-600 border-2 border-blue-600 rounded-lg hover:bg-blue-50 transition flex items-center"
              >
                <Plus className="h-5 w-5 mr-2" />
                Add Skill
              </button>
            </div>
          </div>

          {/* Languages */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Languages</h2>
            <div className="space-y-2">
              {profile.languages.map((lang, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <input
                    type="text"
                    value={lang}
                    onChange={(e) => handleArrayChange('languages', index, e.target.value)}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    placeholder="e.g., English, Spanish"
                  />
                  <button
                    type="button"
                    onClick={() => handleArrayRemove('languages', index)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                  >
                    <Trash2 className="h-5 w-5" />
                  </button>
                </div>
              ))}
              <button
                type="button"
                onClick={() => handleArrayAdd('languages', '')}
                className="px-4 py-2 text-blue-600 border-2 border-blue-600 rounded-lg hover:bg-blue-50 transition flex items-center"
              >
                <Plus className="h-5 w-5 mr-2" />
                Add Language
              </button>
            </div>
          </div>

          {/* Save Button */}
          <div className="flex justify-end">
            <button
              type="submit"
              className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition flex items-center text-lg font-semibold"
            >
              <Save className="h-5 w-5 mr-2" />
              Save Profile
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProfilePage;
