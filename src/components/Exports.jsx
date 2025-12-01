import React from 'react';

const Exports = () => {
  const getTasks = () => {
    return JSON.parse(localStorage.getItem('eft.tasks') || '[]');
  };

  const exportFullJSON = () => {
    const data = {
      tasks: getTasks(),
      templates: JSON.parse(localStorage.getItem('eft.templates') || '{}'),
      glossary: JSON.parse(localStorage.getItem('eft.glossary') || '{}'),
      settings: JSON.parse(localStorage.getItem('eft.settings') || '{}'),
      users: JSON.parse(localStorage.getItem('eft.users') || '[]').map(u => ({ email: u.email })), // Exclude passwords
      incomingFeedback: JSON.parse(localStorage.getItem('eft.incomingFeedback') || '[]'),
    };
    const jsonContent = JSON.stringify(data, null, 2);
    const blob = new Blob([jsonContent], { type: 'application/json;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.setAttribute('download', `eft_full_export_${Date.now()}.json`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const exportTasksCSV = () => {
    const tasks = getTasks();
    if (tasks.length === 0) {
      alert('No tasks to export.');
      return;
    }

    const headers = ["ID", "Title", "Type", "Module", "User Story", "Acceptance Criteria", "Test Cases", "Estimate", "Priority", "Tags", "Raw Notes"];
    const csvRows = [headers.join(',')];

    tasks.forEach(task => {
      const values = [
        task.id,
        task.title,
        task.type,
        task.module,
        task.userStory,
        task.acceptanceCriteria,
        task.testCases,
        task.estimate,
        task.priority,
        task.tags.join('; '),
        task.rawNotes.replace(/"/g, '""')
      ];
      csvRows.push(values.map(v => `"${v}"`).join(','));
    });

    const csvContent = csvRows.join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.setAttribute('download', `eft_tasks_export_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const printSpecification = () => {
    const tasks = getTasks();
    const templates = JSON.parse(localStorage.getItem('eft.templates') || '{}');
    const glossary = JSON.parse(localStorage.getItem('eft.glossary') || '{}');
    const settings = JSON.parse(localStorage.getItem('eft.settings') || '{}');

    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
      <html>
        <head>
          <title>Enterprise Feedback Translator Specification</title>
          <style>
            body { font-family: sans-serif; padding: 20px; line-height: 1.6; color: #333; }
            h1, h2, h3 { color: #3B82F6; margin-top: 20px; margin-bottom: 10px; }
            h1 { font-size: 2.5em; }
            h2 { font-size: 1.8em; border-bottom: 1px solid #eee; padding-bottom: 5px; }
            h3 { font-size: 1.4em; }
            .section { margin-bottom: 30px; padding: 15px; border: 1px solid #eee; border-radius: 8px; background-color: #f9f9f9; }
            .item { margin-bottom: 10px; }
            .item strong { display: inline-block; width: 120px; }
            pre { background-color: #eef; padding: 10px; border-radius: 5px; white-space: pre-wrap; font-size: 0.9em; }
            ul { list-style-type: disc; margin-left: 20px; }
            table { width: 100%; border-collapse: collapse; margin-top: 10px; }
            th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
            th { background-color: #f2f2f2; }
          </style>
        </head>
        <body>
          <h1>Enterprise Feedback Translator Specification</h1>

          <div class="section">
            <h2>Settings</h2>
            <div class="item"><strong>Project Name:</strong> ${settings.projectName || 'N/A'}</div>
            <div class="item"><strong>Priority Labels:</strong> ${settings.priorityLabels ? settings.priorityLabels.join(', ') : 'N/A'}</div>
            <div class="item"><strong>Estimation Scale:</strong> ${settings.estimationScale ? settings.estimationScale.join(', ') : 'N/A'}</div>
            <h3>Manual Configuration</h3>
            <div class="item"><strong>API Key:</strong> ${settings.apiKey || 'N/A'}</div>
            <div class="item"><strong>Base URL:</strong> ${settings.baseURL || 'N/A'}</div>
            <div class="item"><strong>Database String:</strong> ${settings.databaseString || 'N/A'}</div>
          </div>

          <div class="section">
            <h2>Templates</h2>
            <div class="item"><strong>User Story:</strong> <pre>${templates.userStory || 'N/A'}</pre></div>
            <div class="item"><strong>Acceptance Criteria:</strong> <pre>${templates.acceptanceCriteria || 'N/A'}</pre></div>
            <div class="item"><strong>Test Cases:</strong> <pre>${templates.testCases || 'N/A'}</pre></div>
            <div class="item"><strong>Task Card:</strong> <pre>${templates.taskCard || 'N/A'}</pre></div>
            <div class="item"><strong>Bug Report:</strong> <pre>${templates.bugReport || 'N/A'}</pre></div>
          </div>

          <div class="section">
            <h2>Glossary</h2>
            <h3>Roles</h3><ul>${(glossary.roles || []).map(item => `<li>${item}</li>`).join('')}</ul>
            <h3>Entities</h3><ul>${(glossary.entities || []).map(item => `<li>${item}</li>`).join('')}</ul>
            <h3>Actions</h3><ul>${(glossary.actions || []).map(item => `<li>${item}</li>`).join('')}</ul>
            <h3>Modules</h3><ul>${(glossary.modules || []).map(item => `<li>${item}</li>`).join('')}</ul>
          </div>

          <div class="section">
            <h2>Generated Tasks</h2>
            ${tasks.length === 0 ? '<p>No tasks generated.</p>' : `
              <table>
                <thead>
                  <tr>
                    <th>Title</th>
                    <th>Type</th>
                    <th>Module</th>
                    <th>Priority</th>
                    <th>Estimate</th>
                  </tr>
                </thead>
                <tbody>
                  ${tasks.map(task => `
                    <tr>
                      <td>${task.title}</td>
                      <td>${task.type}</td>
                      <td>${task.module}</td>
                      <td>${task.priority}</td>
                      <td>${task.estimate}</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
              ${tasks.map(task => `
                <h3>Task: ${task.title} (ID: ${task.id})</h3>
                <div class="item"><strong>Type:</strong> ${task.type}</div>
                <div class="item"><strong>Module:</strong> ${task.module}</div>
                <div class="item"><strong>User Story:</strong> <pre>${task.userStory}</pre></div>
                <div class="item"><strong>Acceptance Criteria:</strong> <pre>${task.acceptanceCriteria}</pre></div>
                <div class="item"><strong>Test Cases:</strong> <pre>${task.testCases}</pre></div>
                <div class="item"><strong>Estimate:</strong> ${task.estimate}</div>
                <div class="item"><strong>Priority:</strong> ${task.priority}</div>
                <div class="item"><strong>Tags:</strong> ${task.tags.join(', ')}</div>
                <div class="item"><strong>Raw Notes:</strong> <pre>${task.rawNotes}</pre></div>
                <hr style="margin: 20px 0; border-color: #eee;">
              `).join('')}
            `}
          </div>
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.print();
  };

  return (
    <div className="p-4 bg-white rounded-xl shadow-lg">
      <h2 className="text-2xl font-bold text-text mb-6">Exports</h2>

      <div className="space-y-4">
        <div className="p-4 border border-gray-200 rounded-lg shadow-sm">
          <h3 className="text-xl font-semibold text-text mb-3">Export All Data as JSON</h3>
          <p className="text-gray-600 mb-4">
            Exports all application data (tasks, templates, glossary, settings, users, incoming feedback) as a single JSON file.
          </p>
          <button
            onClick={exportFullJSON}
            className="w-full bg-primary text-white font-bold py-3 px-4 rounded-lg hover:bg-secondary transition-colors duration-300"
          >
            Download Full JSON
          </button>
        </div>

        <div className="p-4 border border-gray-200 rounded-lg shadow-sm">
          <h3 className="text-xl font-semibold text-text mb-3">Export Tasks as CSV</h3>
          <p className="text-gray-600 mb-4">
            Exports all generated tasks into a Comma Separated Values (CSV) file, suitable for spreadsheets.
          </p>
          <button
            onClick={exportTasksCSV}
            className="w-full bg-green-500 text-white font-bold py-3 px-4 rounded-lg hover:bg-green-600 transition-colors duration-300"
          >
            Download Tasks CSV
          </button>
        </div>

        <div className="p-4 border border-gray-200 rounded-lg shadow-sm">
          <h3 className="text-xl font-semibold text-text mb-3">Print Full Specification</h3>
          <p className="text-gray-600 mb-4">
            Generates a printable document containing all current settings, templates, glossary, and tasks.
          </p>
          <button
            onClick={printSpecification}
            className="w-full bg-gray-500 text-white font-bold py-3 px-4 rounded-lg hover:bg-gray-600 transition-colors duration-300"
          >
            Print Specification
          </button>
        </div>
      </div>
    </div>
  );
};

export default Exports;