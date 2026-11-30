# JobConnect – Job & Internship Portal

## 1. Project Overview
JobConnect is a full-stack web application designed to connect students seeking jobs and internships with recruiters offering career opportunities. It provides a simple platform where students can register, explore job listings, apply for opportunities, and track their applications. Recruiters can register and post job openings.

## 2. Problem Statement
Students often face difficulties finding suitable internships and job opportunities. Recruiters also need an accessible platform to publish openings and connect with potential candidates. JobConnect aims to simplify this process through a centralized online portal.

## 3. Solution
JobConnect provides:
- Student and recruiter registration and login.
- Secure authentication using JWT.
- Job listings with search and filtering.
- Online job application submission.
- Application tracking for students.
- Job posting for recruiters.
- MongoDB database integration.

## 4. Technology Stack

**Frontend**
- React.js
- Vite
- JavaScript
- HTML5
- CSS3
- React Router DOM

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Tokens (JWT)
- bcryptjs

**Development Tools**
- Visual Studio Code
- Git and GitHub
- MongoDB Atlas

## 5. User Roles

### Student
- Register and log in.
- Browse available jobs and internships.
- Search and filter job listings.
- Apply for jobs.
- View submitted applications and their status.

### Recruiter
- Register and log in.
- Post job and internship opportunities.
- Provide job details and requirements.

### Admin
An admin role is included in the user model for future platform administration. An admin management dashboard is not yet implemented.

## 6. Project Structure

```text
JobConnect/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── home.jsx
│   └── package.json
├── .gitignore
└── README.md
```

## 7. Installation and Setup

### Prerequisites
- Node.js and npm
- MongoDB Atlas account
- Git

### Clone the Repository

```bash
git clone https://github.com/khushikashyap29/JobConnect.git
cd JobConnect
```

### Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Start the backend:

```bash
node server.js
```

Backend runs at `http://localhost:5000`.

### Frontend Setup

Open another terminal:

```bash
cd JobConnect/frontend
npm install
npm run dev
```

Open the local URL displayed by Vite, usually `http://localhost:5173`.

## 8. API Documentation

Base URL: `http://localhost:5000`

### Authentication APIs

| Method | Endpoint | Purpose | Authentication |
|---|---|---|---|
| POST | `/api/auth/register` | Register a user | No |
| POST | `/api/auth/login` | Log in a user | No |

### Job APIs

| Method | Endpoint | Purpose | Authentication |
|---|---|---|---|
| GET | `/api/jobs` | View all jobs | No |
| POST | `/api/jobs` | Create a job | Recruiter JWT |

### Application APIs

| Method | Endpoint | Purpose | Authentication |
|---|---|---|---|
| POST | `/api/applications/:jobId` | Apply for a job | JWT |
| GET | `/api/applications/my-applications` | View personal applications | JWT |

### Authentication Header

Protected APIs require:

```text
Authorization: Bearer YOUR_JWT_TOKEN
```

### Example Registration Request

```json
{
  "name": "Student Name",
  "email": "student@example.com",
  "password": "yourpassword",
  "role": "student"
}
```

### Example Login Request

```json
{
  "email": "student@example.com",
  "password": "yourpassword"
}
```

### Example Job Creation Request

```json
{
  "title": "Web Developer Intern",
  "company": "Tech Solutions",
  "location": "Gurgaon",
  "jobType": "Internship",
  "salary": "10000",
  "description": "Work on frontend web development projects",
  "requirements": ["HTML", "CSS", "JavaScript", "React"]
}
```

### Example Job Application Request

```json
{
  "fullName": "Student Name",
  "email": "student@example.com",
  "phone": "9876543210",
  "resumeLink": "https://example.com/resume",
  "coverLetter": "I am interested in this opportunity."
}
```

## 9. Security Features
- Password hashing using bcryptjs.
- JWT-based authentication.
- Protected API routes.
- Recruiter-only job creation.
- Duplicate job applications prevented.
- Environment variables used for sensitive configuration.

## 10. Future Enhancements
- Admin dashboard and management tools.
- Resume file uploads.
- Recruiter applicant management.
- Email notifications.
- Advanced job recommendations.
- Improved analytics and reporting.

## 11. Author
Developed as a Web Development 3 Full-Stack Capstone Project.

**Project Name:** JobConnect  
**GitHub:** https://github.com/khushikashyap29/JobConnect
