# AI & Robotics Summer Workshop Landing Page

A full-stack responsive workshop landing page built as an assignment for Kidrove.  
The project showcases a workshop page for **AI & Robotics Summer Workshop** using **React.js** for the frontend and **Express.js** for the backend.

## Live Workshop Details
- **Workshop Name:** AI & Robotics Summer Workshop
- **Age Group:** 8–14 Years
- **Duration:** 4 Weeks
- **Mode:** Online
- **Fee:** ₹2,999
- **Start Date:** 15 July 2026

---

## Features

### Frontend
- Responsive workshop landing page
- Hero section with CTA
- Workshop details section
- Learning outcomes section
- FAQ accordion section
- Registration form with validation
- Loading state and success/error messages
- Sticky navbar and footer
- Smooth scrolling navigation

### Backend
- Express.js API endpoint: `POST /api/enquiry`
- Accepts registration form data
- Validates required fields
- Returns success/error JSON response

---

## Tech Stack
- **Frontend:** React.js, Tailwind CSS, JavaScript
- **Backend:** Node.js, Express.js
- **Other:** CORS, Nodemon

---

## Project Structure

```bash
workshop-landing-page/
├─ client/
│  ├─ src/
│  │  ├─ components/
│  │  ├─ App.jsx
│  │  ├─ main.jsx
│  │  └─ main.css
│  └─ package.json
├─ server/
│  ├─ server.js
│  └─ package.json
└─ README.md
