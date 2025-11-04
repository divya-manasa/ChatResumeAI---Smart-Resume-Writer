# ChatResume AI - Smart Resume Writer

## 🚀 Project Overview

**ChatResume AI** is a full-stack AI-powered resume generation platform that leverages Large Language Models (LLM) to create professional, ATS-friendly resumes tailored to specific job roles. The application combines the power of OpenAI's GPT-4 with a modern React frontend and robust Python backend.

### Key Features

✨ **Auto Resume Generator** - Input job title and let AI automatically generate complete resume sections  
📊 **Job Match Analysis** - AI-powered percentage match calculation between resume and job description  
✏️ **Section Editor** - Modify or regenerate individual resume sections  
🎨 **Template Selector** - Choose from 4 professional templates (Classic, Modern, Minimal, Creative)  
📄 **PDF Export** - Generate and download professional PDF resumes  
👤 **User Management** - Complete authentication system with JWT  
📈 **Dashboard** - Centralized resume management interface  
🔍 **Smart Analysis** - Get strengths, gaps, and recommendations for resume improvement  

---

## 🛠️ Technology Stack

### Backend
- **Framework**: FastAPI (Python 3.10+)
- **Database**: PostgreSQL with SQLAlchemy ORM
- **Authentication**: JWT (JSON Web Tokens) with OAuth2
- **AI/LLM**: OpenAI GPT-4 API
- **PDF Generation**: ReportLab
- **Security**: Passlib with bcrypt for password hashing

### Frontend
- **Framework**: React 18.2
- **Routing**: React Router v6
- **HTTP Client**: Axios
- **Form Management**: React Hook Form
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Notifications**: React Toastify
- **State Management**: Context API

---

## 📁 Project Structure

```
chatresume-ai/
├── backend/
│   ├── main.py                 # FastAPI application entry
│   ├── database.py            # Database configuration
│   ├── models.py              # SQLAlchemy models
│   ├── schemas.py             # Pydantic schemas
│   ├── auth.py                # Authentication utilities
│   ├── llm_service.py         # LLM integration
│   ├── resume_service.py      # PDF generation
│   ├── requirements.txt       # Python dependencies
│   ├── .env                   # Environment variables
│   └── uploads/              # Generated PDFs
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js
│   │   │   └── ProtectedRoute.js
│   │   ├── context/
│   │   │   ├── AuthContext.js
│   │   │   └── ResumeContext.js
│   │   ├── pages/
│   │   │   ├── HomePage.js
│   │   │   ├── LoginPage.js
│   │   │   ├── RegisterPage.js
│   │   │   ├── Dashboard.js
│   │   │   ├── ProfilePage.js
│   │   │   ├── CreateResume.js
│   │   │   ├── EditResume.js
│   │   │   └── ViewResume.js
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   ├── package.json
│   ├── tailwind.config.js
│   └── .env
│
└── README.md
```

---

## 🔧 Installation & Setup

### Prerequisites
- Python 3.10 or higher
- Node.js 16 or higher
- PostgreSQL 13 or higher
- OpenAI API Key

### Backend Setup

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/chatresume-ai.git
cd chatresume-ai/backend
```

2. **Create virtual environment**
```bash
python -m venv venv

# On Windows
venv\\Scripts\\activate

# On macOS/Linux
source venv/bin/activate
```

3. **Install dependencies**
```bash
pip install -r requirements.txt
```

4. **Create PostgreSQL database**
```bash
createdb chatresume_db
```

5. **Configure environment variables**

Create a `.env` file in the backend directory:

```env
DATABASE_URL=postgresql://user:password@localhost:5432/chatresume_db
SECRET_KEY=your-super-secret-key-change-this-in-production
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
OPENAI_API_KEY=sk-your-openai-api-key-here
FRONTEND_URL=http://localhost:3000
UPLOAD_DIR=./uploads
MAX_FILE_SIZE=10485760
```

6. **Run the server**
```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

Backend will be available at `http://localhost:8000`

API documentation at `http://localhost:8000/docs`

### Frontend Setup

1. **Navigate to frontend directory**
```bash
cd ../frontend
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure environment variables**

Create a `.env` file in the frontend directory:

```env
REACT_APP_API_URL=http://localhost:8000
```

4. **Run development server**
```bash
npm start
```

Frontend will be available at `http://localhost:3000`

---

## 📖 Usage Guide

### 1. Register/Login
- Navigate to `http://localhost:3000`
- Click "Get Started" or "Register"
- Create an account with email and password
- Login with your credentials

### 2. Complete Your Profile
- Go to "Profile" from the navigation
- Fill in personal information:
  - Name, contact details
  - LinkedIn, GitHub, Portfolio URLs
  - Professional summary
- Add education entries (degree, institution, GPA, year)
- Add work experience
- List skills
- Add certifications
- Include languages known

### 3. Create a Resume
- Click "Create New Resume" from Dashboard
- **Step 1: Job Details**
  - Enter target job title
  - (Optional) Paste job description for tailored resume
- **Step 2: Select Template**
  - Choose from Classic, Modern, Minimal, or Creative
- Click "Generate Resume"
- AI will create a complete professional resume

### 4. View and Analyze Resume
- View generated resume with formatted preview
- Enter job description in sidebar
- Click "Analyze Match" to get:
  - Match percentage score
  - Strengths identified
  - Gaps to address
  - Recommendations for improvement
  - Keyword analysis

### 5. Edit Resume
- Click "Edit" button
- Modify any section:
  - Objective/Summary
  - Skills
  - Experience
  - Education
  - Projects
  - Certifications
