import React, { useState } from 'react';

const LoginPage = ({ navigateTo, handleLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    const users = JSON.parse(localStorage.getItem('eft.users') || '[]');
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
      handleLogin(email);
    } else {
      setError('Invalid email or password.');
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-background p-4">
      <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-8">
        <h2 className="text-3xl font-bold text-center text-text mb-8">Login</h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
              Email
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
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              id="password"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          {error && <p className="text-red-500 text-sm text-center">{error}</p>}
          <button
            type="submit"
            className="w-full bg-primary text-white font-bold py-3 px-4 rounded-lg hover:bg-secondary transition-colors duration-300"
          >
            Login
          </button>
        </form>
        <div className="mt-6 text-center text-sm space-y-2">
          <p>
            Don't have an account?{' '}
            <button onClick={() => navigateTo('signup')} className="text-primary hover:underline">
              Sign up
            </button>
          </p>
          <p>
            <button onClick={() => navigateTo('forgot-password')} className="text-primary hover:underline">
              Forgot Password?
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

export default LoginPage;