import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/dashboard';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await login(email, password);
      navigate(from, { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <div className="min-h-screen relative flex items-center justify-center px-4 overflow-hidden bg-[#f7f5ff]">

      {/* 🌌 BACKGROUND FLOATING ORBS */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-violet-500/30 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-20 right-10 w-72 h-72 bg-indigo-500/30 rounded-full blur-3xl animate-float" />

      {/* 🔄 ROTATING GLOW RING */}
      <div className="absolute w-[500px] h-[500px] bg-gradient-to-r from-violet-500 via-indigo-500 to-purple-500 opacity-20 blur-3xl animate-spin-slow rounded-full" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md relative z-10"
      >

        {/* HEADER */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-violet-800 mb-2 animate-glow">
            Welcome back
          </h1>

          <p className="text-violet-500">
            Sign in to your account to continue
          </p>
        </div>

        {/* 🔥 ANIMATED CARD */}
        <div className="relative p-[2px] rounded-2xl overflow-hidden">

          {/* MOVING BORDER GLOW */}
          <div className="absolute inset-0 bg-gradient-to-r from-red-500 via-pink-800 to-yellow-500 animate-spin blur-xl opacity-70" />

          {/* CARD */}
          <div className="relative bg-red-300 backdrop-blur-xl rounded-2xl p-8 border border-violet-100">

            {error && (
              <div className="mb-4 text-red-600 text-sm bg-red-100 p-3 rounded-xl">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-violet-200 focus:ring-2 focus:ring-violet-400 outline-none transition"
                placeholder="Email"
                required
              />

              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-violet-200 focus:ring-2 focus:ring-violet-400 outline-none transition"
                placeholder="Password"
                required
              />

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-xl text-white font-semibold bg-gradient-to-r from-violet-600 via-indigo-600 to-purple-600 hover:scale-105 transition"
              >
                {loading ? 'Signing in...' : 'Sign in →'}
              </button>

            </form>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default LoginPage; 