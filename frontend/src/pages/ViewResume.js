// src/pages/ViewResume.js - COMPLETE VERSION WITH ALL CONTACT INFO

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { resumeAPI } from '../services/api';
import { toast } from 'react-toastify';
import Navbar from '../components/Navbar';
import { Download, Edit, BarChart3, Loader, Mail, Phone, MapPin, Linkedin, Github } from 'lucide-react';

const ViewResume = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(true);
  const [analyzing, setAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState(null);
  const [jobDescription, setJobDescription] = useState('');

  useEffect(() => {
    fetchResume();
  }, [id]);

  const fetchResume = async () => {
    try {
      const response = await resumeAPI.getResume(id);
      setResume(response.data);
      setJobDescription(response.data.job_description || '');
      setAnalysis(response.data.match_analysis);
    } catch (error) {
      toast.error('Failed to load resume');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleAnalyze = async () => {
    if (!jobDescription.trim()) {
      toast.warning('Please enter a job description');
      return;
    }

    setAnalyzing(true);
    try {
      const result = await resumeAPI.analyzeResume(id, jobDescription);
      setAnalysis(result);
    } catch (error) {
      toast.error('Failed to analyze resume');
      console.error(error);
    } finally {
      setAnalyzing(false);
    }
  };

  const handleExport = async () => {
    try {
      await resumeAPI.exportResume(id);
    } catch (error) {
      toast.error('Failed to export resume');
      console.error(error);
    }
  };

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

  if (!resume) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="max-w-4xl mx-auto px-4 py-8 text-center">
          <p className="text-gray-600">Resume not found</p>
        </div>
      </div>
    );
  }

  const content = resume.content || {};

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-6 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{resume.title}</h1>
            <p className="text-sm text-gray-600 mt-1">Template: {resume.template_id}</p>
          </div>
          <div className="flex space-x-3">
            <button
              onClick={() => navigate(`/resume/edit/${id}`)}
              className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition flex items-center"
            >
              <Edit className="h-5 w-5 mr-2" />
              Edit
            </button>
            <button
              onClick={handleExport}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition flex items-center"
            >
              <Download className="h-5 w-5 mr-2" />
              Export PDF
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Resume Preview */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-lg p-8">
              {/* Header with Contact Info */}
              <div className="mb-6 pb-6 border-b-2 border-blue-600">
                {/* Name */}
                {content.name && (
                  <h2 className="text-4xl font-bold text-gray-900 mb-4">{content.name}</h2>
                )}

                {/* Contact Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
                  {content.email && (
                    <div className="flex items-center text-gray-700">
                      <Mail className="h-4 w-4 mr-2 text-blue-600" />
                      <span>{content.email}</span>
                    </div>
                  )}
                  {content.phone && (
                    <div className="flex items-center text-gray-700">
                      <Phone className="h-4 w-4 mr-2 text-blue-600" />
                      <span>{content.phone}</span>
                    </div>
                  )}
                  {content.address && (
                    <div className="flex items-center text-gray-700">
                      <MapPin className="h-4 w-4 mr-2 text-blue-600" />
                      <span>{content.address}</span>
                    </div>
                  )}
                </div>

                {/* Social Links */}
                <div className="flex flex-wrap gap-4">
                  {content.linkedin_url && (
                    <a
                      href={content.linkedin_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center text-blue-600 hover:text-blue-800"
                    >
                      <Linkedin className="h-4 w-4 mr-1" />
                      <span className="text-sm">LinkedIn</span>
                    </a>
                  )}
                  {content.github_url && (
                    <a
                      href={content.github_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center text-gray-700 hover:text-gray-900"
                    >
                      <Github className="h-4 w-4 mr-1" />
                      <span className="text-sm">GitHub</span>
                    </a>
                  )}
                  {content.portfolio_url && (
                    <a
                      href={content.portfolio_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center text-blue-600 hover:text-blue-800"
                    >
                      <span className="text-sm">Portfolio</span>
                    </a>
                  )}
                </div>
              </div>

              {/* Objective */}
              {content.objective && (
                <div className="mb-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-2 border-b-2 border-blue-600 pb-2">
                    OBJECTIVE
                  </h3>
                  <p className="text-gray-700 leading-relaxed">{content.objective}</p>
                </div>
              )}

              {/* Summary */}
              {content.summary && (
                <div className="mb-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-2 border-b-2 border-blue-600 pb-2">
                    PROFESSIONAL SUMMARY
                  </h3>
                  <p className="text-gray-700 leading-relaxed">{content.summary}</p>
                </div>
              )}

              {/* Skills */}
              {content.skills && content.skills.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-2 border-b-2 border-blue-600 pb-2">
                    SKILLS
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {content.skills.map((skill, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Experience */}
              {content.experience && content.experience.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-3 border-b-2 border-blue-600 pb-2">
                    PROFESSIONAL EXPERIENCE
                  </h3>
                  {content.experience.map((exp, index) => (
                    <div key={index} className="mb-4">
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="font-bold text-gray-900">{exp.title || exp.position}</h4>
                          <p className="text-gray-700">{exp.company}</p>
                        </div>
                        <span className="text-sm text-gray-600">{exp.duration}</span>
                      </div>
                      {exp.achievements && (
                        <ul className="mt-2 list-disc list-inside text-gray-700">
                          {exp.achievements.map((achievement, i) => (
                            <li key={i} className="text-sm">{achievement}</li>
                          ))}
                        </ul>
                      )}
                      {exp.description && (
                        <p className="mt-2 text-gray-700 text-sm">{exp.description}</p>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {/* Education */}
              {content.education && content.education.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-3 border-b-2 border-blue-600 pb-2">
                    EDUCATION
                  </h3>
                  {content.education.map((edu, index) => (
                    <div key={index} className="mb-3">
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="font-bold text-gray-900">
                            {edu.degree} {edu.field ? `- ${edu.field}` : ''}
                          </h4>
                          <p className="text-gray-700">{edu.institution}</p>
                        </div>
                        <span className="text-sm text-gray-600">{edu.year}</span>
                      </div>
                      {edu.gpa && <p className="text-sm text-gray-600">GPA: {edu.gpa}</p>}
                    </div>
                  ))}
                </div>
              )}

              {/* Certifications */}
              {content.certifications && content.certifications.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-3 border-b-2 border-blue-600 pb-2">
                    CERTIFICATIONS
                  </h3>
                  {content.certifications.map((cert, index) => (
                    <div key={index} className="mb-2 text-gray-700">
                      <span className="font-semibold">{cert.name}</span>
                      {cert.issuer && <span> - {cert.issuer}</span>}
                      {cert.year && <span> ({cert.year})</span>}
                    </div>
                  ))}
                </div>
              )}

              {/* Languages */}
              {content.languages && content.languages.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-2 border-b-2 border-blue-600 pb-2">
                    LANGUAGES
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {content.languages.map((lang, index) => (
                      <span key={index} className="text-gray-700">
                        {lang}
                        {index < content.languages.length - 1 ? ' •' : ''}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Projects */}
              {content.projects && content.projects.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-3 border-b-2 border-blue-600 pb-2">
                    PROJECTS
                  </h3>
                  {content.projects.map((project, index) => (
                    <div key={index} className="mb-3">
                      <h4 className="font-semibold text-gray-900">{project.name}</h4>
                      <p className="text-gray-700 text-sm">{project.description}</p>
                      {project.technologies && (
                        <p className="text-sm text-gray-600">
                          Tech: {project.technologies.join(', ')}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Analysis Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-lg p-6 sticky top-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                <BarChart3 className="h-6 w-6 mr-2 text-blue-600" />
                Job Match Analysis
              </h2>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Job Description
                </label>
                <textarea
                  value={jobDescription}
                  onChange={(e) => setJobDescription(e.target.value)}
                  rows={6}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500"
                  placeholder="Paste job description here..."
                />
              </div>

              <button
                onClick={handleAnalyze}
                disabled={analyzing}
                className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition disabled:opacity-50 flex items-center justify-center"
              >
                {analyzing ? (
                  <>
                    <Loader className="animate-spin h-5 w-5 mr-2" />
                    Analyzing...
                  </>
                ) : (
                  'Analyze Match'
                )}
              </button>

              {analysis && (
                <div className="mt-6 space-y-4">
                  {/* Match Score */}
                  <div className="text-center p-4 bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg">
                    <div className="text-4xl font-bold text-blue-600">
                      {analysis.match_percentage}%
                    </div>
                    <p className="text-sm text-gray-600 mt-1">Match Score</p>
                  </div>

                  {/* Strengths */}
                  {analysis.strengths && analysis.strengths.length > 0 && (
                    <div>
                      <h3 className="font-semibold text-green-700 mb-2">Strengths</h3>
                      <ul className="text-sm text-gray-700 space-y-1">
                        {analysis.strengths.map((strength, i) => (
                          <li key={i}>✓ {strength}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Gaps */}
                  {analysis.gaps && analysis.gaps.length > 0 && (
                    <div>
                      <h3 className="font-semibold text-red-700 mb-2">Gaps</h3>
                      <ul className="text-sm text-gray-700 space-y-1">
                        {analysis.gaps.map((gap, i) => (
                          <li key={i}>✗ {gap}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Recommendations */}
                  {analysis.recommendations && analysis.recommendations.length > 0 && (
                    <div>
                      <h3 className="font-semibold text-blue-700 mb-2">Recommendations</h3>
                      <ul className="text-sm text-gray-700 space-y-1">
                        {analysis.recommendations.map((rec, i) => (
                          <li key={i}>• {rec}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewResume;