- Save changes

### 6. Export to PDF
- Click "Export PDF" button
- Professional PDF is generated
- Download ready for job applications

---

## 🔌 API Endpoints

### Authentication
```
POST   /api/auth/register      - Register new user
POST   /api/auth/login         - Login (returns JWT token)
GET    /api/auth/me            - Get current user info
```

### Profile
```
GET    /api/profile            - Get user profile
PUT    /api/profile            - Update profile
```

### Resume
```
POST   /api/resume/generate    - Generate new resume with AI
GET    /api/resume/list        - List all user resumes
GET    /api/resume/{id}        - Get specific resume
PUT    /api/resume/{id}        - Update resume
DELETE /api/resume/{id}        - Delete resume
POST   /api/resume/analyze     - Analyze resume match with job
POST   /api/resume/{id}/export - Export resume as PDF
```

### Templates
```
GET    /api/templates          - Get available templates
```

---

## 🤖 AI/LLM Integration

### Resume Generation

The system uses OpenAI GPT-4 to generate resumes:

1. **Input Processing**: User profile data + job title + optional job description
2. **Prompt Construction**: Structured prompt with instructions for JSON output
3. **AI Generation**: GPT-4 creates tailored content for all sections
4. **Output Formatting**: Parsed JSON structure saved to database

**Sections Generated:**
- Professional Objective (tailored to job)
- Professional Summary
- Skills (relevant to position)
- Experience (with achievements)
- Education
- Certifications
- Projects
- Languages

### Match Analysis

The AI analyzes resume-job fit:

1. **Keyword Extraction**: Identifies key requirements from job description
2. **Comparison**: Matches resume content against requirements
3. **Scoring**: Calculates weighted match percentage (0-100)
4. **Gap Analysis**: Identifies missing skills/keywords
5. **Recommendations**: Provides actionable improvement suggestions

---

## 🔒 Security Features

- **Password Hashing**: Bcrypt with salt rounds
- **JWT Authentication**: Secure token-based auth with expiration
- **CORS Protection**: Configured allowed origins
- **SQL Injection Prevention**: SQLAlchemy ORM parameterized queries
- **XSS Protection**: React auto-escaping
- **Input Validation**: Pydantic schemas validate all inputs
- **Environment Variables**: Sensitive data in .env files

---

## 📊 Database Schema

### Users Table
```sql
- id (Primary Key)
- email (Unique)
- username
- hashed_password
- created_at
```

### User Profiles Table
```sql
- id (Primary Key)
- user_id (Foreign Key)
- full_name, phone, email, address
- linkedin_url, github_url, portfolio_url
- current_job_title, summary
- education (JSON Array)
- work_experience (JSON Array)
- skills (JSON Array)
- certifications (JSON Array)
- projects (JSON Array)
- languages (JSON Array)
- updated_at
```

### Resumes Table
```sql
- id (Primary Key)
- user_id (Foreign Key)
- title
- template_id
- content (JSON)
- job_description
- match_percentage
- match_analysis (JSON)
- pdf_path
- created_at, updated_at
```

---

## 🎨 Available Templates

1. **Classic** - Traditional professional layout with clear sections
2. **Modern** - Contemporary design with accent colors
3. **Minimal** - Clean and simple, content-focused
4. **Creative** - Unique design for creative professionals

---

## 🐛 Troubleshooting

### Database Connection Error
```bash
# Check PostgreSQL is running
sudo service postgresql status

# Verify database exists
psql -l

# Check DATABASE_URL in .env
```

### OpenAI API Error
```bash
# Verify API key is valid
# Check billing/quota at platform.openai.com
# Ensure internet connection
```

### CORS Error
```bash
# Verify FRONTEND_URL in backend .env matches frontend
# Check API_URL in frontend .env
# Restart both servers
```

### PDF Generation Fails
```bash
# Ensure uploads directory exists
mkdir -p backend/uploads/resumes

# Check file permissions
chmod 755 backend/uploads

# Verify ReportLab installation
pip install reportlab
```

---

## 🚀 Deployment

### Backend (Heroku/Railway/Render)

1. Add `Procfile`:
```
web: uvicorn main:app --host 0.0.0.0 --port $PORT
```

2. Set environment variables in platform dashboard

3. Deploy:
```bash
git push heroku main
```

### Frontend (Vercel/Netlify)

1. Build command: `npm run build`
2. Output directory: `build`
3. Set `REACT_APP_API_URL` environment variable
4. Deploy

---

## 🔮 Future Enhancements

- [ ] Multiple resume versions for A/B testing
- [ ] AI-powered cover letter generator
- [ ] LinkedIn profile import
- [ ] Resume quality score
- [ ] Interview preparation questions
- [ ] Job board integration
- [ ] Resume sharing and collaboration
- [ ] Analytics dashboard
- [ ] Multi-language support
- [ ] ATS compatibility checker

---

## 📄 License

This project is licensed under the MIT License.

---

## 👨‍💻 Contributing

Contributions are welcome! Please:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

---

## 📞 Support

For issues or questions:
- Create an issue on GitHub
- Email: support@chatresumeai.com
- Documentation: See included PDF guide

---

## 🙏 Acknowledgments

- OpenAI for GPT-4 API
- FastAPI community
- React team
- All open-source contributors

---

## 📝 Notes

- Always keep your `.env` files secure and never commit them
- Regularly update dependencies for security patches
- Monitor OpenAI API usage to manage costs
- Backup database regularly
- Use strong SECRET_KEY in production

---

**Built with ❤️ using AI, Python, and React**
