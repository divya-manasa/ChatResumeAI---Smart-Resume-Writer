# backend/llm_service.py - UPDATED WITH CONTACT INFO GUARANTEE

import os
from typing import Dict, Any, List
from openai import OpenAI
from dotenv import load_dotenv
import json

load_dotenv()

class LLMService:
    def __init__(self):
        self.client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))
        self.model = "gpt-3.5-turbo"
    
    async def generate_resume(self, job_title: str, profile: Any, job_description: str = None) -> Dict:
        """Generate resume content using LLM based on job title and user profile"""
        
        # First, extract and store all profile data
        profile_data = self._extract_profile_data(profile)
        
        # Build context from user profile
        profile_context = self._build_profile_context(profile)
        
        prompt = f"""You are an expert resume writer. Generate a professional resume for the following:

Job Title: {job_title}
{f'Job Description: {job_description}' if job_description else ''}

User Profile Information:
{profile_context}

Generate a complete resume in JSON format. MUST include ALL contact information in the header:

{{
    "name": "{profile_data.get('full_name', 'Professional')}",
    "email": "{profile_data.get('email', '')}",
    "phone": "{profile_data.get('phone', '')}",
    "address": "{profile_data.get('address', '')}",
    "linkedin_url": "{profile_data.get('linkedin_url', '')}",
    "github_url": "{profile_data.get('github_url', '')}",
    "portfolio_url": "{profile_data.get('portfolio_url', '')}",
    "objective": "A compelling 2-3 sentence career objective tailored to the {job_title} position",
    "summary": "Professional summary highlighting key qualifications (3-4 sentences)",
    "skills": ["skill1", "skill2", "skill3", ...],
    "experience": [
        {{
            "title": "Job Title",
            "company": "Company Name",
            "duration": "Start - End",
            "achievements": ["achievement1", "achievement2", "achievement3"]
        }}
    ],
    "education": [
        {{
            "degree": "Degree Name",
            "institution": "Institution Name",
            "year": "Graduation Year",
            "gpa": "GPA if available",
            "field": "Field of Study"
        }}
    ],
    "certifications": [
        {{
            "name": "Certification Name",
            "issuer": "Issuing Organization",
            "year": "Year"
        }}
    ],
    "projects": [
        {{
            "name": "Project Name",
            "description": "Brief description",
            "technologies": ["tech1", "tech2"],
            "url": "project url if available"
        }}
    ],
    "languages": ["language1", "language2"],
    "achievements": ["achievement1", "achievement2"]
}}

CRITICAL INSTRUCTIONS:
1. YOU MUST use these exact contact details:
   - Name: {profile_data.get('full_name', 'Professional')}
   - Email: {profile_data.get('email', '')}
   - Phone: {profile_data.get('phone', '')}
   - Address: {profile_data.get('address', '')}
   - LinkedIn: {profile_data.get('linkedin_url', '')}
   - GitHub: {profile_data.get('github_url', '')}

2. Use ALL the information provided in the user profile
3. If profile data exists, use it; if not, generate professional content
4. Tailor the objective and summary specifically to the {job_title} position
5. Skills should be highly relevant to the job
6. Use action verbs and quantify achievements where possible
7. Keep it professional and ATS-friendly
8. Return ONLY valid JSON, no additional text or markdown formatting

Return only the JSON object, nothing else."""

        try:
            response = self.client.chat.completions.create(
                model=self.model,
                messages=[
                    {"role": "system", "content": "You are an expert resume writer. You must return only valid JSON without any markdown formatting or additional text. ALWAYS include the contact information provided."},
                    {"role": "user", "content": prompt}
                ],
                temperature=0.7,
                max_tokens=2500
            )
            
            content = response.choices[0].message.content.strip()
            
            # Remove markdown code blocks if present
            if content.startswith("```json"):
                content = content.replace("```json", "").replace("```", "").strip()
            elif content.startswith("```"):
                content = content.replace("```", "").strip()
            
            # Parse JSON response
            resume_data = json.loads(content)
            
            # ENSURE contact info is present - override with actual profile data
            resume_data = self._inject_profile_data(resume_data, profile_data)
            
            # Ensure all required fields exist
            resume_data = self._ensure_required_fields(resume_data, profile_data)
            
            print(f"Resume generated with contact info: {resume_data.get('name')}, {resume_data.get('email')}")
            
            return resume_data
            
        except json.JSONDecodeError as e:
            print(f"JSON parsing error: {str(e)}")
            print(f"Content received: {content}")
            return self._get_fallback_resume(job_title, profile, profile_data)
        except Exception as e:
            print(f"Error generating resume: {str(e)}")
            return self._get_fallback_resume(job_title, profile, profile_data)
    
    def _extract_profile_data(self, profile) -> Dict:
        """Extract all profile data into a dictionary"""
        profile_data = {
            'full_name': getattr(profile, 'full_name', '') if profile else '',
            'email': getattr(profile, 'email', '') if profile else '',
            'phone': getattr(profile, 'phone', '') if profile else '',
            'address': getattr(profile, 'address', '') if profile else '',
            'linkedin_url': getattr(profile, 'linkedin_url', '') if profile else '',
            'github_url': getattr(profile, 'github_url', '') if profile else '',
            'portfolio_url': getattr(profile, 'portfolio_url', '') if profile else '',
            'current_job_title': getattr(profile, 'current_job_title', '') if profile else '',
            'summary': getattr(profile, 'summary', '') if profile else '',
            'skills': getattr(profile, 'skills', []) if profile else [],
            'languages': getattr(profile, 'languages', []) if profile else [],
            'education': getattr(profile, 'education', []) if profile else [],
            'work_experience': getattr(profile, 'work_experience', []) if profile else [],
            'certifications': getattr(profile, 'certifications', []) if profile else [],
            'projects': getattr(profile, 'projects', []) if profile else [],
            'achievements': getattr(profile, 'achievements', []) if profile else [],
        }
        return profile_data
    
    def _inject_profile_data(self, resume_data: Dict, profile_data: Dict) -> Dict:
        """Inject profile data into resume - ensures contact info is present"""
        
        # ALWAYS use actual profile data for contact info
        resume_data['name'] = profile_data['full_name'] or resume_data.get('name', 'Professional')
        resume_data['email'] = profile_data['email'] or resume_data.get('email', '')
        resume_data['phone'] = profile_data['phone'] or resume_data.get('phone', '')
        resume_data['address'] = profile_data['address'] or resume_data.get('address', '')
        resume_data['linkedin_url'] = profile_data['linkedin_url'] or resume_data.get('linkedin_url', '')
        resume_data['github_url'] = profile_data['github_url'] or resume_data.get('github_url', '')
        resume_data['portfolio_url'] = profile_data['portfolio_url'] or resume_data.get('portfolio_url', '')
        
        # Inject arrays from profile if they exist and are not empty
        if profile_data['skills']:
            resume_data['skills'] = profile_data['skills']
        if profile_data['languages']:
            resume_data['languages'] = profile_data['languages']
        if profile_data['education']:
            resume_data['education'] = profile_data['education']
        if profile_data['work_experience']:
            resume_data['experience'] = profile_data['work_experience']
        if profile_data['certifications']:
            resume_data['certifications'] = profile_data['certifications']
        if profile_data['projects']:
            resume_data['projects'] = profile_data['projects']
        if profile_data['achievements']:
            resume_data['achievements'] = profile_data['achievements']
        
        return resume_data
    
    async def analyze_match(self, resume_content: Dict, job_description: str) -> Dict:
        """Analyze how well a resume matches a job description"""
        
        prompt = f"""Analyze how well this resume matches the job description.

Resume Content:
{json.dumps(resume_content, indent=2)}

Job Description:
{job_description}

Provide analysis in JSON format:
{{
    "match_percentage": <number between 0-100>,
    "strengths": ["strength1", "strength2", "strength3"],
    "gaps": ["gap1", "gap2"],
    "recommendations": ["recommendation1", "recommendation2", "recommendation3"],
    "keyword_matches": ["keyword1", "keyword2", "keyword3"],
    "missing_keywords": ["keyword1", "keyword2"]
}}

Be specific and actionable in your analysis. Return ONLY the JSON object."""

        try:
            response = self.client.chat.completions.create(
                model=self.model,
                messages=[
                    {"role": "system", "content": "You are an ATS expert and career counselor. Return only valid JSON."},
                    {"role": "user", "content": prompt}
                ],
                temperature=0.5,
                max_tokens=1500
            )
            
            content = response.choices[0].message.content.strip()
            
            # Remove markdown code blocks if present
            if content.startswith("```json"):
                content = content.replace("```json", "").replace("```", "").strip()
            elif content.startswith("```"):
                content = content.replace("```", "").strip()
            
            analysis = json.loads(content)
            return analysis
            
        except Exception as e:
            print(f"Error analyzing match: {str(e)}")
            return {
                "match_percentage": 0,
                "strengths": ["Unable to analyze at this time"],
                "gaps": ["Please try again"],
                "recommendations": ["Check your job description and resume content"],
                "keyword_matches": [],
                "missing_keywords": []
            }
    
    def _build_profile_context(self, profile) -> str:
        """Build a context string from user profile"""
        if not profile:
            return "No profile information available."
        
        context_parts = []
        
        # Personal Information
        if hasattr(profile, 'full_name') and profile.full_name:
            context_parts.append(f"Full Name: {profile.full_name}")
        if hasattr(profile, 'email') and profile.email:
            context_parts.append(f"Email: {profile.email}")
        if hasattr(profile, 'phone') and profile.phone:
            context_parts.append(f"Phone: {profile.phone}")
        if hasattr(profile, 'address') and profile.address:
            context_parts.append(f"Address: {profile.address}")
        if hasattr(profile, 'linkedin_url') and profile.linkedin_url:
            context_parts.append(f"LinkedIn: {profile.linkedin_url}")
        if hasattr(profile, 'github_url') and profile.github_url:
            context_parts.append(f"GitHub: {profile.github_url}")
        if hasattr(profile, 'portfolio_url') and profile.portfolio_url:
            context_parts.append(f"Portfolio: {profile.portfolio_url}")
        if hasattr(profile, 'current_job_title') and profile.current_job_title:
            context_parts.append(f"Current Role: {profile.current_job_title}")
        if hasattr(profile, 'summary') and profile.summary:
            context_parts.append(f"Professional Summary: {profile.summary}")
        
        # Education
        if hasattr(profile, 'education') and profile.education:
            education_str = json.dumps(profile.education, indent=2)
            context_parts.append(f"Education History:\n{education_str}")
        
        # Work Experience
        if hasattr(profile, 'work_experience') and profile.work_experience:
            experience_str = json.dumps(profile.work_experience, indent=2)
            context_parts.append(f"Work Experience:\n{experience_str}")
        
        # Skills
        if hasattr(profile, 'skills') and profile.skills:
            skills_list = ', '.join(profile.skills) if isinstance(profile.skills, list) else profile.skills
            context_parts.append(f"Technical Skills: {skills_list}")
        
        # Certifications
        if hasattr(profile, 'certifications') and profile.certifications:
            cert_str = json.dumps(profile.certifications, indent=2)
            context_parts.append(f"Certifications:\n{cert_str}")
        
        # Projects
        if hasattr(profile, 'projects') and profile.projects:
            projects_str = json.dumps(profile.projects, indent=2)
            context_parts.append(f"Projects:\n{projects_str}")
        
        # Languages
        if hasattr(profile, 'languages') and profile.languages:
            lang_list = ', '.join(profile.languages) if isinstance(profile.languages, list) else profile.languages
            context_parts.append(f"Languages: {lang_list}")
        
        # Achievements
        if hasattr(profile, 'achievements') and profile.achievements:
            achievements_str = ', '.join(profile.achievements) if isinstance(profile.achievements, list) else profile.achievements
            context_parts.append(f"Achievements: {achievements_str}")
        
        if not context_parts:
            return "No profile information available."
        
        return "\n".join(context_parts)
    
    def _ensure_required_fields(self, resume_data: Dict, profile_data: Dict) -> Dict:
        """Ensure all required fields exist in the resume data"""
        
        # Ensure all contact fields are present
        for field in ['name', 'email', 'phone', 'address', 'linkedin_url', 'github_url', 'portfolio_url']:
            if field not in resume_data or not resume_data[field]:
                if field == 'name':
                    resume_data[field] = profile_data.get('full_name', 'Professional')
                else:
                    resume_data[field] = profile_data.get(field, '')
        
        # Ensure all array fields exist
        for field in ['skills', 'experience', 'education', 'certifications', 'projects', 'languages', 'achievements']:
            if field not in resume_data:
                resume_data[field] = []
        
        # Ensure text fields
        if 'objective' not in resume_data:
            resume_data['objective'] = ''
        if 'summary' not in resume_data:
            resume_data['summary'] = ''
        
        return resume_data
    
    def _get_fallback_resume(self, job_title: str, profile, profile_data: Dict) -> Dict:
        """Fallback resume structure if LLM fails"""
        
        fallback = {
            "name": profile_data['full_name'] or 'Professional',
            "email": profile_data['email'] or '',
            "phone": profile_data['phone'] or '',
            "address": profile_data['address'] or '',
            "linkedin_url": profile_data['linkedin_url'] or '',
            "github_url": profile_data['github_url'] or '',
            "portfolio_url": profile_data['portfolio_url'] or '',
            "objective": f"Seeking a {job_title} position to leverage my skills and experience in delivering high-quality results.",
            "summary": f"Experienced professional with a strong background in {job_title} and related fields. Proven track record of success in fast-paced environments.",
            "skills": profile_data['skills'] or ["Problem Solving", "Team Collaboration", "Communication"],
            "experience": profile_data['work_experience'] or [
                {
                    "title": job_title,
                    "company": "Previous Company",
                    "duration": "2020 - Present",
                    "achievements": [
                        "Successfully delivered projects on time and within budget",
                        "Collaborated with cross-functional teams"
                    ]
                }
            ],
            "education": profile_data['education'] or [
                {
                    "degree": "Bachelor's Degree",
                    "institution": "University",
                    "year": "2020",
                    "gpa": "",
                    "field": "Relevant Field"
                }
            ],
            "certifications": profile_data['certifications'] or [],
            "projects": profile_data['projects'] or [],
            "languages": profile_data['languages'] or ["English"],
            "achievements": profile_data['achievements'] or []
        }
        
        return fallback
