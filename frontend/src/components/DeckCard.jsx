import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { getNicheBadgeClass, formatDate } from '../utils/themes';

const DeckCard = ({ pitch, onDelete }) => {
  const badgeClass = getNicheBadgeClass(pitch.niche);

  const nicheEmojis = {
    Healthcare: '🏥', Finance: '💰', Food: '🍕',
    Education: '📚', Technology: '🚀', Default: '💡'
  };
  const emoji = nicheEmojis[pitch.niche] || '💼';

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="card group relative"
    >
      {/* Glow on hover */}
      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-pitch-600/5 pointer-events-none" />

      <div className="flex items-start justify-between gap-3 mb-4">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-pitch-600/20 flex items-center justify-center text-xl flex-shrink-0 border border-pitch-500/20">
            {emoji}
          </div>
          <div className="min-w-0">
            <h3 className="font-display font-bold text-white truncate">{pitch.startupName}</h3>
            <p className="text-xs text-white/40 mt-0.5">{formatDate(pitch.createdAt)}</p>
          </div>
        </div>

        <span className={`text-xs px-2.5 py-1 rounded-full font-medium flex-shrink-0 ${badgeClass}`}>
          {pitch.niche || 'General'}
        </span>
      </div>

      {pitch.colorPalette && (
        <p className="text-xs text-white/40 mb-4 truncate">🎨 {pitch.colorPalette}</p>
      )}

      <div className="flex items-center gap-2">
        <Link
          to={`/deck/${pitch._id}`}
          className="flex-1 text-center text-sm py-2 px-3 glass rounded-xl hover:bg-white/10 transition-all font-medium text-white/80 hover:text-white"
        >
          View Deck
        </Link>
        <a
          href={`${process.env.REACT_APP_API_URL || 'http://localhost:5000/api'}/pitch/${pitch._id}/export/ppt`}
          className="flex items-center gap-1 text-sm py-2 px-3 bg-pitch-600/20 text-pitch-300 border border-pitch-500/30 rounded-xl hover:bg-pitch-600/40 transition-all font-medium"
          download
        >
          <span>⬇</span> PPT
        </a>
        <button
          onClick={() => onDelete(pitch._id)}
          className="p-2 glass rounded-xl text-red-400/60 hover:text-red-400 hover:bg-red-500/10 transition-all"
          title="Delete"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </div>
    </motion.div>
  );
};

export default DeckCard;
