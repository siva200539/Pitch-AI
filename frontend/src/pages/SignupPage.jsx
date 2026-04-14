import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';

const SignupPage = () => {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (form.password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setError('');
    setLoading(true);

    try {
      await signup(form.name, form.email, form.password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center px-4 overflow-hidden bg-[#f7f5ff]">

      {/* BACKGROUND GLOWS */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-violet-400/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 right-10 w-72 h-72 bg-indigo-400/20 rounded-full blur-3xl animate-pulse" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md z-10"
      >

        {/* HEADER */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-6">
            <div className="w-10 h-10 rounded-xl bg-violet-600 flex items-center justify-center shadow-lg">
              <span className="text-white font-bold">P</span>
            </div>

            <span className="text-2xl font-bold text-violet-700">
              Pitch<span className="text-indigo-600">AI</span>
            </span>
          </Link>

          <h1 className="text-3xl font-bold text-violet-800 mb-2">
            Start for free
          </h1>

          <p className="text-violet-500">
            Create your account and generate stunning pitch decks
          </p>
        </div>

        {/* FORM CARD */}
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="relative rounded-2xl p-8 bg-white/80 backdrop-blur-xl border border-violet-100 overflow-hidden"
        >

          {/* animated glow layer */}
          <div className="absolute inset-0 bg-gradient-to-r from-purple-700 via-pink-600 to-yellow-700 opacity-20 animate-pulse" />

          {error && (
            <div className="bg-red-100 border border-yellow-700 text-red-600 text-sm rounded-xl p-3 mb-6 relative z-10">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5 relative z-10">

            <div>
              <label className="text-sm font-medium text-violet-700">
                Full name
              </label>
              <input
                name="name"
                type="text"
                value={form.name}
                onChange={handleChange}
                className="w-full mt-2 px-4 py-3 rounded-xl border border-violet-200 focus:border-violet-500 focus:ring-2 focus:ring-violet-300 outline-none"
                placeholder="Jane Doe"
                required
              />
            </div>

            <div>
              <label className="text-sm font-medium text-violet-700">
                Email address
              </label>
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                className="w-full mt-2 px-4 py-3 rounded-xl border border-violet-200 focus:border-violet-500 focus:ring-2 focus:ring-violet-300 outline-none"
                placeholder="jane@startup.com"
                required
              />
            </div>

            <div>
              <label className="text-sm font-medium text-violet-700">
                Password
              </label>
              <input
                name="password"
                type="password"
                value={form.password}
                onChange={handleChange}
                className="w-full mt-2 px-4 py-3 rounded-xl border border-violet-200 focus:border-violet-500 focus:ring-2 focus:ring-violet-300 outline-none"
                placeholder="Min. 6 characters"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl text-white font-semibold bg-gradient-to-r from-violet-600 via-indigo-600 to-purple-600 hover:scale-[1.02] transition"
            >
              {loading ? 'Creating account...' : 'Create account →'}
            </button>
          </form>
        </motion.div>

        <p className="text-center text-violet-500 text-sm mt-6">
          Already have an account?{' '}
          <Link to="/login" className="text-violet-700 font-medium">
            Sign in →
          </Link>
        </p>

      </motion.div>
    </div>
  );
};

export default SignupPage;