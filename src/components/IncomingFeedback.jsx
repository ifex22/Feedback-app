import React, { useState, useEffect } from 'react';

const IncomingFeedback = ({ navigateTo, setAutoTranslateFeedback }) => { // Add navigateTo and setAutoTranslateFeedback props
  const [feedbackText, setFeedbackText] = useState('');
  const [inbox, setInbox] = useState([]);
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    const storedInbox = JSON.parse(localStorage.getItem('eft.incomingFeedback') || '[]');
    setInbox(storedInbox);
  }, []);

  const saveInbox = (updatedInbox) => {
    setInbox(updatedInbox);
    localStorage.setItem('eft.incomingFeedback', JSON.stringify(updatedInbox));
  };

  const handleAddToInbox = () => {
    if (!feedbackText.trim()) return;

    const newItem = {
      id: Date.now(),
      text: feedbackText.trim(),
      date: new Date().toLocaleString(),
    };

    saveInbox([newItem, ...inbox]);
    setFeedbackText('');
    setSuccessMessage('Feedback added to inbox!');
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  const handleSendToTranslator = (text) => {
    // Use the new auto-translate mechanism
    localStorage.setItem('eft.autoTranslateFeedback', text);
    setAutoTranslateFeedback(text); // Update App's state to trigger Dashboard
    navigateTo('dashboard'); // Navigate to dashboard, which will then switch to translator
  };

  const handleDeleteFeedback = (id) => {
    const updatedInbox = inbox.filter(item => item.id !== id);
    saveInbox(updatedInbox);
    setSuccessMessage('Feedback deleted.');
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  return (
    <div className="p-4 bg-white rounded-xl shadow-lg">
      <h2 className="text-2xl font-bold text-text mb-6">Incoming Feedback</h2>

      {successMessage && (
        <p className="text-green-600 text-center font-medium mb-4">{successMessage}</p>
      )}

      <div className="mb-8 p-4 border border-gray-200 rounded-lg shadow-sm">
        <h3 className="text-xl font-semibold text-text mb-3">URL / WhatsApp Capture</h3>
        <p className="text-gray-600 mb-4">
          This section automatically captures feedback from the URL parameter `?feedback=`.
          <br />
          Example URL: <code className="bg-gray-100 p-1 rounded-md text-sm">https://YOUR_APP_URL/?feedback=Your%20text%20here</code>
          <br />
          WhatsApp Link: <code className="bg-gray-100 p-1 rounded-md text-sm">https://wa.me/?text=Your%20feedback%0A%0AOpen:%20https://YOUR_APP_URL/?feedback=Your%20feedback</code>
        </p>
        <p className="text-gray-600">
          Captured feedback appears directly in the "Captured External Feedback" textarea below.
        </p>
      </div>

      <div className="mb-8">
        <label htmlFor="capturedFeedback" className="block text-lg font-medium text-gray-700 mb-2">
          Captured External Feedback
        </label>
        <textarea
          id="capturedFeedback"
          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none resize-y min-h-[120px]"
          value={feedbackText}
          onChange={(e) => setFeedbackText(e.target.value)}
          placeholder="Feedback from URL or manually entered will appear here."
        ></textarea>
        <button
          onClick={handleAddToInbox}
          className="mt-4 bg-primary text-white font-bold py-2 px-6 rounded-lg hover:bg-secondary transition-colors duration-300"
        >
          Add to Inbox
        </button>
      </div>

      <div>
        <h3 className="text-xl font-bold text-text mb-4">Feedback Inbox</h3>
        {inbox.length === 0 ? (
          <p className="text-gray-600">No incoming feedback in the inbox.</p>
        ) : (
          <div className="space-y-4">
            {inbox.map((item) => (
              <div key={item.id} className="bg-gray-50 border border-gray-200 rounded-lg p-4 shadow-sm">
                <p className="text-gray-800 mb-2 whitespace-pre-wrap">{item.text}</p>
                <p className="text-sm text-gray-500 mb-3">Received: {item.date}</p>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => handleSendToTranslator(item.text)}
                    className="bg-blue-500 text-white text-sm py-2 px-4 rounded-lg hover:bg-blue-600 transition-colors"
                  >
                    Send to Translator
                  </button>
                  <button
                    onClick={() => handleDeleteFeedback(item.id)}
                    className="bg-red-500 text-white text-sm py-2 px-4 rounded-lg hover:bg-red-600 transition-colors"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default IncomingFeedback;