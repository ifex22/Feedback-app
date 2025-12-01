import React, { useState, useEffect } from 'react';

const Templates = () => {
  const [templates, setTemplates] = useState({
    userStory: 'As a [role], I want to [action] [entity] in the [module] so that [benefit].',
    acceptanceCriteria: 'Given [context], when [action], then [result].',
    testCases: 'Test Case: [scenario] - Expected Result: [result].',
    taskCard: 'Task: [title]\nDescription: [description]\nModule: [module]',
    bugReport: 'Bug: [title]\nSteps to reproduce: [steps]\nExpected: [expected]\nActual: [actual]',
  });
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    const storedTemplates = JSON.parse(localStorage.getItem('eft.templates') || '{}');
    setTemplates(prev => ({ ...prev, ...storedTemplates }));
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTemplates(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    localStorage.setItem('eft.templates', JSON.stringify(templates));
    setSuccessMessage('Templates saved successfully!');
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  return (
    <div className="p-4 bg-white rounded-xl shadow-lg">
      <h2 className="text-2xl font-bold text-text mb-6">Templates</h2>

      <div className="space-y-6">
        <div>
          <label htmlFor="userStory" className="block text-lg font-medium text-gray-700 mb-2">
            User Story Template
          </label>
          <textarea
            id="userStory"
            name="userStory"
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none resize-y min-h-[100px]"
            value={templates.userStory}
            onChange={handleChange}
          ></textarea>
        </div>

        <div>
          <label htmlFor="acceptanceCriteria" className="block text-lg font-medium text-gray-700 mb-2">
            Acceptance Criteria Template
          </label>
          <textarea
            id="acceptanceCriteria"
            name="acceptanceCriteria"
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none resize-y min-h-[100px]"
            value={templates.acceptanceCriteria}
            onChange={handleChange}
          ></textarea>
        </div>

        <div>
          <label htmlFor="testCases" className="block text-lg font-medium text-gray-700 mb-2">
            Test Cases Template
          </label>
          <textarea
            id="testCases"
            name="testCases"
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none resize-y min-h-[100px]"
            value={templates.testCases}
            onChange={handleChange}
          ></textarea>
        </div>

        <div>
          <label htmlFor="taskCard" className="block text-lg font-medium text-gray-700 mb-2">
            Task Card Template
          </label>
          <textarea
            id="taskCard"
            name="taskCard"
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none resize-y min-h-[100px]"
            value={templates.taskCard}
            onChange={handleChange}
          ></textarea>
        </div>

        <div>
          <label htmlFor="bugReport" className="block text-lg font-medium text-gray-700 mb-2">
            Bug Report Template
          </label>
          <textarea
            id="bugReport"
            name="bugReport"
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none resize-y min-h-[100px]"
            value={templates.bugReport}
            onChange={handleChange}
          ></textarea>
        </div>

        {successMessage && (
          <p className="text-green-600 text-center font-medium">{successMessage}</p>
        )}

        <button
          onClick={handleSave}
          className="w-full bg-primary text-white font-bold py-3 px-4 rounded-lg hover:bg-secondary transition-colors duration-300"
        >
          Save Templates
        </button>
      </div>
    </div>
  );
};

export default Templates;