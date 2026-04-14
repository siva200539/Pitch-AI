import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const features = [
  { icon: '🧠', title: 'AI-Powered Content', desc: 'Claude AI analyzes your startup and generates professional, investor-ready slide content tailored to your niche.' },
  { icon: '🎨', title: 'Smart Design Themes', desc: 'Automatic niche detection selects the perfect color palette and design language for your industry.' },
  { icon: '📊', title: 'Dynamic Charts', desc: 'Real chart data for market size, traction, and financial projections generated from your inputs.' },
  { icon: '⬇', title: 'PPT & PDF Export', desc: 'Download your polished deck as a PowerPoint file or PDF with one click.' },
  { icon: '📱', title: 'Live Preview', desc: 'Review all 12 slides interactively before exporting. Present right from the browser.' },
  { icon: '🔐', title: 'Secure & Private', desc: 'Your data is encrypted and only you can access your pitch decks. Full authentication.' }
];

const niches = [
  { name: 'Healthcare', emoji: '🏥', color: 'from-blue-600 to-cyan-600' },
  { name: 'Finance', emoji: '💰', color: 'from-emerald-600 to-teal-600' },
  { name: 'Technology', emoji: '🚀', color: 'from-purple-600 to-indigo-600' },
  { name: 'Education', emoji: '📚', color: 'from-yellow-600 to-amber-600' },
  { name: 'Food', emoji: '🍕', color: 'from-orange-600 to-red-600' },
  { name: 'Any Industry', emoji: '✨', color: 'from-pitch-600 to-purple-600' }
];

const LandingPage = () => {
  return (
    <div className="min-h-screen mesh-bg overflow-x-hidden">
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass-dark border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-pitch-600 flex items-center justify-center">
              <span className="text-sm font-display font-black">P</span>
            </div>
            <span className="font-display font-bold text-lg">Pitch<span className="text-pitch-400">AI</span></span>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/login" className="text-sm text-white/60 hover:text-white transition-colors">Sign in</Link>
            <Link to="/signup" className="btn-primary text-sm py-2">Get Started Free</Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <div className="pt-32 pb-20 px-4 text-center max-w-5xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          

          <h1 className="font-display font-black text-5xl sm:text-7xl leading-tight text-purple-900 mb-6">
            AI Pitch Decks<br />
            <span className="gradient-text glow-text">That Raise Funding</span>
          </h1>

          <p className="text-purple-900 text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            Enter your startup details. AI analyzes your niche, selects the perfect design, and generates a professional 12-slide investor pitch deck in minutes.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/signup" className="btn-primary text-lg px-8 py-4 flex items-center gap-2">
              <span>✨</span> Generate Your Deck Free
            </Link>
            <Link to="/login" className="btn-secondary text-lg px-8 py-4">
              Sign in →
            </Link>
          </div>
        </motion.div>

        {/* Hero visual */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="mt-20 relative"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-dark-900 z-10 pointer-events-none" style={{ top: '60%' }} />
          <div className="glass rounded-2xl overflow-hidden border border-white/10 shadow-2xl shadow-pitch-900/30 max-w-3xl mx-auto">
            <div className="bg-dark-700 px-4 py-3 flex items-center gap-2 border-b border-white/5">
              <div className="w-3 h-3 rounded-full bg-red-500/50" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
              <div className="w-3 h-3 rounded-full bg-green-500/50" />
              <span className="ml-3 text-xs text-white/30 font-mono">PitchAI Dashboard</span>
            </div>
            <div className="grid grid-cols-3 gap-3 p-5" style={{ background: '#0d0d1a' }}>
              {[
                { title: 'Problem Statement', emoji: '💡', color: '#6366f1' },
                { title: 'Market Opportunity', emoji: '📈', color: '#9b5de5' },
                { title: 'Business Model', emoji: '💼', color: '#00f5d4' },
              ].map((s, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.6 + i * 0.15 }}
                  className="rounded-xl p-4 border border-white/10 text-left"
                  style={{ background: '#121220', borderLeft: `3px solid ${s.color}` }}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-mono" style={{ color: s.color }}>0{i+1}</span>
                    <span>{s.emoji}</span>
                  </div>
                  <p className="text-sm font-bold text-white mb-2">{s.title}</p>
                  <div className="space-y-1">
                    {[...Array(3)].map((_, j) => (
                      <div key={j} className="h-1.5 rounded-full bg-white/10" style={{ width: `${70 - j * 15}%` }} />
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Niches */}
     <div className="py-16 px-4 max-w-5xl mx-auto">
  <motion.h2
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6 }}
    className="font-display font-bold text-3xl text-center text-purple-900 mb-3"
  >
    Tailored for Every Industry
  </motion.h2>

  <motion.p
    initial={{ opacity: 0, y: 10 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.1, duration: 0.6 }}
    className="text-purple-900 text-center mb-10"
  >
    AI auto-detects your niche and applies the perfect design theme
  </motion.p>

  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
    {niches.map((n, i) => (
      <motion.div
        key={n.name}
        initial={{ opacity: 0, y: 30, scale: 0.9 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        whileHover={{
          scale: 1.08,
          y: -6,
          boxShadow: "0px 10px 30px rgba(124, 58, 237, 0.25)"
        }}
        transition={{
          duration: 0.5,
          delay: i * 0.08,
          type: "spring",
          stiffness: 120
        }}
        className="card text-center cursor-pointer relative overflow-hidden"
      >
        {/* glow background effect */}
        <div className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-300 bg-purple-100/30 blur-2xl" />

        {/* icon */}
        <motion.div
          animate={{
            y: [0, -4, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className={`w-14 h-14 mx-auto mb-3 rounded-2xl bg-gradient-to-br ${n.color} flex items-center justify-center text-2xl shadow-lg`}
        >
          {n.emoji}
        </motion.div>

        <p className="font-display font-bold text-purple-900 relative z-10">
          {n.name}
        </p>
      </motion.div>
    ))}
  </div>
</div>

      {/* Features */}
      <div className="py-16 px-4 max-w-5xl mx-auto">
        <h2 className="font-display font-bold text-3xl text-center text-purple-800 mb-3">Everything You Need</h2>
        <p className="text-purple-700 text-center mb-10">A complete AI pitch deck platform</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="card"
            >
              <div className="text-3xl mb-3">{f.icon}</div>
              <h3 className="font-display font-bold text-purple-800 mb-2">{f.title}</h3>
              <p className="text-purple-700 text-sm leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="py-20 px-4 text-center">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="glass rounded-3xl max-w-2xl mx-auto p-12 border border-pitch-500/20 shadow-2xl shadow-pitch-900/20"
        >
          <div className="text-5xl mb-4 animate-float">🚀</div>
          <h2 className="font-display font-black text-4xl text-purple-800 mb-4">
            Ready to Pitch?
          </h2>
          <p className="text-purple-600 mb-8 text-lg">
            Join founders using PitchAI to create professional decks that get investors excited.
          </p>
          <Link to="/signup" className="btn-primary text-lg px-10 py-4 inline-flex items-center gap-2">
            <span>✨</span> Get Started Free
          </Link>
        </motion.div>
      </div>

      {/* Footer */}
      <footer className="border-t border-white/5 py-8 px-4 text-center">
        <p className="text-white/30 text-sm">
          © 2024 PitchAI · All rights reserved
        </p>
      </footer>
    </div>
  );
};

export default LandingPage;
