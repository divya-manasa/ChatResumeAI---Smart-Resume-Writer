import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { resumeAPI } from '../services/api';
import { toast } from 'react-toastify';
import Navbar from '../components/Navbar';
import { Save, Plus, Trash2 } from 'lucide-react';

const EditResume = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(true);

  // ✅ Fetch resume on mount
  useEffect(() => {
    const fetchResume = async () => {
      try {
        const response = await resumeAPI.getResume(id);
        setResume(response.data);
      } catch (error) {
        console.error('Error fetching resume:', error);
        toast.error('Failed to load resume');
      } finally {
        setLoading(false);
      }
    };

    fetchResume();
  }, [id]);

  // ✅ Update text-based content
  const handleContentChange = (section, value) => {
    setResume((prev) => ({
      ...prev,
      content: { ...prev.content, [section]: value },
    }));
  };

  // ✅ Add array item
  const handleArrayAdd = (section, newItem) => {
    const currentArray = resume.content[section] || [];
    handleContentChange(section, [...currentArray, newItem]);
  };

  // ✅ Remove array item
  const handleArrayRemove = (section, index) => {
    const currentArray = resume.content[section] || [];
    handleContentChange(
      section,
      currentArray.filter((_, i) => i !== index)
    );
  };

  // ✅ Save changes
  const handleSave = async () => {
    try {
      await resumeAPI.updateResume(id, { content: resume.content });
      toast.success('Resume updated successfully!');
      navigate(`/resume/view/${id}`);
    } catch (error) {
      console.error('Error updating resume:', error);
      toast.error('Failed to update resume');
    }
  };

  // ✅ Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading resume...</p>
        </div>
      </div>
    );
  }

  // ✅ Resume not found
  if (!resume) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center text-gray-600">
        Resume not found
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-5xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-6 flex justify-between items-center">
          <h1 className="text-3xl font-bold text-gray-900">Edit Resume</h1>
          <button
            onClick={handleSave}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition flex items-center"
          >
            <Save className="h-5 w-5 mr-2" />
            Save Changes
          </button>
        </div>

        {/* Resume Editor */}
        <div className="space-y-6">
          {/* Objective */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Objective
            </h2>
            <textarea
              value={resume.content.objective || ''}
              onChange={(e) => handleContentChange('objective', e.target.value)}
              rows={3}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Summary */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Professional Summary
            </h2>
            <textarea
              value={resume.content.summary || ''}
              onChange={(e) => handleContentChange('summary', e.target.value)}
              rows={4}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Skills */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Skills</h2>
            <div className="space-y-2">
              {(resume.content.skills || []).map((skill, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <input
                    type="text"
                    value={skill}
                    onChange={(e) => {
                      const newSkills = [...resume.content.skills];
                      newSkills[index] = e.target.value;
                      handleContentChange('skills', newSkills);
                    }}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg"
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
                className="mt-2 px-4 py-2 text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-50 transition flex items-center"
              >
                <Plus className="h-5 w-5 mr-2" />
                Add Skill
              </button>
            </div>
          </div>

          {/* Experience */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Experience
            </h2>
            <div className="space-y-4">
              {(resume.content.experience || []).map((exp, index) => (
                <div
                  key={index}
                  className="p-4 border border-gray-200 rounded-lg space-y-2"
                >
                  <input
                    type="text"
                    value={exp.title || ''}
                    onChange={(e) => {
                      const newExp = [...resume.content.experience];
                      newExp[index] = { ...exp, title: e.target.value };
                      handleContentChange('experience', newExp);
                    }}
                    placeholder="Job Title"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  />
                  <input
                    type="text"
                    value={exp.company || ''}
                    onChange={(e) => {
                      const newExp = [...resume.content.experience];
                      newExp[index] = { ...exp, company: e.target.value };
                      handleContentChange('experience', newExp);
                    }}
                    placeholder="Company"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  />
                  <input
                    type="text"
                    value={exp.duration || ''}
                    onChange={(e) => {
                      const newExp = [...resume.content.experience];
                      newExp[index] = { ...exp, duration: e.target.value };
                      handleContentChange('experience', newExp);
                    }}
                    placeholder="Duration (e.g., 2020–2023)"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  />
                  <button
                    type="button"
                    onClick={() => handleArrayRemove('experience', index)}
                    className="mt-2 text-red-600 hover:underline"
                  >
                    Remove Experience
                  </button>
                </div>
              ))}

              <button
                type="button"
                onClick={() =>
                  handleArrayAdd('experience', {
                    title: '',
                    company: '',
                    duration: '',
                  })
                }
                className="mt-2 px-4 py-2 text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-50 transition flex items-center"
              >
                <Plus className="h-5 w-5 mr-2" />
                Add Experience
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditResume;
