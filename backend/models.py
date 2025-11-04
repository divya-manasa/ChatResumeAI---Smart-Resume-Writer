# Backend - models.py

from sqlalchemy import Column, Integer, String, Text, DateTime, ForeignKey, JSON, Float
from sqlalchemy.orm import relationship
from datetime import datetime
from database import Base

class User(Base):
    __tablename__ = "users"
    
    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True, nullable=False)
    username = Column(String, nullable=False)
    hashed_password = Column(String, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)
    
    profile = relationship("UserProfile", back_populates="user", uselist=False)
    resumes = relationship("Resume", back_populates="user")

class UserProfile(Base):
    __tablename__ = "user_profiles"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), unique=True)
    
    # Personal Information
    full_name = Column(String, nullable=True)
    phone = Column(String, nullable=True)
    email = Column(String, nullable=True)
    address = Column(String, nullable=True)
    linkedin_url = Column(String, nullable=True)
    github_url = Column(String, nullable=True)
    portfolio_url = Column(String, nullable=True)
    
    # Professional Information
    current_job_title = Column(String, nullable=True)
    summary = Column(Text, nullable=True)
    
    # Education (stored as JSON array)
    education = Column(JSON, nullable=True, default=list)
    # Format: [{"degree": "B.Tech", "institution": "MIT", "year": "2020", "gpa": "3.8", "field": "CS"}]
    
    # Work Experience (stored as JSON array)
    work_experience = Column(JSON, nullable=True, default=list)
    # Format: [{"title": "Software Engineer", "company": "Google", "duration": "2020-2023", "description": "..."}]
    
    # Skills (stored as JSON array)
    skills = Column(JSON, nullable=True, default=list)
    # Format: ["Python", "React", "Node.js"]
    
    # Certifications (stored as JSON array)
    certifications = Column(JSON, nullable=True, default=list)
    # Format: [{"name": "AWS Certified", "issuer": "Amazon", "year": "2023"}]
    
    # Projects (stored as JSON array)
    projects = Column(JSON, nullable=True, default=list)
    # Format: [{"name": "ChatApp", "description": "...", "tech": ["React", "Node"], "url": "..."}]
    
    # Languages
    languages = Column(JSON, nullable=True, default=list)
    # Format: ["English", "Hindi", "Spanish"]
    
    # Additional sections
    achievements = Column(JSON, nullable=True, default=list)
    hobbies = Column(JSON, nullable=True, default=list)
    
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    user = relationship("User", back_populates="profile")

class Resume(Base):
    __tablename__ = "resumes"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    title = Column(String, nullable=False)
    template_id = Column(String, default="classic")
    
    # Resume content (stored as JSON)
    content = Column(JSON, nullable=False)
    # Format: {
    #   "objective": "...",
    #   "skills": [...],
    #   "experience": [...],
    #   "education": [...],
    #   "certifications": [...],
    #   "projects": [...]
    # }
    
    # Job matching
    job_description = Column(Text, nullable=True)
    match_percentage = Column(Float, nullable=True)
    match_analysis = Column(JSON, nullable=True)
    
    # PDF file path
    pdf_path = Column(String, nullable=True)
    
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    user = relationship("User", back_populates="resumes")
