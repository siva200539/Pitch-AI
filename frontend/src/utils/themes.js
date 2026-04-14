export const NICHE_THEMES = {
  Healthcare: {
    gradient: 'from-blue-900 via-blue-800 to-cyan-900',
    accent: '#00B4D8',
    accentLight: '#90E0EF',
    bg: '#0A2540',
    emoji: '🏥',
    label: 'Healthcare'
  },
  Finance: {
    gradient: 'from-slate-900 via-emerald-950 to-slate-900',
    accent: '#00C896',
    accentLight: '#6EE7B7',
    bg: '#0D1B2A',
    emoji: '💰',
    label: 'Finance'
  },
  Food: {
    gradient: 'from-red-950 via-orange-950 to-amber-950',
    accent: '#FF6B35',
    accentLight: '#FF9F1C',
    bg: '#1A0A00',
    emoji: '🍕',
    label: 'Food'
  },
  Education: {
    gradient: 'from-blue-950 via-indigo-950 to-blue-950',
    accent: '#FFD60A',
    accentLight: '#4361EE',
    bg: '#1A1A4E',
    emoji: '📚',
    label: 'Education'
  },
  Technology: {
    gradient: 'from-violet-950 via-purple-950 to-indigo-950',
    accent: '#9B5DE5',
    accentLight: '#00F5D4',
    bg: '#0D0221',
    emoji: '🚀',
    label: 'Technology'
  },
  Default: {
    gradient: 'from-slate-900 via-slate-800 to-slate-900',
    accent: '#6366F1',
    accentLight: '#818CF8',
    bg: '#0F172A',
    emoji: '💡',
    label: 'Business'
  }
};

export const getTheme = (niche) => NICHE_THEMES[niche] || NICHE_THEMES.Default;

export const getNicheBadgeClass = (niche) => {
  const map = {
    Healthcare: 'bg-blue-500/20 text-blue-300 border border-blue-500/30',
    Finance: 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30',
    Food: 'bg-orange-500/20 text-orange-300 border border-orange-500/30',
    Education: 'bg-yellow-500/20 text-yellow-300 border border-yellow-500/30',
    Technology: 'bg-purple-500/20 text-purple-300 border border-purple-500/30',
  };
  return map[niche] || 'bg-pitch-500/20 text-pitch-300 border border-pitch-500/30';
};

export const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric'
  });
};
