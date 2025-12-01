'use client';

import { useState } from 'react';

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setSuccessMessage('');
    setErrorMessage('');

    try {
      const response = await fetch('http://localhost:8000/api/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: username,
          password: password,
        }),
      });

      const data = await response.json();

      if (data.success) {
        // Store token if provided
        if (data.token) {
          localStorage.setItem('token', data.token);
        }
        
        // Show success message with user details
        setSuccessMessage(
          `✅ Login successful! Welcome, ${data.user.name} (${data.user.role}). ` +
          `Validated: Username/Email: ${data.user.username || data.user.email}, ` +
          `Password: ✓ Validated`
        );
        
        // Redirect after 3 seconds to see the message
        setTimeout(() => {
          window.location.href = '/';
        }, 3000);
      } else {
        setErrorMessage(data.message || 'Login failed. Please check your credentials.');
      }
    } catch (error) {
      console.error('Login error:', error);
      setErrorMessage('An error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Yellow Background with Graphics */}
      <div className="hidden lg:flex lg:w-2/5 bg-[#FFD700] relative overflow-hidden items-center justify-center">
        <div className="relative w-full h-full flex items-center justify-center">
          {/* 3D Financial Graphics */}
          <div className="relative w-96 h-96">
            {/* Shortest Pink Pedestal (left) */}
            <div className="absolute left-1/4 top-1/2 -translate-x-1/2 -translate-y-1/2">
              <div className="relative">
                {/* Pink Pedestal with 3D effect */}
                <div className="w-14 h-24 bg-pink-200 rounded-lg shadow-2xl transform rotate-6" 
                     style={{
                       background: 'linear-gradient(135deg, #fbcfe8 0%, #f9a8d4 100%)',
                       boxShadow: '0 10px 25px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.3)'
                     }}>
                </div>
                {/* Toggle Switch on top */}
                <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-10 h-5 bg-gray-300 rounded-full shadow-lg">
                  <div className="w-4 h-4 bg-white rounded-full mt-0.5 ml-0.5 shadow-md"></div>
                </div>
              </div>
            </div>

            {/* Middle Light Grey Pedestal */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
              <div className="w-16 h-28 bg-gray-200 rounded-lg shadow-2xl transform -rotate-6"
                   style={{
                     background: 'linear-gradient(135deg, #e5e7eb 0%, #d1d5db 100%)',
                     boxShadow: '0 10px 25px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.3)'
                   }}>
              </div>
            </div>

            {/* Tallest White Pedestal with Credit Card (right) */}
            <div className="absolute left-3/4 top-1/2 -translate-x-1/2 -translate-y-1/2">
              <div className="relative">
                {/* White Pedestal with 3D effect */}
                <div className="w-20 h-36 bg-white rounded-lg shadow-2xl transform rotate-12"
                     style={{
                       background: 'linear-gradient(135deg, #ffffff 0%, #f3f4f6 100%)',
                       boxShadow: '0 15px 30px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.5)'
                     }}>
                </div>
                {/* Credit Card floating above */}
                <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-36 h-24 bg-teal-500 rounded-xl shadow-2xl transform -rotate-6 hover:scale-105 transition-transform"
                     style={{
                       background: 'linear-gradient(135deg, #14b8a6 0%, #0d9488 100%)',
                       boxShadow: '0 20px 40px rgba(0,0,0,0.3)'
                     }}>
                  <div className="p-4 text-white h-full flex flex-col justify-between">
                    <div className="text-xs font-mono tracking-wider">0000 0000 0000 0000</div>
                    <div className="flex justify-between items-end">
                      <div className="text-xs">00/00</div>
                      <div className="text-xs font-semibold">ASCEND</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Teal Arrow/Trend Line going upward */}
            <svg
              className="absolute left-1/4 top-1/3 w-48 h-48"
              viewBox="0 0 120 120"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M 20 100 L 40 80 L 60 60 L 80 40 L 100 20 L 110 10"
                stroke="#14b8a6"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
                style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.2))' }}
              />
              <polygon
                points="110,10 103,5 103,8 110,10"
                fill="#14b8a6"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="flex-1 flex items-center justify-center bg-white p-8">
        <div className="w-full max-w-md">
          {/* Logo and Welcome Text */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">ASCEND BANK</h1>
            <p className="text-gray-600 text-lg">Welcome to Ascend Bank!</p>
          </div>

          {/* Success Message */}
          {successMessage && (
            <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
              <p className="text-green-800 text-sm font-medium">{successMessage}</p>
            </div>
          )}

          {/* Error Message */}
          {errorMessage && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-800 text-sm font-medium">{errorMessage}</p>
            </div>
          )}

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Username Field */}
            <div>
              <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-2">
                Username
              </label>
              <input
                id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                placeholder="Enter your username"
              />
            </div>

            {/* Password Field */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                placeholder="Enter your password"
              />
            </div>

            {/* Login Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Logging in...' : 'Login'}
            </button>
          </form>

          {/* Additional Links */}
          <div className="mt-8 space-y-4 text-center">
            <p className="text-gray-600">
              Don't have an account yet?{' '}
              <a href="/signup" className="text-blue-600 hover:text-blue-700 font-medium">
                Sign Up
              </a>
            </p>

            <div className="pt-4 border-t border-gray-200">
              <p className="text-gray-600 mb-3">Need help logging in?</p>
              <div className="space-y-2">
                <a
                  href="/forgot-username"
                  className="block text-blue-600 hover:text-blue-700 font-medium text-sm"
                >
                  I'd like to get my username
                </a>
                <a
                  href="/reset-password"
                  className="block text-blue-600 hover:text-blue-700 font-medium text-sm"
                >
                  I'd like to reset my password
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

