import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import Navbar from '../components/Navbar';
import DeckCard from '../components/DeckCard';

const StatCard = ({ icon, label, value, sub, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay }}
    className="card"
  >
    <div className="flex items-start justify-between">
      <div>
        <p className="text-purple-700 text-sm font-medium mb-1">{label}</p>
        <p className="font-display font-bold text-3xl text-purple-700">{value}</p>
        {sub && <p className="text-xs text-white/40 mt-1">{sub}</p>}
      </div>
      <div className="text-3xl">{icon}</div>
    </div>
  </motion.div>
);

const DashboardPage = () => {
  const { user } = useAuth();
  const [pitches, setPitches] = useState([]);
  const [stats, setStats] = useState({ total: 0, recent: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchData = async () => {
    try {
      const [histRes, statsRes] = await Promise.all([
        api.get('/api/pitch/history'),
        api.get('/api/pitch/stats')
      ]);
      setPitches(histRes.data.pitches);
      setStats(statsRes.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this pitch deck?')) return;
    try {
      await api.delete(`/api/pitch/${id}`);
      setPitches(prev => prev.filter(p => p._id !== id));
      setStats(prev => ({ ...prev, total: prev.total - 1 }));
    } catch (err) {
      alert(err.message);
    }
  };

  const greeting = () => {
    const h = new Date().getHours();
    if (h < 12) return 'Good morning';
    if (h < 18) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div className="min-h-screen mesh-bg">
      <Navbar />
      <div className="pt-20 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10 mt-6"
        >
          <div>
            <p className="text-purple-700 text-sm mb-1">{greeting()},</p>
            <h1 className="font-display font-black text-3xl sm:text-4xl text-purple-700">
              {user?.name?.split(' ')[0]} <span className="gradient-text">👋</span>
            </h1>
            <p className="text-purple-700 mt-1">Manage and create your AI pitch decks</p>
          </div>
          <Link to="/generate" className="btn-primary flex items-center gap-2 w-fit">
            <span className="text-lg">✨</span>
            New Pitch Deck
          </Link>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
          <StatCard icon="📊" label="Total Decks" value={stats.total} sub="pitch decks generated" delay={0.1} />
          <StatCard icon="🚀" label="Latest Industry" value={stats.recent[0]?.niche || '—'} sub={stats.recent[0]?.startupName} delay={0.15} />
          <StatCard icon="📅" label="Member Since" value={new Date(user?.createdAt).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })} sub="keep pitching!" delay={0.2} />
        </div>

        {/* Decks Grid */}
        <div className="mb-6 flex items-center justify-between">
          <h2 className="font-display font-bold text-xl text-purple-800">Your Pitch Decks</h2>
          {pitches.length > 0 && (
            <span className="text-sm text-purple-700">{pitches.length} deck{pitches.length !== 1 ? 's' : ''}</span>
          )}
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="card animate-pulse">
                <div className="flex gap-3 mb-4">
                  <div className="w-11 h-11 rounded-xl bg-white/5" />
                  <div className="flex-1">
                    <div className="h-4 bg-white/5 rounded mb-2 w-3/4" />
                    <div className="h-3 bg-white/5 rounded w-1/2" />
                  </div>
                </div>
                <div className="h-8 bg-purple-500/5 rounded-xl" />
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="card text-center py-12">
            <p className="text-red-400 mb-4">{error}</p>
            <button onClick={fetchData} className="btn-secondary text-sm">Try again</button>
          </div>
        ) : pitches.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="card text-center py-20"
          >
            <div className="text-6xl mb-4 animate-float">🚀</div>
            <h3 className="font-display font-bold text-xl text-purple-700 mb-2">No pitch decks yet</h3>
            <p className="text-purple-700/50 mb-8 max-w-sm mx-auto">
              Create your first AI-powered pitch deck in minutes. Just fill in your startup details and let AI do the rest.
            </p>
            <Link to="/generate" className="btn-primary">
              ✨ Generate My First Deck
            </Link>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {pitches.map(pitch => (
              <DeckCard key={pitch._id} pitch={pitch} onDelete={handleDelete} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default DashboardPage;
