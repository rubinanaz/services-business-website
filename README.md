# Services Business Website

A modern, responsive business website built with **React**, **Vite** and **Firebase**. It showcases services, portfolio work and testimonials, and collects leads through secure Firestore-backed forms.

🔗 **Live Demo:** [rubina-servics-website.web.app](https://rubina-servics-website.web.app)

---

## ✨ Features

- 📱 Fully responsive design for mobile, tablet and desktop
- 📬 Contact form with submissions stored in Firestore
- 💼 Quote request form for potential clients
- 📝 Blog with a comment system
- 📧 Newsletter subscription
- 🖼️ Filterable portfolio gallery
- 💬 Testimonials slider and FAQ section
- 🔒 Secure Firestore rules (create-only, no public read/write access)

## 🛠️ Tech Stack

| Category  | Technology                     |
|-----------|--------------------------------|
| Frontend  | React, JavaScript, CSS         |
| Build     | Vite                           |
| Backend   | Firebase Firestore             |
| Hosting   | Firebase Hosting               |

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/rubinanaz/services-business-website.git
cd services-business-website
```

### 2. Install dependencies

```bash
npm install
```

### 3. Add environment variables

Create a `.env` file in the project root and add your Firebase config:

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

### 4. Run locally

```bash
npm run dev
```

### 5. Build and deploy

```bash
npm run build
firebase deploy
```

## 📁 Project Structure

```
src/
├── components/   # Layout and reusable sections
├── pages/        # Home and other pages
├── data/         # Site content
├── lib/          # Firebase setup
└── styles/       # Global styles
```

## 📄 License

This project is available for portfolio and learning purposes.
