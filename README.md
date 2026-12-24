# Adira — Women's Safety AI Assistant

Adira is a full-stack AI-powered women's safety and legal guidance web application built with **Next.js 14** and connected to **Adira-Backend** (Node.js/Express + Google Gemini + Hybrid RAG).

- **Live Frontend**: https://adira-interface-phi.vercel.app
- **Live Backend**: https://adira-backend-13p2.onrender.com

## Features

- **AI Safety Chatbot (`/adira`)**: Real-time streaming responses (`POST /api/chat/stream`) powered by Gemini and a Hybrid RAG (BM25 + vector) women's safety knowledge base, with formatted markdown, voice input, and conversation history.
- **One-Tap Emergency Helplines**: Direct `tel:` links for national emergency and women's safety helplines (`112`, `181`, `1930`, `7827170170`, `1098`).
- **Authentication (`/auth` & Google Sign-In)**: Firebase Authentication (Email/Password + Google Sign-In) with Firestore user profiles.
- **Informational Pages**: `/how-it-works`, `/faqs`, and a **Contact Us** section.

## Tech Stack

- **Frontend**: Next.js 14 (App Router), React, Tailwind CSS, Firebase Auth & Firestore
- **Backend**: Express.js, Google Gemini (`gemini-3.5-flash-lite`), Hybrid RAG, Firebase Admin SDK

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Create `.env.local` in the project root:
   ```env
   NEXT_PUBLIC_API_URL="http://localhost:5000"
   NEXT_PUBLIC_FIREBASE_API_KEY="..."
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN="..."
   NEXT_PUBLIC_FIREBASE_PROJECT_ID="..."
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET="..."
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID="..."
   NEXT_PUBLIC_FIREBASE_APP_ID="..."
   NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID="..."
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
   Open http://localhost:3000 (ensure `Adira-Backend` is running on port `5000`).
