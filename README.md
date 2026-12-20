# 🏛️ Smart Civic Issue Reporting & Resolution Portal

A Full-Stack MERN Application for Citizen Complaint Reporting, Tracking, and Resolution.

🔗 **Live Demo:** [https://smart-civic-portal-frontend.onrender.com](https://smart-civic-portal-frontend.onrender.com)

## 📌 Project Overview

The **Smart Civic Issue Reporting & Resolution Portal** is a full-stack web application designed to bridge the gap between citizens and local administration by providing a centralized platform to report, monitor, and resolve civic issues.

Citizens can report public problems such as potholes, garbage accumulation, water leakage, streetlight failures, drainage issues, illegal parking, and other community concerns.

The platform enables administrators to efficiently manage complaints, update their status, upload resolution proof, and maintain transparency throughout the complaint resolution process.

The application uses real-time notifications to keep citizens informed about complaint updates and provides community features such as comments, upvotes, and complaint search.

## 🎯 Project Objectives

- Provide a simple and accessible platform for reporting civic issues.
- Improve communication between citizens and administrators.
- Enable transparent complaint tracking and resolution.
- Reduce delays in addressing public infrastructure problems.
- Encourage community participation through comments and upvotes.
- Maintain accountability through complaint history and resolution proof.

## 🚀 Features & Functionality

### 👤 Citizen Features

- User Registration and Login with JWT Authentication
- Create and Submit Civic Complaints
- Upload Images and Videos as Complaint Evidence
- Track Complaint Status in Real Time
- View Personal Complaint History
- Comment on Existing Complaints
- Upvote Community Complaints
- Search and Filter Complaints
- View Resolution Proof Uploaded by Administrators
- Receive Email and Real-Time Notifications

### 👨‍💼 Admin Features

- Admin Dashboard for Complaint Management
- View All Registered Complaints
- Filter Complaints by Status and Category
- Update Complaint Status
- Upload Resolution Proof
- Manage Registered Users
- Activate and Deactivate User Accounts
- Change User Roles
- Delete Users
- Analytics and Reporting

### 🔐 Authentication & Authorization

The application uses **JSON Web Token (JWT)** authentication to secure user sessions and protected resources.

Role-Based Access Control (RBAC) restricts access to specific functionality based on user roles.

**Supported Roles:**

- Citizen
- Admin
- Super Admin

### 🔔 Notification System

- Email Notifications using Nodemailer
- Real-Time Notifications using Socket.io
- Complaint Status Update Alerts
- Notifications when complaint resolution information is updated

### 📷 Media Upload

- Upload complaint images and videos.
- Store uploaded media using Cloudinary.
- Display complaint evidence and administrative resolution proof.

## 🛠️ Technologies Used

### Frontend

- React.js
- React Router DOM
- Redux Toolkit
- Axios
- React Hook Form
- Tailwind CSS
- React Hot Toast

### Backend

- Node.js
- Express.js
- JWT Authentication
- Mongoose
- Multer
- Socket.io
- Nodemailer

### Database

- MongoDB Atlas

### Cloud Services

- Cloudinary – Image and Video Storage

### Development Tools

- Visual Studio Code
- Git
- GitHub
- npm

## 🏗️ Application Architecture

The application follows a modular full-stack architecture with separate frontend and backend components.

```text
                    ┌──────────────────────┐
                    │       Citizen       │
                    │    Admin / Super    │
                    │        Admin        │
                    └──────────┬───────────┘
                               │
                               ▼
                    ┌──────────────────────┐
                    │   React Frontend    │
                    │  Redux Toolkit      │
                    │  React Router       │
                    │  Axios              │
                    └──────────┬───────────┘
                               │
                         REST API / JWT
                               │
                               ▼
                    ┌──────────────────────┐
                    │   Node.js + Express │
                    │   Backend Server    │
                    │   Authentication    │
                    │   RBAC Middleware   │
                    │   Complaint APIs     │
                    │   Admin APIs         │
                    └──────────┬───────────┘
                               │
                 ┌─────────────┴─────────────┐
                 ▼                           ▼
       ┌──────────────────┐       ┌──────────────────┐
       │   MongoDB Atlas  │       │    Cloudinary    │
       │  User & Complaint│       │  Media Storage   │
       │      Data       │       │  Images & Videos │
       └──────────────────┘       └──────────────────┘

                 ┌────────────────────────────┐
                 │    Socket.io / Nodemailer │
                 │   Real-Time & Email Alerts│
                 └────────────────────────────┘
```

## 📌 Complaint Workflow

```text
Citizen Creates Complaint
          │
          ▼
      Submitted
          │
          ▼
      Under Review
          │
          ▼
      In Progress
          │
          ▼
   Resolved / Rejected
          │
          ▼
 Resolution Proof Uploaded
          │
          ▼
 Citizen Receives Notification
```

## 📁 Project Structure

```text
smart-civic-portal/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── socket/
│   ├── utils/
│   ├── validators/
│   ├── app.js
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── redux/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── public/
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

## ⚙️ Setup & Installation

### Prerequisites

Make sure the following tools are installed:

- Node.js
- npm
- Git
- MongoDB Atlas Account
- Cloudinary Account

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd smart-civic-portal
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend directory and configure the required environment variables.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLOUDINARY_CLOUD_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
EMAIL_USER=your_email_address
EMAIL_PASS=your_email_app_password
```

Start the backend server:

```bash
npm start
```

### 3. Frontend Setup

Open a new terminal:

```bash
cd frontend
npm install
npm run dev
```

The frontend will run on the local development URL provided by Vite, usually:

[http://localhost:5173](http://localhost:5173)

**Note:** Configure the frontend API base URL to point to your local backend server when running locally.

## 🌐 Live Application & Demonstration

**Live Application:**

[https://smart-civic-portal-frontend.onrender.com](https://smart-civic-portal-frontend.onrender.com)

### Screenshots

Add screenshots of your application to the repository and display them here.

```markdown
![Home Page](screenshots/home-page.png)

![Citizen Dashboard](screenshots/citizen-dashboard.png)

![Complaint Details](screenshots/complaint-details.png)

![Admin Dashboard](screenshots/admin-dashboard.png)

![Complaint Resolution](screenshots/complaint-resolution.png)
```

### Demo Video

Add a short demonstration video or screen recording showing:

- Citizen registration and login
- Creating a civic complaint
- Uploading complaint evidence
- Tracking complaint status
- Admin updating complaint status
- Uploading resolution proof
- Receiving notifications

**Demo Video Link:** Add your video link here.

## 🤖 AI Development Experience – Code0

During the development of this project, **Code0 was used as an AI-assisted development tool** to support coding, debugging, feature implementation, and improving development efficiency.

AI assistance helped streamline development tasks while maintaining the overall application architecture and functionality.

### Specific Tasks Performed Using Code0

1. **Frontend Component Development**

   - Assisted in developing and refining React components.
   - Improved UI structure and reusable component implementation.
   - Supported responsive interface development using Tailwind CSS.

2. **Backend API Development**

   - Assisted in implementing Express.js API routes and controller logic.
   - Helped structure complaint management and user management functionality.

3. **Authentication & Role-Based Access Control**

   - Assisted with JWT authentication implementation.
   - Helped develop protected routes and role-based authorization logic.

4. **Debugging & Error Resolution**

   - Used AI assistance to identify and troubleshoot frontend and backend errors.
   - Improved API integration and application functionality.

5. **Feature Enhancement & Code Optimization**

   - Assisted in refining complaint management workflows.
   - Improved code readability, modularity, and maintainability.

**AI Development Approach:**

Code0 was used as a development assistant for coding support, debugging, and implementation guidance. The application's features were integrated and tested as part of the development process.

## 📊 Learning Outcomes

This project demonstrates practical experience in:

- Full-Stack MERN Development
- REST API Design and Integration
- JWT Authentication
- Role-Based Access Control
- Redux Toolkit State Management
- MongoDB and Mongoose
- Socket.io Real-Time Communication
- Cloudinary Media Upload Integration
- Nodemailer Email Notifications
- Responsive UI Development
- Modular Application Architecture
- Git and GitHub Version Control
- AI-Assisted Software Development

## 🔮 Future Improvements

- Google Maps Integration
- Complaint Heat Map Visualization
- AI-Based Complaint Category Suggestion
- Public Transparency Dashboard
- Dark Mode
- Progressive Web Application (PWA)
- Multi-Language Support

## 👨‍💻 Author

**Sahil Lalge**

Full Stack MERN Developer

Focused on building scalable, user-friendly, and impactful web applications.

---

⭐ If you find this project useful, consider giving the repository a star!

**Live Demo:** [https://smart-civic-portal-frontend.onrender.com](https://smart-civic-portal-frontend.onrender.com)
