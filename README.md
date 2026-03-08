# ResumeAI — AI Resume Builder

Production-ready AI Resume Builder with React, Tailwind CSS, Firebase, and Groq API. Dark luxury aesthetic, ATS-optimized resumes, one-click PDF export.

## Tech Stack

- **React (Vite)** — UI
- **Tailwind CSS** — Styling
- **Firebase** — Auth (Email/Password + Google) + Firestore
- **Groq API** — AI-generated bullet points (Mixtral)
- **React Router DOM** — Routing
- **Framer Motion** — Animations
- **React Hook Form** — Form state & validation
- **Lucide React** — Icons

## Setup

1. **Clone and install**

   ```bash
   npm install
   ```

2. **Environment variables**

   Copy `.env.example` to `.env` and fill in:

   - **Firebase**: [Firebase Console](https://console.firebase.google.com) → Project Settings → Your apps. Enable Email/Password and Google sign-in in Authentication; create a Firestore database.
   - **Groq**: [Groq Console](https://console.groq.com) → API Keys. Used for AI bullet generation.

   ```env
   VITE_FIREBASE_API_KEY=...
   VITE_FIREBASE_AUTH_DOMAIN=...
   VITE_FIREBASE_PROJECT_ID=...
   VITE_FIREBASE_STORAGE_BUCKET=...
   VITE_FIREBASE_MESSAGING_SENDER_ID=...
   VITE_FIREBASE_APP_ID=...

   VITE_GROQ_API_KEY=...
   ```

3. **Firestore rules** (optional for development)

   In Firestore → Rules, you can use:

   ```
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /users/{uid}/resumes/{resumeId} {
         allow read, write: if request.auth != null && request.auth.uid == uid;
       }
       match /users/{uid}/stats/{document=**} {
         allow read, write: if request.auth != null && request.auth.uid == uid;
       }
     }
   }
   ```

4. **Run**

   ```bash
   npm run dev
   ```

   Open [http://localhost:5173](http://localhost:5173).

## Project Structure

```
src/
├── components/     # Layout, UI, auth, resume
├── pages/          # Landing, Auth, Dashboard, Create/Edit resume
├── hooks/          # useAuth, useResumes, useUserStats
├── lib/             # firebase.js, groq.js
├── context/         # AuthContext
└── App.jsx
```

## Features

- **Landing**: Hero, features, how it works, CTA
- **Auth**: Sign In / Sign Up, Google, validation
- **Dashboard**: Stats, recent resumes, create new
- **Create/Edit resume**: 4 steps — Personal info → Experience (with “Generate with AI” per job) → Education & skills → Preview & PDF download
- **PDF**: Print dialog (Save as PDF) from the preview step

## Build

```bash
npm run build
```

Output is in `dist/`.
