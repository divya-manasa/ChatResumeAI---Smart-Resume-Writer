from reportlab.lib.pagesizes import letter, A4
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import inch
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle
from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT, TA_CENTER, TA_RIGHT
from typing import Dict, List
import os
from datetime import datetime
import json

class ResumeService:
    def __init__(self):
        self.upload_dir = os.getenv("UPLOAD_DIR", "./uploads")
        os.makedirs(self.upload_dir, exist_ok=True)
        os.makedirs(f"{self.upload_dir}/resumes", exist_ok=True)
    
    def get_templates(self) -> List[Dict]:
        """Return available resume templates"""
        return [
            {
                "id": "classic",
                "name": "Classic",
                "description": "Traditional professional layout with clear sections",
                "preview_url": None
            },
            {
                "id": "modern",
                "name": "Modern",
                "description": "Contemporary design with accent colors and modern fonts",
                "preview_url": None
            },
            {
                "id": "minimal",
                "name": "Minimal",
                "description": "Clean and simple layout focusing on content",
                "preview_url": None
            },
            {
                "id": "creative",
                "name": "Creative",
                "description": "Unique design for creative professionals",
                "preview_url": None
            }
        ]
    
    async def generate_pdf(self, resume) -> str:
        """Generate PDF from resume content"""
        timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
        filename = f"resume_{resume.id}_{timestamp}.pdf"
        filepath = os.path.join(self.upload_dir, "resumes", filename)
        
        # Choose template method
        if resume.template_id == "modern":
            self._generate_modern_pdf(resume, filepath)
        elif resume.template_id == "minimal":
            self._generate_minimal_pdf(resume, filepath)
        elif resume.template_id == "creative":
            self._generate_creative_pdf(resume, filepath)
        else:
            self._generate_classic_pdf(resume, filepath)
        
        return filepath
    
    def _generate_classic_pdf(self, resume, filepath: str):
        """Generate classic template PDF"""
        doc = SimpleDocTemplate(filepath, pagesize=letter,
                                rightMargin=0.5*inch, leftMargin=0.5*inch,
                                topMargin=0.5*inch, bottomMargin=0.5*inch)
        
        story = []
        styles = getSampleStyleSheet()
        
        # Custom styles
        title_style = ParagraphStyle(
            'CustomTitle',
            parent=styles['Heading1'],
            fontSize=24,
            textColor=colors.HexColor('#1a1a1a'),
            spaceAfter=12,
            alignment=TA_CENTER
        )
        
        heading_style = ParagraphStyle(
            'CustomHeading',
            parent=styles['Heading2'],
            fontSize=14,
            textColor=colors.HexColor('#2c3e50'),
            spaceAfter=6,
            spaceBefore=12,
            borderWidth=0,
            borderColor=colors.HexColor('#3498db'),
            borderPadding=5,
            leftIndent=0
        )
        
        normal_style = ParagraphStyle(
            'CustomNormal',
            parent=styles['Normal'],
            fontSize=10,
            leading=14
        )
        
        content = resume.content
        
        # Name/Header
        if 'name' in content:
            story.append(Paragraph(content['name'], title_style))
            story.append(Spacer(1, 6))
        
        # Contact Info
        if 'contact' in content:
            contact_text = " | ".join([
                content['contact'].get('email', ''),
                content['contact'].get('phone', ''),
                content['contact'].get('linkedin', '')
            ])
            story.append(Paragraph(contact_text, normal_style))
            story.append(Spacer(1, 12))
        
        # Objective/Summary
        if content.get('objective'):
            story.append(Paragraph("OBJECTIVE", heading_style))
            story.append(Paragraph(content['objective'], normal_style))
            story.append(Spacer(1, 12))
        
        if content.get('summary'):
            story.append(Paragraph("PROFESSIONAL SUMMARY", heading_style))
            story.append(Paragraph(content['summary'], normal_style))
            story.append(Spacer(1, 12))
        
        # Skills
        if content.get('skills'):
            story.append(Paragraph("SKILLS", heading_style))
            skills_text = " • ".join(content['skills'])
            story.append(Paragraph(skills_text, normal_style))
            story.append(Spacer(1, 12))
        
        # Experience
        if content.get('experience'):
            story.append(Paragraph("PROFESSIONAL EXPERIENCE", heading_style))
            for exp in content['experience']:
                exp_title = f"<b>{exp.get('title', '')}</b> - {exp.get('company', '')}"
                story.append(Paragraph(exp_title, normal_style))
                story.append(Paragraph(exp.get('duration', ''), normal_style))
                
                if 'achievements' in exp:
                    for achievement in exp['achievements']:
                        story.append(Paragraph(f"• {achievement}", normal_style))
                elif 'description' in exp:
                    story.append(Paragraph(exp['description'], normal_style))
                
                story.append(Spacer(1, 8))
        
        # Education
        if content.get('education'):
            story.append(Paragraph("EDUCATION", heading_style))
            for edu in content['education']:
                edu_text = f"<b>{edu.get('degree', '')} - {edu.get('field', '')}</b>"
                story.append(Paragraph(edu_text, normal_style))
                story.append(Paragraph(f"{edu.get('institution', '')} | {edu.get('year', '')}", normal_style))
                if edu.get('gpa'):
                    story.append(Paragraph(f"GPA: {edu['gpa']}", normal_style))
                story.append(Spacer(1, 8))
        
        # Certifications
        if content.get('certifications'):
            story.append(Paragraph("CERTIFICATIONS", heading_style))
            for cert in content['certifications']:
                cert_text = f"<b>{cert.get('name', '')}</b> - {cert.get('issuer', '')} ({cert.get('year', '')})"
                story.append(Paragraph(cert_text, normal_style))
            story.append(Spacer(1, 12))
        
        # Projects
        if content.get('projects'):
            story.append(Paragraph("PROJECTS", heading_style))
            for proj in content['projects']:
                proj_title = f"<b>{proj.get('name', '')}</b>"
                story.append(Paragraph(proj_title, normal_style))
                story.append(Paragraph(proj.get('description', ''), normal_style))
                if 'technologies' in proj:
                    tech_text = "Technologies: " + ", ".join(proj['technologies'])
                    story.append(Paragraph(tech_text, normal_style))
                story.append(Spacer(1, 8))
        
        # Languages
        if content.get('languages'):
            story.append(Paragraph("LANGUAGES", heading_style))
            lang_text = " • ".join(content['languages'])
            story.append(Paragraph(lang_text, normal_style))
        
        # Build PDF
        doc.build(story)
    
    def _generate_modern_pdf(self, resume, filepath: str):
        """Generate modern template PDF with colors"""
        # Similar to classic but with more colors and modern styling
        self._generate_classic_pdf(resume, filepath)
    
    def _generate_minimal_pdf(self, resume, filepath: str):
        """Generate minimal template PDF"""
        # Simpler version of classic
        self._generate_classic_pdf(resume, filepath)
    
    def _generate_creative_pdf(self, resume, filepath: str):
        """Generate creative template PDF"""
        # More creative layout
        self._generate_classic_pdf(resume, filepath)
