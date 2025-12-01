import React, { useState, useEffect } from 'react';

const Settings = () => {
  const [settings, setSettings] = useState({
    projectName: 'Enterprise Feedback Translator',
    priorityLabels: ['Urgent', 'ASAP', 'High', 'Medium', 'Low'],
    estimationScale: ['1', '2', '3', '4', '5'],
    apiKey: '',
    baseURL: '',
    databaseString: '',
  });
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    const storedSettings = JSON.parse(localStorage.getItem('eft.settings') || '{}');
    setSettings(prev => ({ ...prev, ...storedSettings }));
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSettings(prev => ({ ...prev, [name]: value }));
  };

  const handleArrayChange = (name, value) => {
    setSettings(prev => ({ ...prev, [name]: value.split(',').map(item => item.trim()).filter(item => item !== '') }));
  };

  const handleSave = () => {
    localStorage.setItem('eft.settings', JSON.stringify(settings));
    setSuccessMessage('Settings saved successfully!');
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  return (
    <div className="p-4 bg-white rounded-xl shadow-lg">
      <h2 className="text-2xl font-bold text-text mb-6">Settings</h2>

      {successMessage && (
        <p className="text-green-600 text-center font-medium mb-4">{successMessage}</p>
      )}

      <div className="space-y-6">
        <div className="p-4 border border-gray-200 rounded-lg shadow-sm">
          <h3 className="text-xl font-semibold text-text mb-3">General Settings</h3>
          <div>
            <label htmlFor="projectName" className="block text-lg font-medium text-gray-700 mb-2">
              Project Name
            </label>
            <input
              type="text"
              id="projectName"
              name="projectName"
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
              value={settings.projectName}
              onChange={handleChange}
            />
          </div>
          <div className="mt-4">
            <label htmlFor="priorityLabels" className="block text-lg font-medium text-gray-700 mb-2">
              Priority Labels (comma-separated)
            </label>
            <input
              type="text"
              id="priorityLabels"
              name="priorityLabels"
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
              value={settings.priorityLabels.join(', ')}
              onChange={(e) => handleArrayChange('priorityLabels', e.target.value)}
            />
          </div>
          <div className="mt-4">
            <label htmlFor="estimationScale" className="block text-lg font-medium text-gray-700 mb-2">
              Estimation Scale (comma-separated numbers)
            </label>
            <input
              type="text"
              id="estimationScale"
              name="estimationScale"
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
              value={settings.estimationScale.join(', ')}
              onChange={(e) => handleArrayChange('estimationScale', e.target.value)}
            />
          </div>
        </div>

        <div className="p-4 border border-gray-200 rounded-lg shadow-sm">
          <h3 className="text-xl font-semibold text-text mb-3">Manual Configuration Section</h3>
          <p className="text-gray-600 mb-4">
            These fields are for storage only and are not automatically integrated into the application logic.
          </p>
          <div>
            <label htmlFor="apiKey" className="block text-lg font-medium text-gray-700 mb-2">
              API Key
            </label>
            <input
              type="text"
              id="apiKey"
              name="apiKey"
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
              value={settings.apiKey}
              onChange={handleChange}
            />
          </div>
          <div className="mt-4">
            <label htmlFor="baseURL" className="block text-lg font-medium text-gray-700 mb-2">
              Base URL
            </label>
            <input
              type="text"
              id="baseURL"
              name="baseURL"
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
              value={settings.baseURL}
              onChange={handleChange}
            />
          </div>
          <div className="mt-4">
            <label htmlFor="databaseString" className="block text-lg font-medium text-gray-700 mb-2">
              Database String
            </label>
            <input
              type="text"
              id="databaseString"
              name="databaseString"
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
              value={settings.databaseString}
              onChange={handleChange}
            />
          </div>
        </div>

        <button
          onClick={handleSave}
          className="w-full bg-primary text-white font-bold py-3 px-4 rounded-lg hover:bg-secondary transition-colors duration-300"
        >
          Save Settings
        </button>
      </div>
    </div>
  );
};

export default Settings;