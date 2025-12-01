# Enterprise Feedback Translator

## Overview
A React-based web application for translating enterprise feedback across different languages. The app uses Vite for development and Tailwind CSS for styling.

## Project Architecture
- **Frontend**: React 18.3.1 with Vite 5.3.1
- **Styling**: Tailwind CSS 3.4.4
- **Build Tool**: Vite
- **Package Manager**: pnpm (based on lockfile)

## Key Features
- User authentication (login/signup/forgot password)
- Dashboard with multiple modules:
  - Translator
  - Templates
  - Glossary
  - Exports
  - Settings
  - Incoming Feedback
- Auto-translate feedback via URL parameters
- Local storage for user session management

## Project Structure
```
/
├── src/
│   ├── components/     # React components
│   │   ├── Dashboard.jsx
│   │   ├── Homepage.jsx
│   │   ├── LoginPage.jsx
│   │   ├── SignupPage.jsx
│   │   ├── Translator.jsx
│   │   ├── Templates.jsx
│   │   ├── Glossary.jsx
│   │   ├── Exports.jsx
│   │   ├── Settings.jsx
│   │   ├── IncomingFeedback.jsx
│   │   └── ForgotPasswordPage.jsx
│   ├── App.jsx         # Main app component
│   ├── main.jsx        # Entry point
│   └── index.css       # Global styles
├── index.html          # HTML template
├── vite.config.js      # Vite configuration
├── tailwind.config.js  # Tailwind configuration
└── package.json        # Dependencies

```

## Recent Changes
- **2025-11-23**: Initial Replit environment setup
  - Created vite.config.js with proper host configuration for Replit proxy
  - Configured dev server to bind to 0.0.0.0:5000 with allowedHosts: true
  - Set up HMR for Replit's HTTPS environment
  - Configured Frontend Server workflow on port 5000
  - Created .gitignore for Node.js/Vite projects
  - Configured deployment as static site (builds to dist folder)
  - Created replit.md for project documentation

## Development
- Dev server runs on port 5000
- Uses localStorage for session management
- No backend API currently implemented (uses mock data)
