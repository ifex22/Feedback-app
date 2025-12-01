import React, { useState, useEffect } from 'react';
import Translator from './Translator.jsx';
import Templates from './Templates.jsx';
import Glossary from './Glossary.jsx';
import Exports from './Exports.jsx';
import Settings from './Settings.jsx';
import IncomingFeedback from './IncomingFeedback.jsx';

const Dashboard = ({ navigateTo, handleLogout, autoTranslateFeedback, setAutoTranslateFeedback }) => {
  const [activeModule, setActiveModule] = useState('translator');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Effect to handle initial auto-translate feedback
  useEffect(() => {
    // Check if there's feedback to auto-translate, either from prop or localStorage (for initial load after login)
    const feedbackFromStorage = localStorage.getItem('eft.autoTranslateFeedback');
    if (autoTranslateFeedback || feedbackFromStorage) {
      setActiveModule('translator'); // Force switch to translator module
      // Clear it from App's state and localStorage so it doesn't re-trigger
      setAutoTranslateFeedback(null); 
      localStorage.removeItem('eft.autoTranslateFeedback');
    }
  }, [autoTranslateFeedback, setAutoTranslateFeedback]); // Depend on autoTranslateFeedback prop

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const renderModule = () => {
    switch (activeModule) {
      case 'translator':
        // Pass the autoTranslateFeedback directly to Translator
        return <Translator initialInput={autoTranslateFeedback} />;
      case 'templates':
        return <Templates />;
      case 'glossary':
        return <Glossary />;
      case 'exports':
        return <Exports />;
      case 'settings':
        return <Settings />;
      case 'incoming-feedback':
        // Pass navigateTo and setAutoTranslateFeedback to IncomingFeedback
        return <IncomingFeedback navigateTo={navigateTo} setAutoTranslateFeedback={setAutoTranslateFeedback} />;
      default:
        return <Translator />;
    }
  };

  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar for larger screens */}
      <aside className={`hidden md:flex flex-col w-64 bg-primary text-white p-6 shadow-lg`}>
        <h2 className="text-3xl font-bold mb-8 text-center">EFT</h2>
        <nav className="flex-grow space-y-2">
          <button
            onClick={() => setActiveModule('translator')}
            className={`w-full text-left py-3 px-4 rounded-lg transition-colors duration-200 ${
              activeModule === 'translator' ? 'bg-secondary font-semibold' : 'hover:bg-secondary hover:bg-opacity-70'
            }`}
          >
            Translator
          </button>
          <button
            onClick={() => setActiveModule('templates')}
            className={`w-full text-left py-3 px-4 rounded-lg transition-colors duration-200 ${
              activeModule === 'templates' ? 'bg-secondary font-semibold' : 'hover:bg-secondary hover:bg-opacity-70'
            }`}
          >
            Templates
          </button>
          <button
            onClick={() => setActiveModule('glossary')}
            className={`w-full text-left py-3 px-4 rounded-lg transition-colors duration-200 ${
              activeModule === 'glossary' ? 'bg-secondary font-semibold' : 'hover:bg-secondary hover:bg-opacity-70'
            }`}
          >
            Glossary
          </button>
          <button
            onClick={() => setActiveModule('exports')}
            className={`w-full text-left py-3 px-4 rounded-lg transition-colors duration-200 ${
              activeModule === 'exports' ? 'bg-secondary font-semibold' : 'hover:bg-secondary hover:bg-opacity-70'
            }`}
          >
            Exports
          </button>
          <button
            onClick={() => setActiveModule('settings')}
            className={`w-full text-left py-3 px-4 rounded-lg transition-colors duration-200 ${
              activeModule === 'settings' ? 'bg-secondary font-semibold' : 'hover:bg-secondary hover:bg-opacity-70'
            }`}
          >
            Settings
          </button>
          <button
            onClick={() => setActiveModule('incoming-feedback')}
            className={`w-full text-left py-3 px-4 rounded-lg transition-colors duration-200 ${
              activeModule === 'incoming-feedback' ? 'bg-secondary font-semibold' : 'hover:bg-secondary hover:bg-opacity-70'
            }`}
          >
            Incoming Feedback
          </button>
        </nav>
        <button
          onClick={handleLogout}
          className="w-full mt-8 bg-red-500 text-white font-bold py-3 px-4 rounded-lg hover:bg-red-600 transition-colors duration-300"
        >
          Logout
        </button>
      </aside>

      {/* Mobile Header */}
      <header className="md:hidden flex items-center justify-between bg-primary text-white p-4 shadow-lg w-full">
        <h1 className="text-2xl font-bold">EFT</h1>
        <button onClick={toggleSidebar} className="text-white focus:outline-none">
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            {isSidebarOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              ></path>
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              ></path>
            )}
          </svg>
        </button>
      </header>

      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={toggleSidebar}
        ></div>
      )}

      {/* Mobile Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 w-64 bg-primary text-white p-6 shadow-lg transform ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } transition-transform duration-300 ease-in-out z-50 md:hidden`}
      >
        <h2 className="text-3xl font-bold mb-8 text-center">EFT</h2>
        <nav className="flex-grow space-y-2">
          <button
            onClick={() => { setActiveModule('translator'); toggleSidebar(); }}
            className={`w-full text-left py-3 px-4 rounded-lg transition-colors duration-200 ${
              activeModule === 'translator' ? 'bg-secondary font-semibold' : 'hover:bg-secondary hover:bg-opacity-70'
            }`}
          >
            Translator
          </button>
          <button
            onClick={() => { setActiveModule('templates'); toggleSidebar(); }}
            className={`w-full text-left py-3 px-4 rounded-lg transition-colors duration-200 ${
              activeModule === 'templates' ? 'bg-secondary font-semibold' : 'hover:bg-secondary hover:bg-opacity-70'
            }`}
          >
            Templates
          </button>
          <button
            onClick={() => { setActiveModule('glossary'); toggleSidebar(); }}
            className={`w-full text-left py-3 px-4 rounded-lg transition-colors duration-200 ${
              activeModule === 'glossary' ? 'bg-secondary font-semibold' : 'hover:bg-secondary hover:bg-opacity-70'
            }`}
          >
            Glossary
          </button>
          <button
            onClick={() => { setActiveModule('exports'); toggleSidebar(); }}
            className={`w-full text-left py-3 px-4 rounded-lg transition-colors duration-200 ${
              activeModule === 'exports' ? 'bg-secondary font-semibold' : 'hover:bg-secondary hover:bg-opacity-70'
            }`}
          >
            Exports
          </button>
          <button
            onClick={() => { setActiveModule('settings'); toggleSidebar(); }}
            className={`w-full text-left py-3 px-4 rounded-lg transition-colors duration-200 ${
              activeModule === 'settings' ? 'bg-secondary font-semibold' : 'hover:bg-secondary hover:bg-opacity-70'
            }`}
          >
            Settings
          </button>
          <button
            onClick={() => { setActiveModule('incoming-feedback'); toggleSidebar(); }}
            className={`w-full text-left py-3 px-4 rounded-lg transition-colors duration-200 ${
              activeModule === 'incoming-feedback' ? 'bg-secondary font-semibold' : 'hover:bg-secondary hover:bg-opacity-70'
            }`}
          >
            Incoming Feedback
          </button>
        </nav>
        <button
          onClick={handleLogout}
          className="w-full mt-8 bg-red-500 text-white font-bold py-3 px-4 rounded-lg hover:bg-red-600 transition-colors duration-300"
        >
          Logout
        </button>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-4 md:p-8 overflow-auto">
        <div className="max-w-4xl mx-auto">
          {renderModule()}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;