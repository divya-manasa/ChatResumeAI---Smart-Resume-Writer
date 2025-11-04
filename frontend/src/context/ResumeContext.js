import React, { createContext, useState, useContext } from 'react';
import { resumeAPI, templateAPI } from '../services/api';
import { toast } from 'react-toastify';

const ResumeContext = createContext();

export const useResume = () => {
  const context = useContext(ResumeContext);
  if (!context) {
    throw new Error('useResume must be used within ResumeProvider');
  }
  return context;
};

export const ResumeProvider = ({ children }) => {
  const [resumes, setResumes] = useState([]);
  const [currentResume, setCurrentResume] = useState(null);
  const [templates, setTemplates] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchResumes = async () => {
    setLoading(true);
    try {
      const response = await resumeAPI.listResumes();
      setResumes(response.data);
    } catch (error) {
      toast.error('Failed to fetch resumes');
    } finally {
      setLoading(false);
    }
  };

  const fetchTemplates = async () => {
    try {
      const response = await templateAPI.getTemplates();
      setTemplates(response.data);
    } catch (error) {
      toast.error('Failed to fetch templates');
    }
  };

  const createResume = async (data) => {
    setLoading(true);
    try {
      const response = await resumeAPI.generateResume(data);
      setCurrentResume(response.data);
      toast.success('Resume generated successfully!');
      return response.data;
    } catch (error) {
      toast.error('Failed to generate resume');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const updateResume = async (id, data) => {
    setLoading(true);
    try {
      const response = await resumeAPI.updateResume(id, data);
      setCurrentResume(response.data);
      toast.success('Resume updated successfully!');
      return response.data;
    } catch (error) {
      toast.error('Failed to update resume');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const deleteResume = async (id) => {
    try {
      await resumeAPI.deleteResume(id);
      setResumes(resumes.filter(r => r.id !== id));
      toast.success('Resume deleted successfully!');
    } catch (error) {
      toast.error('Failed to delete resume');
    }
  };

  const analyzeResume = async (id, jobDescription) => {
    setLoading(true);
    try {
      const response = await resumeAPI.analyzeResume(id, jobDescription);
      toast.success('Analysis complete!');
      return response.data;
    } catch (error) {
      toast.error('Failed to analyze resume');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const exportResume = async (id) => {
    try {
      const response = await resumeAPI.exportResume(id);
      toast.success('PDF generated! Downloading...');
      return response.data.pdf_url;
    } catch (error) {
      toast.error('Failed to export resume');
      throw error;
    }
  };

  const value = {
    resumes,
    currentResume,
    templates,
    loading,
    fetchResumes,
    fetchTemplates,
    createResume,
    updateResume,
    deleteResume,
    analyzeResume,
    exportResume,
    setCurrentResume
  };

  return <ResumeContext.Provider value={value}>{children}</ResumeContext.Provider>;
};
