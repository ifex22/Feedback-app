import React, { useState } from 'react';

const ForgotPasswordPage = ({ navigateTo }) => {
  const [email, setEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [userFound, setUserFound] = useState(false);

  const handleEmailSubmit = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    const users = JSON.parse(localStorage.getItem('eft.users') || '[]');
    const userExists = users.some(u => u.email === email);

    if (userExists) {
      setUserFound(true);
      setSuccess('Email found. Please enter your new password.');
    } else {
      setError('No account found with that email.');
      setUserFound(false);
    }
  };

  const handlePasswordReset = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (newPassword !== confirmNewPassword) {
      setError('New passwords do not match.');
      return;
    }

    let users = JSON.parse(localStorage.getItem('eft.users') || '[]');
    const userIndex = users.findIndex(u => u.email === email);

    if (userIndex !== -1) {
      users[userIndex].password = newPassword;
      localStorage.setItem('eft.users', JSON.stringify(users));
      setSuccess('Password reset successfully! Redirecting to login...');
      setTimeout(() => navigateTo('login'), 2000);
    } else {
      setError('Something went wrong. Please try again.');
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-background p-4">
      <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-8">
        <h2 className="text-3xl font-bold text-center text-text mb-8">Forgot Password</h2>
        {!userFound ? (
          <form onSubmit={handleEmailSubmit} className="space-y-6">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                Enter your email
              </label>
              <input
                type="email"
                id="email"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            {error && <p className="text-red-500 text-sm text-center">{error}</p>}
            {success && <p className="text-green-500 text-sm text-center">{success}</p>}
            <button
              type="submit"
              className="w-full bg-primary text-white font-bold py-3 px-4 rounded-lg hover:bg-secondary transition-colors duration-300"
            >
              Find Account
            </button>
          </form>
        ) : (
          <form onSubmit={handlePasswordReset} className="space-y-6">
            <p className="text-center text-gray-700">Resetting password for: <span className="font-semibold">{email}</span></p>
            <div>
              <label htmlFor="newPassword" className="block text-sm font-medium text-gray-700 mb-1">
                New Password
              </label>
              <input
                type="password"
                id="newPassword"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
              />
            </div>
            <div>
              <label htmlFor="confirmNewPassword" className="block text-sm font-medium text-gray-700 mb-1">
                Confirm New Password
              </label>
              <input
                type="password"
                id="confirmNewPassword"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                value={confirmNewPassword}
                onChange={(e) => setConfirmNewPassword(e.target.value)}
                required
              />
            </div>
            {error && <p className="text-red-500 text-sm text-center">{error}</p>}
            {success && <p className="text-green-500 text-sm text-center">{success}</p>}
            <button
              type="submit"
              className="w-full bg-primary text-white font-bold py-3 px-4 rounded-lg hover:bg-secondary transition-colors duration-300"
            >
              Reset Password
            </button>
          </form>
        )}
        <div className="mt-6 text-center text-sm space-y-2">
          <p>
            <button onClick={() => navigateTo('login')} className="text-primary hover:underline">
              Back to Login
            </button>
          </p>
          <p>
            <button onClick={() => navigateTo('homepage')} className="text-gray-600 hover:underline">
              Back to Homepage
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;