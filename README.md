# AI & Robotics Summer Workshop — KidRove Assignment

A fully responsive workshop landing page for **KidRove's AI & Robotics Summer Workshop 2026**, built with **React + Vite + Tailwind CSS** on the frontend and **Express.js + MongoDB** on the backend.

---

## Live Demo

> Deploy to Vercel (frontend) and Railway/Render (backend) for a live link.

---

## Project Structure

```
project/
├── mywork/                  # Frontend — React + Vite + Tailwind CSS
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx           # Sticky responsive navbar
│   │   │   ├── HeroSection.jsx      # Full-screen hero with CTA
│   │   │   ├── WorkshopDetails.jsx  # Details cards + schedule
│   │   │   ├── LearningOutcomes.jsx # 6 skill cards
│   │   │   ├── FAQSection.jsx       # Accordion FAQ
│   │   │   ├── RegistrationForm.jsx # Validated form + API
│   │   │   └── Footer.jsx           # Footer
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── index.html
│
└── server/                  # Backend — Express.js + MongoDB
    ├── models/
    │   └── Enquiry.js       # Mongoose schema
    ├── routes/
    │   └── enquiry.js       # POST /api/enquiry
    ├── index.js             # Server entry point
    ├── .env                 # Environment variables
    └── package.json
```

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19, Vite 8, Tailwind CSS 3 |
| Styling | Tailwind CSS + custom animations |
| Backend | Express.js 4 |
| Database | MongoDB via Mongoose 8 |
| Validation | express-validator (server), custom regex (client) |

---

## Getting Started

### Frontend

```bash
cd mywork
npm install
npm run dev
# → http://localhost:5173
```

### Backend

```bash
cd mywork/server
npm install

# Edit .env → set your MONGO_URI (MongoDB Atlas or local)
npm start
# → http://localhost:5000
```

> **Note:** If MongoDB is not running, the server starts in fallback mode. Enquiries won't be saved but the API will still respond.

---

## API Reference

### `POST /api/enquiry`

**Request Body:**
```json
{
  "name": "Priya Sharma",
  "email": "priya@example.com",
  "phone": "9876543210"
}
```

**Success Response (201):**
```json
{
  "success": true,
  "message": "Thank you, Priya Sharma! Your enquiry has been received...",
  "data": {
    "id": "...",
    "name": "Priya Sharma",
    "email": "priya@example.com",
    "createdAt": "2026-06-18T..."
  }
}
```

**Validation Error (422):**
```json
{
  "success": false,
  "message": "Validation failed. Please check your input.",
  "errors": [
    { "field": "phone", "message": "Please enter a valid 10-digit Indian mobile number." }
  ]
}
```

### `GET /api/enquiry`

Returns all submitted enquiries (admin use).

---

## Features

### Frontend
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Sticky navbar with mobile hamburger menu
- ✅ Animated hero section with floating 3D card
- ✅ Workshop details card grid
- ✅ 6 learning outcome cards
- ✅ Accordion FAQ with smooth animation
- ✅ Registration form with real-time validation
- ✅ Loading spinner on form submit
- ✅ Success/error state after submission
- ✅ Tailwind CSS with custom brand design system
- ✅ Google Fonts (Inter + Poppins)
- ✅ SEO meta tags + Open Graph tags

### Backend
- ✅ `POST /api/enquiry` — validates & saves
- ✅ `express-validator` for server-side validation
- ✅ Mongoose schema with field-level validation
- ✅ Duplicate email guard
- ✅ CORS configured for frontend origin
- ✅ Graceful MongoDB fallback
- ✅ Global error handler

---

## My Approach

I built the page with a **component-first** approach — each section is an isolated React component with clear props and no shared state (except the registration form which manages its own local state). I chose Tailwind CSS for rapid responsive design while maintaining a custom brand theme (KidRove purple + orange palette). The Express.js API follows RESTful conventions with layered validation (client + server) for robustness.

**If given more time, I would:**
- Add TypeScript for type safety
- Integrate a countdown timer to the workshop start date
- Add MongoDB Atlas in production with proper indexing
- Implement email notifications (Nodemailer) on successful enquiry
- Add an admin dashboard to manage enquiries
- Write unit tests with Jest/Vitest and Supertest for the API

---

*Submitted by: [Your Name] | KidRove Workshop Assignment | June 2026*
