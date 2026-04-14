import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const initials = user?.name?.split(' ').map(n => n[0]).join('').toUpperCase().slice(0,2) || 'U';

  const handleLogout = () => { logout(); navigate('/login'); };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-dark border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/dashboard" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-pitch-600 flex items-center justify-center shadow-lg shadow-pitch-900/50">
              <span className="text-sm font-display font-black">P</span>
            </div>
            <span className="font-display font-bold text-lg tracking-tight">
              Pitch<span className="text-pitch-400">AI</span>
            </span>
          </Link>
          <div className="flex items-center gap-3">
            <Link to="/generate" className="hidden sm:flex btn-primary text-sm py-2">+ New Deck</Link>
            <div className="relative">
              <button onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center gap-2 glass rounded-xl px-3 py-2 hover:bg-white/10 transition-all">
                <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-pitch-500 to-purple-600 flex items-center justify-center text-xs font-bold">
                  {initials}
                </div>
                <span className="hidden sm:block text-sm font-medium text-purple-700 max-w-24 truncate">{user?.name}</span>
                <svg className={`w-4 h-4 text-purple-600/40 transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <AnimatePresence>
                {dropdownOpen && (
                  <motion.div initial={{ opacity:0, y:-8, scale:0.95 }} animate={{ opacity:1, y:0, scale:1 }} exit={{ opacity:0, y:-8, scale:0.95 }} transition={{ duration:0.15 }}
                    className="absolute right-0 top-full mt-2 w-52 glass rounded-2xl overflow-hidden shadow-2xl border border-purple-950/10">
                    <div className="p-3 border-b border-orange-700">
                      <p className="text-sm font-semibold text-purple-600 truncate">{user?.name}</p>
                      <p className="text-xs text-purple-600 truncate">{user?.email}</p>
                    </div>
                    <div className="p-2">
                      <Link to="/dashboard" onClick={() => setDropdownOpen(false)} className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-purple-700 hover:text-pink-700 hover:bg-white/10 transition-all">
                        <span>📊</span> Dashboard
                      </Link>
                      <Link to="/generate" onClick={() => setDropdownOpen(false)} className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-purple-600 hover:text-pink-900 hover:bg-white/10 transition-all">
                        <span>✨</span> New Pitch Deck
                      </Link>
                      <button onClick={handleLogout} className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-purple-950 hover:text-red-300 hover:bg-red-500/10 transition-all mt-1">
                        <span>🚪</span> Sign Out
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
