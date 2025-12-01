import React, { useState, useEffect } from 'react';

const Glossary = () => {
  const [glossary, setGlossary] = useState({
    roles: ['Admin', 'User', 'Client', 'Manager'],
    entities: ['Report', 'Invoice', 'Dashboard', 'Profile', 'Settings'],
    actions: ['Create', 'Read', 'Update', 'Delete', 'Generate', 'Approve'],
    modules: ['Auth', 'Billing', 'Reports', 'Notifications', 'Analytics'],
  });
  const [newItem, setNewItem] = useState('');
  const [editingItem, setEditingItem] = useState({ category: '', index: -1, value: '' });
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    const storedGlossary = JSON.parse(localStorage.getItem('eft.glossary') || '{}');
    setGlossary(prev => ({ ...prev, ...storedGlossary }));
  }, []);

  const saveGlossary = (updatedGlossary) => {
    setGlossary(updatedGlossary);
    localStorage.setItem('eft.glossary', JSON.stringify(updatedGlossary));
    setSuccessMessage('Glossary updated successfully!');
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  const handleAddItem = (category) => {
    if (newItem.trim() === '') return;
    const updatedGlossary = {
      ...glossary,
      [category]: [...(glossary[category] || []), newItem.trim()],
    };
    saveGlossary(updatedGlossary);
    setNewItem('');
  };

  const handleEditStart = (category, index, value) => {
    setEditingItem({ category, index, value });
  };

  const handleEditChange = (e) => {
    setEditingItem(prev => ({ ...prev, value: e.target.value }));
  };

  const handleEditSave = () => {
    if (editingItem.value.trim() === '') return;
    const updatedCategory = [...glossary[editingItem.category]];
    updatedCategory[editingItem.index] = editingItem.value.trim();
    const updatedGlossary = {
      ...glossary,
      [editingItem.category]: updatedCategory,
    };
    saveGlossary(updatedGlossary);
    setEditingItem({ category: '', index: -1, value: '' });
  };

  const handleDeleteItem = (category, index) => {
    const updatedCategory = glossary[category].filter((_, i) => i !== index);
    const updatedGlossary = {
      ...glossary,
      [category]: updatedCategory,
    };
    saveGlossary(updatedGlossary);
  };

  return (
    <div className="p-4 bg-white rounded-xl shadow-lg">
      <h2 className="text-2xl font-bold text-text mb-6">Glossary</h2>

      {successMessage && (
        <p className="text-green-600 text-center font-medium mb-4">{successMessage}</p>
      )}

      {Object.keys(glossary).map((category) => (
        <div key={category} className="mb-8 p-4 border border-gray-200 rounded-lg shadow-sm">
          <h3 className="text-xl font-semibold text-text mb-4 capitalize">{category}</h3>
          <div className="flex flex-wrap gap-2 mb-4">
            {glossary[category].map((item, index) => (
              <div
                key={index}
                className="flex items-center bg-accent text-primary px-3 py-1 rounded-full text-sm"
              >
                {editingItem.category === category && editingItem.index === index ? (
                  <input
                    type="text"
                    value={editingItem.value}
                    onChange={handleEditChange}
                    onBlur={handleEditSave}
                    onKeyPress={(e) => {
                      if (e.key === 'Enter') handleEditSave();
                    }}
                    className="bg-white text-text px-2 py-0.5 rounded-md outline-none"
                  />
                ) : (
                  <span>{item}</span>
                )}
                <button
                  onClick={() => handleEditStart(category, index, item)}
                  className="ml-2 text-primary hover:text-primary-dark"
                >
                  ✏️
                </button>
                <button
                  onClick={() => handleDeleteItem(category, index)}
                  className="ml-1 text-red-600 hover:text-red-800"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
          <div className="flex gap-2 mt-4">
            <input
              type="text"
              className="flex-grow px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
              placeholder={`Add new ${category.slice(0, -1)}`}
              value={newItem}
              onChange={(e) => setNewItem(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === 'Enter') handleAddItem(category);
              }}
            />
            <button
              onClick={() => handleAddItem(category)}
              className="bg-primary text-white font-bold py-2 px-4 rounded-lg hover:bg-secondary transition-colors duration-300"
            >
              Add
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Glossary;