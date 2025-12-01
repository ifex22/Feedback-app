import React from 'react';

const Homepage = ({ navigateTo }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-primary to-secondary text-white p-4">
      <div className="max-w-4xl text-center bg-white bg-opacity-10 backdrop-blur-sm rounded-xl shadow-2xl p-8 md:p-12 mb-12">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">
          Enterprise Feedback Translator
        </h1>
        <p className="text-lg md:text-xl mb-10 opacity-90">
          Convert vague client notes into clear, structured design tasks using templates, glossary rules, and export tools.
        </p>
      </div>

      <div className="w-full max-w-4xl bg-white bg-opacity-10 backdrop-blur-sm rounded-xl shadow-2xl p-8 md:p-12 mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-8">Key Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white bg-opacity-20 p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
            <h3 className="text-xl font-semibold mb-2">Translator</h3>
            <p className="text-sm opacity-90 font-semibold">Transform raw client notes into structured design tasks, user stories, and acceptance criteria using intelligent rule-based logic.</p>
          </div>
          <div className="bg-white bg-opacity-20 p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
            <h3 className="text-xl font-semibold mb-2">Templates</h3>
            <p className="text-sm opacity-90 font-semibold">Customize and manage templates for user stories, acceptance criteria, test cases, task cards, and bug reports to standardize your workflow.</p>
          </div>
          <div className="bg-white bg-opacity-20 p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
            <h3 className="text-xl font-semibold mb-2">Glossary</h3>
            <p className="text-sm opacity-90 font-semibold">Define and manage key terms like roles, entities, actions, and modules to ensure consistent language and improve translation accuracy.</p>
          </div>
          <div className="bg-white bg-opacity-20 p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
            <h3 className="text-xl font-semibold mb-2">Exports</h3>
            <p className="text-sm opacity-90 font-semibold">Easily export your generated tasks and application data in various formats like JSON and CSV, or print full project specifications.</p>
          </div>
          <div className="bg-white bg-opacity-20 p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
            <h3 className="text-xl font-semibold mb-2">Settings</h3>
            <p className="text-sm opacity-90 font-semibold">Configure project-specific settings, priority labels, and estimation scales to tailor the application to your team's needs.</p>
          </div>
          <div className="bg-white bg-opacity-20 p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
            <h3 className="text-xl font-semibold mb-2">Incoming Feedback</h3>
            <p className="text-sm opacity-90 font-semibold">Capture feedback directly from URLs or WhatsApp links, manage it in an inbox, and seamlessly send it to the Translator module.</p>
          </div>
        </div>
      </div>

      <button
        onClick={() => navigateTo('login')}
        className="bg-white text-primary hover:bg-gray-100 font-bold py-3 px-8 rounded-full shadow-lg transition-all duration-300 ease-in-out transform hover:scale-105 mb-12"
      >
        Let's Get Started
      </button>

      <footer className="mt-auto text-sm opacity-80">
        &copy; {new Date().getFullYear()} Enterprise Feedback Translator. All rights reserved.
      </footer>
    </div>
  );
};

export default Homepage;