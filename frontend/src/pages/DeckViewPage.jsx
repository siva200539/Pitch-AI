import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import api from '../services/api';
import Navbar from '../components/Navbar';
import SlideCard from '../components/SlideCard';
import { SlideGraph } from '../components/SlideCard';
import { getTheme, getNicheBadgeClass, formatDate } from '../utils/themes';
import { exportToPDF } from '../utils/pdfExport';

const DeckViewPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [pitch, setPitch] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeSlide, setActiveSlide] = useState(0);
  const [view, setView] = useState('grid'); // 'grid' | 'preview'
  const [exporting, setExporting] = useState(false);
  const previewRef = useRef(null);

  useEffect(() => {
    api.get(`/api/pitch/${id}`)
      .then(res => setPitch(res.data.pitch))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  const handleExportPDF = async () => {
    setExporting(true);
    try {
      await exportToPDF('slides-export-container', `${pitch.startupName}_PitchDeck.pdf`);
    } catch (e) {
      alert('PDF export failed: ' + e.message);
    } finally {
      setExporting(false);
    }
  };

  const handleExportPPT = () => {
    const token = localStorage.getItem('token');
    const url = `${process.env.REACT_APP_API_URL || 'http://localhost:5000/api'}/pitch/${id}/export/ppt`;
    // Trigger download with auth
    fetch(url, { headers: { Authorization: `Bearer ${token}` } })
      .then(r => r.blob())
      .then(blob => {
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `${pitch.startupName}_PitchDeck.pptx`;
        a.click();
      })
      .catch(() => alert('PPT export failed.'));
  };

  if (loading) return (
    <div className="min-h-screen mesh-bg flex items-center justify-center">
      <div className="w-12 h-12 border-4 border-pitch-600/30 border-t-pitch-500 rounded-full animate-spin" />
    </div>
  );

  if (error) return (
    <div className="min-h-screen mesh-bg flex items-center justify-center">
      <div className="card text-center p-10">
        <p className="text-red-400 mb-4">{error}</p>
        <Link to="/dashboard" className="btn-secondary text-sm">← Back to Dashboard</Link>
      </div>
    </div>
  );

  const theme = getTheme(pitch?.niche);
  const currentSlide = pitch?.slides?.[activeSlide];

  return (
    <div className="min-h-screen mesh-bg">
      <Navbar />
      <div className="pt-20 pb-16 px-4 max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 mb-8 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
        >
          <div>
            <Link to="/dashboard" className="text-sm text-white/40 hover:text-white/70 transition-colors flex items-center gap-1 mb-3">
              ← Dashboard
            </Link>
            <div className="flex items-center gap-3 flex-wrap">
              <h1 className="font-display font-black text-3xl text-white">{pitch.startupName}</h1>
              <span className={`text-xs px-3 py-1 rounded-full font-medium border ${getNicheBadgeClass(pitch.niche)}`}>
                {theme.emoji} {pitch.niche || 'General'}
              </span>
            </div>
            <p className="text-white/40 text-sm mt-1">
              {pitch.slides?.length} slides • {pitch.colorPalette} • {formatDate(pitch.createdAt)}
            </p>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {/* View toggle */}
            <div className="glass rounded-xl p-1 flex gap-1">
              <button
                onClick={() => setView('grid')}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${view === 'grid' ? 'bg-pitch-600 text-white' : 'text-white/50 hover:text-white'}`}
              >
                ⊞ Grid
              </button>
              <button
                onClick={() => setView('preview')}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${view === 'preview' ? 'bg-pitch-600 text-white' : 'text-white/50 hover:text-white'}`}
              >
                ▶ Preview
              </button>
            </div>

            <button
              onClick={handleExportPDF}
              disabled={exporting}
              className="btn-secondary text-sm flex items-center gap-1"
            >
              {exporting ? '⏳' : '📄'} PDF
            </button>
            <button
              onClick={handleExportPPT}
              className="btn-primary text-sm flex items-center gap-1"
            >
              ⬇ PPT
            </button>
          </div>
        </motion.div>

        {/* Theme/Niche info bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="glass rounded-2xl p-4 mb-8 flex items-center gap-6 flex-wrap"
        >
          {[
            { label: 'Category', value: pitch.category },
            { label: 'Theme', value: pitch.theme },
            { label: 'Palette', value: pitch.colorPalette },
            { label: 'Style', value: pitch.iconStyle },
          ].map(item => item.value && (
            <div key={item.label}>
              <p className="text-xs text-white/30 mb-0.5">{item.label}</p>
              <p className="text-sm font-medium text-white">{item.value}</p>
            </div>
          ))}
        </motion.div>

        {/* Grid View */}
        {view === 'grid' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {pitch.slides.map((slide, i) => (
              <SlideCard
                key={i}
                slide={slide}
                index={i}
                niche={pitch.niche}
                isActive={activeSlide === i}
                onClick={() => { setActiveSlide(i); setView('preview'); }}
              />
            ))}
          </div>
        )}

        {/* Preview View */}
        {view === 'preview' && currentSlide && (
          <div className="flex gap-4">
            {/* Slide thumbnail list */}
            <div className="hidden lg:flex flex-col gap-2 w-36 flex-shrink-0 overflow-y-auto max-h-[600px] pr-2">
              {pitch.slides.map((slide, i) => (
                <button
                  key={i}
                  onClick={() => setActiveSlide(i)}
                  className={`relative rounded-xl overflow-hidden border-2 transition-all ${
                    activeSlide === i ? 'border-pitch-500 shadow-lg shadow-pitch-900/50' : 'border-white/10 hover:border-white/30'
                  }`}
                  style={{ background: theme.bg, aspectRatio: '16/9' }}
                >
                  <div className="p-2">
                    <span className="text-xs font-mono" style={{ color: theme.accent }}>{i + 1}</span>
                    <p className="text-white text-xs font-bold truncate mt-1 text-left">{slide.title}</p>
                  </div>
                </button>
              ))}
            </div>

            {/* Main slide preview */}
            <div className="flex-1">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSlide}
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.2 }}
                  className="rounded-2xl overflow-hidden border border-white/10 shadow-2xl"
                  style={{ background: theme.bg, aspectRatio: '16/9', position: 'relative' }}
                >
                  {/* Accent bar */}
                  <div className="absolute left-0 top-0 bottom-0 w-2 rounded-l-2xl" style={{ background: theme.accent }} />

                  <div className="p-8 pl-10 h-full flex flex-col">
                    {/* Top row */}
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xs font-mono px-2 py-1 rounded-full border" style={{ color: theme.accent, borderColor: theme.accent + '40', background: theme.accent + '15' }}>
                        {String(activeSlide + 1).padStart(2, '0')} / {pitch.slides.length}
                      </span>
                      <span className="text-2xl">{currentSlide.emoji}</span>
                    </div>

                    {/* Title */}
                    <h2 className="font-display font-bold text-2xl sm:text-3xl mb-4" style={{ color: activeSlide === 0 ? theme.accent : '#ffffff' }}>
                      {activeSlide === 0 ? pitch.startupName : currentSlide.title}
                    </h2>

                    <div className={`flex gap-6 flex-1 ${currentSlide.graph?.type && currentSlide.graph.type !== 'null' ? 'flex-row' : 'flex-col'}`}>
                      {/* Bullets */}
                      <ul className="space-y-2 flex-1">
                        {currentSlide.bullets?.map((b, i) => (
                          <motion.li
                            key={i}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.08 }}
                            className="flex items-start gap-2 text-white/80 text-sm sm:text-base"
                          >
                            <span style={{ color: theme.accent }} className="flex-shrink-0 mt-1">▸</span>
                            {b}
                          </motion.li>
                        ))}
                      </ul>

                      {/* Graph */}
                      {currentSlide.graph?.type && currentSlide.graph.type !== 'null' && currentSlide.graph.data?.length > 0 && (
                        <div className="w-64 flex-shrink-0 bg-white/5 rounded-xl p-3">
                          <SlideGraph graph={currentSlide.graph} accent={theme.accent} />
                        </div>
                      )}
                    </div>

                    {/* Footer */}
                    <div className="flex items-center justify-between mt-4 pt-3 border-t border-white/10">
                      <span className="text-xs text-white/30">{pitch.startupName}</span>
                      <span className="text-xs text-white/20 italic truncate max-w-48">{currentSlide.imagePrompt}</span>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Navigation arrows */}
              <div className="flex items-center justify-between mt-4">
                <button
                  onClick={() => setActiveSlide(s => Math.max(s - 1, 0))}
                  disabled={activeSlide === 0}
                  className="btn-secondary text-sm disabled:opacity-30 flex items-center gap-1"
                >
                  ← Prev
                </button>
                <span className="text-white/40 text-sm">{activeSlide + 1} of {pitch.slides.length}</span>
                <button
                  onClick={() => setActiveSlide(s => Math.min(s + 1, pitch.slides.length - 1))}
                  disabled={activeSlide === pitch.slides.length - 1}
                  className="btn-secondary text-sm disabled:opacity-30 flex items-center gap-1"
                >
                  Next →
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Hidden PDF export container */}
        <div
          id="slides-export-container"
          style={{
            position: 'absolute',
            left: '-9999px',
            top: '-9999px',
            width: '1280px',
            pointerEvents: 'none',
            opacity: 0,
          }}
        >
          {pitch.slides.map((slide, i) => (
            <div
              key={i}
              className="slide-export"
              style={{
                width: 1280, height: 720, background: theme.bg,
                position: 'relative', overflow: 'hidden',
                display: 'flex', flexDirection: 'column', padding: '48px 48px 32px 56px'
              }}
            >
              <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 8, background: theme.accent }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
                <span style={{ color: theme.accent, fontSize: 14, fontFamily: 'monospace' }}>{String(i + 1).padStart(2, '0')}</span>
                <span style={{ fontSize: 28 }}>{slide.emoji}</span>
              </div>
              <h2 style={{ color: i === 0 ? theme.accent : '#fff', fontSize: 36, fontWeight: 800, marginBottom: 24 }}>
                {i === 0 ? pitch.startupName : slide.title}
              </h2>
              <ul style={{ listStyle: 'none', padding: 0, flex: 1 }}>
                {slide.bullets?.map((b, bi) => (
                  <li key={bi} style={{ display: 'flex', gap: 12, alignItems: 'flex-start', marginBottom: 14 }}>
                    <span style={{ color: theme.accent, fontSize: 16, marginTop: 2 }}>▸</span>
                    <span style={{ color: 'rgba(255,255,255,0.85)', fontSize: 18 }}>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DeckViewPage;
