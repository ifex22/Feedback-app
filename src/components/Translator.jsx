import React, { useState, useEffect, useRef } from 'react';

const Translator = ({ initialInput }) => { // Accept initialInput prop
  const [rawNotes, setRawNotes] = useState('');
  const [tasks, setTasks] = useState([]);
  const [expandedTask, setExpandedTask] = useState(null);
  const initialInputProcessed = useRef(false); // Flag to prevent re-processing

  useEffect(() => {
    const storedTasks = JSON.parse(localStorage.getItem('eft.tasks') || '[]');
    setTasks(storedTasks);
  }, []);

  // New useEffect to handle initialInput from props
  useEffect(() => {
    if (initialInput && !initialInputProcessed.current) {
      setRawNotes(initialInput);
      // Call translateNotes directly with the initialInput
      translateNotes(initialInput);
      initialInputProcessed.current = true; // Mark as processed
    }
  }, [initialInput]); // Depend on initialInput

  const saveTasks = (updatedTasks) => {
    setTasks(updatedTasks);
    localStorage.setItem('eft.tasks', JSON.stringify(updatedTasks));
  };

  const getGlossary = () => {
    return JSON.parse(localStorage.getItem('eft.glossary') || '{}');
  };

  const getTemplates = () => {
    return JSON.parse(localStorage.getItem('eft.templates') || '{}');
  };

  const getSettings = () => {
    return JSON.parse(localStorage.getItem('eft.settings') || '{}');
  };

  // Modified to accept an optional input string
  const translateNotes = (inputToTranslate = rawNotes) => {
    if (!inputToTranslate.trim()) return;

    const glossary = getGlossary();
    const templates = getTemplates();
    const settings = getSettings();

    const roles = glossary.roles || [];
    const entities = glossary.entities || [];
    const actions = glossary.actions || [];
    const modules = glossary.modules || [];
    const priorityWords = settings.priorityLabels || ['Urgent', 'ASAP', 'High', 'Medium', 'Low']; // Use settings default
    const estimationScale = settings.estimationScale || ['1', '2', '3', '4', '5']; // Use settings default

    const lowerCaseNotes = inputToTranslate.toLowerCase();

    // Simple rule-based detection
    const detectedRoles = roles.filter(role => lowerCaseNotes.includes(role.toLowerCase()));
    const detectedEntities = entities.filter(entity => lowerCaseNotes.includes(entity.toLowerCase()));
    const detectedActions = actions.filter(action => lowerCaseNotes.includes(action.toLowerCase()));
    const detectedModules = modules.filter(module => lowerCaseNotes.includes(module.toLowerCase()));
    const detectedPriority = priorityWords.some(word => lowerCaseNotes.includes(word.toLowerCase())) ? 'High' : 'Medium';

    const generateUserStory = (notes) => {
      const template = templates.userStory || 'As a [role], I want to [action] [entity] in the [module] so that [benefit].';
      let story = template
        .replace('[role]', detectedRoles.length > 0 ? detectedRoles[0] : 'user')
        .replace('[action]', detectedActions.length > 0 ? detectedActions[0] : 'perform an action')
        .replace('[entity]', detectedEntities.length > 0 ? detectedEntities[0] : 'data')
        .replace('[module]', detectedModules.length > 0 ? detectedModules[0] : 'system');
      return story;
    };

    const generateAcceptanceCriteria = (notes) => {
      const template = templates.acceptanceCriteria || 'Given [context], when [action], then [result].';
      return template; // Simplified for now, can be expanded with more rules
    };

    const generateTestCases = (notes) => {
      const template = templates.testCases || 'Test Case: [scenario] - Expected Result: [result].';
      return template; // Simplified for now
    };

    const newTask = {
      id: Date.now(),
      title: `Task from: ${inputToTranslate.substring(0, 50)}...`,
      type: 'Feature', // Default
      module: detectedModules.length > 0 ? detectedModules[0] : 'General',
      userStory: generateUserStory(inputToTranslate),
      acceptanceCriteria: generateAcceptanceCriteria(inputToTranslate),
      testCases: generateTestCases(inputToTranslate),
      estimate: estimationScale[0] || '3', // Default to first estimate or '3'
      priority: detectedPriority,
      tags: [...new Set([...detectedRoles, ...detectedEntities, ...detectedActions, ...detectedModules])],
      rawNotes: inputToTranslate,
    };

    saveTasks([newTask, ...tasks]);
    // Only clear rawNotes if it was triggered by the button, not initialInput
    if (inputToTranslate === rawNotes) {
      setRawNotes('');
    }
  };

  const copyTask = (task) => {
    const taskText = `
Title: ${task.title}
Type: ${task.type}
Module: ${task.module}
User Story: ${task.userStory}
Acceptance Criteria: ${task.acceptanceCriteria}
Test Cases: ${task.testCases}
Estimate: ${task.estimate}
Priority: ${task.priority}
Tags: ${task.tags.join(', ')}
Raw Notes: ${task.rawNotes}
    `;
    navigator.clipboard.writeText(taskText);
  };

  const exportTaskCSV = (task) => {
    const headers = ["Title", "Type", "Module", "User Story", "Acceptance Criteria", "Test Cases", "Estimate", "Priority", "Tags", "Raw Notes"];
    const values = [
      task.title,
      task.type,
      task.module,
      task.userStory,
      task.acceptanceCriteria,
      task.testCases,
      task.estimate,
      task.priority,
      task.tags.join('; '),
      task.rawNotes.replace(/"/g, '""') // Escape double quotes for CSV
    ];
    const csvContent = headers.join(',') + '\n' + values.map(v => `"${v}"`).join(',');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.setAttribute('download', `task_${task.id}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const exportTaskJSON = (task) => {
    const jsonContent = JSON.stringify(task, null, 2);
    const blob = new Blob([jsonContent], { type: 'application/json;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.setAttribute('download', `task_${task.id}.json`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const printTask = (task) => {
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
      <html>
        <head>
          <title>Task ${task.id}</title>
          <style>
            body { font-family: sans-serif; padding: 20px; }
            h1 { color: #3B82F6; }
            div { margin-bottom: 10px; }
            strong { display: inline-block; width: 150px; }
            pre { background-color: #f4f4f4; padding: 10px; border-radius: 5px; white-space: pre-wrap; }
          </style>
        </head>
        <body>
          <h1>Task Details</h1>
          <div><strong>Title:</strong> ${task.title}</div>
          <div><strong>Type:</strong> ${task.type}</div>
          <div><strong>Module:</strong> ${task.module}</div>
          <div><strong>User Story:</strong> ${task.userStory}</div>
          <div><strong>Acceptance Criteria:</strong> ${task.acceptanceCriteria}</div>
          <div><strong>Test Cases:</strong> ${task.testCases}</div>
          <div><strong>Estimate:</strong> ${task.estimate}</div>
          <div><strong>Priority:</strong> ${task.priority}</div>
          <div><strong>Tags:</strong> ${task.tags.join(', ')}</div>
          <div><strong>Raw Notes:</strong> <pre>${task.rawNotes}</pre></div>
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.print();
  };

  return (
    <div className="p-4 bg-white rounded-xl shadow-lg">
      <h2 className="text-2xl font-bold text-text mb-6">Translator</h2>

      <div className="mb-8">
        <label htmlFor="rawNotes" className="block text-lg font-medium text-gray-700 mb-2">
          Raw Client Notes
        </label>
        <textarea
          id="rawNotes"
          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none resize-y min-h-[150px]"
          value={rawNotes}
          onChange={(e) => setRawNotes(e.target.value)}
          placeholder="Paste client feedback or notes here..."
        ></textarea>
        <button
          onClick={() => translateNotes()} // Call without argument for manual trigger
          className="mt-4 bg-primary text-white font-bold py-2 px-6 rounded-lg hover:bg-secondary transition-colors duration-300"
        >
          Translate
        </button>
      </div>

      <div>
        <h3 className="text-xl font-bold text-text mb-4">Generated Tasks</h3>
        {tasks.length === 0 ? (
          <p className="text-gray-600">No tasks generated yet.</p>
        ) : (
          <div className="space-y-4">
            {tasks.map((task) => (
              <div key={task.id} className="bg-gray-50 border border-gray-200 rounded-lg p-4 shadow-sm">
                <div
                  className="flex justify-between items-center cursor-pointer"
                  onClick={() => setExpandedTask(expandedTask === task.id ? null : task.id)}
                >
                  <h4 className="text-lg font-semibold text-text">{task.title}</h4>
                  <span className="text-gray-500">
                    {expandedTask === task.id ? '▲' : '▼'}
                  </span>
                </div>
                {expandedTask === task.id && (
                  <div className="mt-4 border-t border-gray-200 pt-4 space-y-3">
                    <p><strong>Type:</strong> {task.type}</p>
                    <p><strong>Module:</strong> {task.module}</p>
                    <p><strong>User Story:</strong> {task.userStory}</p>
                    <p><strong>Acceptance Criteria:</strong> {task.acceptanceCriteria}</p>
                    <p><strong>Test Cases:</strong> {task.testCases}</p>
                    <p><strong>Estimate:</strong> {task.estimate}</p>
                    <p><strong>Priority:</strong> {task.priority}</p>
                    <p><strong>Tags:</strong> {task.tags.join(', ')}</p>
                    <p><strong>Raw Notes:</strong> <pre className="bg-gray-100 p-2 rounded-md text-sm whitespace-pre-wrap">{task.rawNotes}</pre></p>
                    <div className="flex flex-wrap gap-2 mt-4">
                      <button
                        onClick={() => copyTask(task)}
                        className="bg-blue-500 text-white text-sm py-2 px-4 rounded-lg hover:bg-blue-600 transition-colors"
                      >
                        Copy
                      </button>
                      <button
                        onClick={() => exportTaskCSV(task)}
                        className="bg-green-500 text-white text-sm py-2 px-4 rounded-lg hover:bg-green-600 transition-colors"
                      >
                        Export CSV
                      </button>
                      <button
                        onClick={() => exportTaskJSON(task)}
                        className="bg-purple-500 text-white text-sm py-2 px-4 rounded-lg hover:bg-purple-600 transition-colors"
                      >
                        Export JSON
                      </button>
                      <button
                        onClick={() => printTask(task)}
                        className="bg-gray-500 text-white text-sm py-2 px-4 rounded-lg hover:bg-gray-600 transition-colors"
                      >
                        Print
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Translator;