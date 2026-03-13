import React, { useState } from 'react';
import { Lock } from 'lucide-react';

const Login = ({ setIsAuthenticated }) => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleUnlock = (e) => {
    e.preventDefault();
    
    // Get stored password or use default 'qwerty'
    let storedPassword = localStorage.getItem('appPassword');
    if (!storedPassword) {
      storedPassword = 'qwerty';
      localStorage.setItem('appPassword', storedPassword);
    }

    if (password === storedPassword) {
      setIsAuthenticated(true);
    } else {
      setError('Incorrect password. Please try again.');
      // Auto-clear error after 3 seconds
      setTimeout(() => setError(''), 3000);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-950 font-sans px-4">
      <div className="w-full max-w-md bg-gray-900 border border-gray-800 rounded-2xl shadow-2xl p-8 flex flex-col items-center">
        
        <div className="w-16 h-16 bg-gray-950 border border-gray-800 rounded-full flex items-center justify-center mb-6 shadow-sm">
          <Lock className="w-8 h-8 text-indigo-400" />
        </div>

        <h1 className="text-2xl font-bold text-gray-100 tracking-wide mb-2 text-center">
          Sovereign AI Secure Access
        </h1>
        
        <p className="text-sm text-gray-500 text-center mb-8">
          Enter password to unlock your private AI system.
        </p>

        <form onSubmit={handleUnlock} className="w-full space-y-6">
          <div className="space-y-1">
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className={`w-full bg-gray-950 border ${error ? 'border-rose-500/50 focus:border-rose-500' : 'border-gray-800 focus:border-indigo-500/50'} text-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none transition-colors placeholder-gray-600 text-center tracking-widest`}
              required
            />
            {error && (
              <p className="text-xs text-rose-400 text-center pt-2 font-medium tracking-wide animate-pulse">
                {error}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-lg px-4 py-3 text-sm transition-all shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={!password}
          >
            Unlock
          </button>
        </form>

      </div>
    </div>
  );
};

export default Login;
