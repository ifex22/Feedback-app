import React, { useState, useEffect } from 'react';
import Homepage from './components/Homepage.jsx';
import LoginPage from './components/LoginPage.jsx';
import SignupPage from './components/SignupPage.jsx';
import ForgotPasswordPage from './components/ForgotPasswordPage.jsx';
import Dashboard from './components/Dashboard.jsx';

const App = () => {
  const [currentSection, setCurrentSection] = useState('homepage');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [autoTranslateFeedback, setAutoTranslateFeedback] = useState(null); // New state for auto-translation

  useEffect(() => {
    const loggedInUser = localStorage.getItem('eft.loggedInUser');
    if (loggedInUser) {
      setIsLoggedIn(true);
      setCurrentSection('dashboard');
    }

    // Handle incoming feedback from URL
    const params = new URLSearchParams(window.location.search);
    const feedbackText = params.get('feedback');
    if (feedbackText) {
      const decodedFeedback = decodeURIComponent(feedbackText);
      
      // Store for auto-translation and update state
      localStorage.setItem('eft.autoTranslateFeedback', decodedFeedback);
      setAutoTranslateFeedback(decodedFeedback);

      // Clear the feedback parameter from the URL to prevent re-processing on refresh
      const newUrl = window.location.origin + window.location.pathname;
      window.history.replaceState({}, document.title, newUrl);

      // If already logged in, navigate to dashboard/translator immediately
      if (loggedInUser) {
        setCurrentSection('dashboard');
      }
      // If not logged in, the user will go through login, and Dashboard will pick it up after login.
    }
  }, []);

  const navigateTo = (section) => {
    setCurrentSection(section);
  };

  const handleLogin = (email) => {
    setIsLoggedIn(true);
    localStorage.setItem('eft.loggedInUser', email);
    setCurrentSection('dashboard'); // Navigate to dashboard after login
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    localStorage.removeItem('eft.loggedInUser');
    navigateTo('homepage');
  };

  let content;
  if (isLoggedIn && currentSection === 'dashboard') {
    // Pass autoTranslateFeedback and its setter to Dashboard
    content = <Dashboard navigateTo={navigateTo} handleLogout={handleLogout} autoTranslateFeedback={autoTranslateFeedback} setAutoTranslateFeedback={setAutoTranslateFeedback} />;
  } else if (isLoggedIn && currentSection !== 'dashboard') {
    // If logged in but somehow not on dashboard, redirect to dashboard
    content = <Dashboard navigateTo={navigateTo} handleLogout={handleLogout} autoTranslateFeedback={autoTranslateFeedback} setAutoTranslateFeedback={setAutoTranslateFeedback} />;
  } else {
    switch (currentSection) {
      case 'homepage':
        content = <Homepage navigateTo={navigateTo} />;
        break;
      case 'login':
        content = <LoginPage navigateTo={navigateTo} handleLogin={handleLogin} />;
        break;
      case 'signup':
        content = <SignupPage navigateTo={navigateTo} />;
        break;
      case 'forgot-password':
        content = <ForgotPasswordPage navigateTo={navigateTo} />;
        break;
      default:
        content = <Homepage navigateTo={navigateTo} />; // Fallback
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      {content}
    </div>
  );
};

export default App;