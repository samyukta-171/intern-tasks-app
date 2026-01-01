import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    if (!form.email.trim() || !form.password.trim()) {
      setError('Email and password are required.');
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError('Enter a valid email.');
      return false;
    }
    setError('');
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    setError('');
    try {
      const res = await api.post('/api/auth/login', form);
      const { token, user } = res.data;
      login(token, user);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-gradient-to-b from-gray-900 to-gray-800">
      {/* Left Section - Project Info with Animated Background */}
      <div className="w-full lg:w-1/2 relative overflow-hidden flex flex-col items-center justify-center px-6 py-12 lg:py-0">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-72 h-72 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
          <div className="absolute -bottom-8 right-20 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '2s' }}></div>
          <div className="absolute top-1/2 left-1/3 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse" style={{ animationDelay: '4s' }}></div>
        </div>

        <div className="relative z-10 max-w-md text-center">
          <div className="h-20 w-20 rounded-full bg-gradient-to-br from-indigo-400 to-purple-600 text-white flex items-center justify-center font-bold text-4xl mx-auto mb-8 shadow-2xl transform hover:scale-110 transition-transform">
            ✓
          </div>
          <h1 className="text-5xl font-black mb-4 bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            TaskTracker
          </h1>
          <p className="text-lg text-gray-300 mb-4 leading-relaxed font-medium">
            Organize your work, boost your productivity, and stay on top of your goals.
          </p>
          <p className="text-gray-400 text-base leading-relaxed">
            A modern task management platform designed for seamless workflow and maximum efficiency.
          </p>
          <div className="mt-8 flex justify-center gap-3">
            <div className="h-2 w-2 rounded-full bg-indigo-400"></div>
            <div className="h-2 w-2 rounded-full bg-purple-400"></div>
            <div className="h-2 w-2 rounded-full bg-pink-400"></div>
          </div>
        </div>
      </div>

      {/* Right Section - Login Form with Glassmorphism */}
      <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-12 lg:py-0 bg-gradient-to-b from-gray-800 to-gray-900 lg:bg-gradient-to-l">
        <div className="w-full max-w-sm">
          <div className="mb-8">
            <h2 className="text-4xl font-black text-white mb-3">Welcome back</h2>
            <p className="text-gray-400 text-base">Access your tasks and boost productivity</p>
          </div>

          <form className="space-y-5" onSubmit={handleSubmit}>
            <div className="group">
              <label className="block text-sm font-semibold text-gray-300 mb-2">Email Address</label>
              <div className="relative">
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  className="w-full rounded-xl border-2 border-gray-700 bg-gray-800 px-4 py-3 text-gray-100 placeholder-gray-500 focus:border-indigo-500 focus:outline-none focus:ring-0 transition-all duration-300 hover:border-gray-600"
                  placeholder="you@example.com"
                />
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-600 group-focus-within:text-indigo-400 transition-colors">
                  ✉
                </div>
              </div>
            </div>

            <div className="group">
              <label className="block text-sm font-semibold text-gray-300 mb-2">Password</label>
              <div className="relative">
                <input
                  type="password"
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  className="w-full rounded-xl border-2 border-gray-700 bg-gray-800 px-4 py-3 text-gray-100 placeholder-gray-500 focus:border-indigo-500 focus:outline-none focus:ring-0 transition-all duration-300 hover:border-gray-600"
                  placeholder="••••••••"
                />
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-600 group-focus-within:text-indigo-400 transition-colors">
                  🔒
                </div>
              </div>
            </div>

            {error && (
              <div className="rounded-xl bg-red-500 bg-opacity-20 border border-red-500 border-opacity-50 p-4 text-sm text-red-200 backdrop-blur-sm animate-pulse">
                ⚠ {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 px-4 py-3 font-bold text-white hover:from-indigo-700 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-gray-900 disabled:opacity-60 transition-all duration-300 shadow-lg hover:shadow-indigo-500/50 transform hover:scale-105 active:scale-95"
            >
              {loading ? '🔄 Signing in...' : '✨ Sign in'}
            </button>
          </form>

          <div className="mt-6 relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-700"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-gray-900 text-gray-400">or</span>
            </div>
          </div>

          <div className="mt-6 text-center">
            <p className="text-gray-400">Don't have an account?{' '}
              <Link to="/register" className="font-bold text-indigo-400 hover:text-indigo-300 transition-colors underline decoration-2 decoration-indigo-400">
                Create one now
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
