# Backend - schemas.py

from pydantic import BaseModel, EmailStr, Field
from typing import Optional, List, Dict, Any
from datetime import datetime

# ============ USER SCHEMAS ============

class UserCreate(BaseModel):
    email: EmailStr
    username: str
    password: str

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class UserResponse(BaseModel):
    id: int
    email: str
    username: str
    created_at: datetime
    
    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str

# ============ PROFILE SCHEMAS ============

class EducationItem(BaseModel):
    degree: str
    institution: str
    year: str
    gpa: Optional[str] = None
    field: Optional[str] = None

class WorkExperienceItem(BaseModel):
    title: str
    company: str
    duration: str
    description: str

class CertificationItem(BaseModel):
    name: str
    issuer: str
    year: str

class ProjectItem(BaseModel):
    name: str
    description: str
    tech: List[str]
    url: Optional[str] = None

class ProfileCreate(BaseModel):
    full_name: Optional[str] = None
    phone: Optional[str] = None
    email: Optional[str] = None
    address: Optional[str] = None
    linkedin_url: Optional[str] = None
    github_url: Optional[str] = None
    portfolio_url: Optional[str] = None
    current_job_title: Optional[str] = None
    summary: Optional[str] = None
    education: Optional[List[Dict]] = []
    work_experience: Optional[List[Dict]] = []
    skills: Optional[List[str]] = []
    certifications: Optional[List[Dict]] = []
    projects: Optional[List[Dict]] = []
    languages: Optional[List[str]] = []
    achievements: Optional[List[str]] = []
    hobbies: Optional[List[str]] = []

class ProfileUpdate(ProfileCreate):
    pass

class ProfileResponse(ProfileCreate):
    id: int
    user_id: int
    updated_at: datetime
    
    class Config:
        from_attributes = True

# ============ RESUME SCHEMAS ============

class GenerateResumeRequest(BaseModel):
    job_title: str
    job_description: Optional[str] = None
    template_id: Optional[str] = "classic"

class ResumeCreate(BaseModel):
    title: str
    template_id: str = "classic"
    content: Dict[str, Any]
    job_description: Optional[str] = None

class ResumeUpdate(BaseModel):
    title: Optional[str] = None
    template_id: Optional[str] = None
    content: Optional[Dict[str, Any]] = None
    job_description: Optional[str] = None

class ResumeResponse(BaseModel):
    id: int
    user_id: int
    title: str
    template_id: str
    content: Dict[str, Any]
    job_description: Optional[str] = None
    match_percentage: Optional[float] = None
    match_analysis: Optional[Dict] = None
    pdf_path: Optional[str] = None
    created_at: datetime
    updated_at: datetime
    
    class Config:
        from_attributes = True

class ResumeAnalysis(BaseModel):
    match_percentage: float
    strengths: List[str]
    gaps: List[str]
    recommendations: List[str]

# ============ TEMPLATE SCHEMAS ============

class TemplateResponse(BaseModel):
    id: str
    name: str
    description: str
    preview_url: Optional[str] = None
