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

###