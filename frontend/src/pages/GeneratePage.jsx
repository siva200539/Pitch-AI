import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import api from '../services/api';
import Navbar from '../components/Navbar';
import LoadingOverlay from '../components/LoadingOverlay';
import { exportToPDF } from '../utils/pdfExport';

const STEPS = [
  { id: 'basics', label: 'Basics', icon: '🏢' },
  { id: 'problem', label: 'Problem & Solution', icon: '💡' },
  { id: 'market', label: 'Market', icon: '📈' },
  { id: 'business', label: 'Business', icon: '💼' },
  { id: 'team', label: 'Team & Funding', icon: '👥' }
];

/* ---------------- FLOATING INPUT ---------------- */
const Field = ({ label, name, value, onChange, textarea, required }) => {
  const [focus, setFocus] = useState(false);
  const hasValue = value && value.length > 0;

  return (
    <div className="relative w-full">
      {textarea ? (
        <textarea
          name={name}
          value={value}
          onChange={onChange}
          rows={3}
          placeholder=" "
          onFocus={() => setFocus(true)}
          onBlur={() => setFocus(false)}
          className="w-full bg-white/40 backdrop-blur-xl border border-white/30
          rounded-2xl px-4 pt-6 pb-3 text-violet-900
          focus:outline-none focus:ring-2 focus:ring-violet-500"
        />
      ) : (
        <input
          name={name}
          value={value}
          onChange={onChange}
          placeholder=" "
          onFocus={() => setFocus(true)}
          onBlur={() => setFocus(false)}
          className="w-full bg-white/40 backdrop-blur-xl border border-white/30
          rounded-2xl px-4 pt-6 pb-3 text-violet-900
          focus:outline-none focus:ring-2 focus:ring-violet-500"
        />
      )}

      <label
        className={`absolute left-4 transition-all duration-300 pointer-events-none
        ${focus || hasValue
          ? 'top-2 text-xs text-violet-600'
          : 'top-4 text-sm text-violet-400'
        }`}
      >
        {label} {required && <span>*</span>}
      </label>
    </div>
  );
};

/* ---------------- BACKGROUND ---------------- */
const BackgroundFX = ({ mouse }) => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-[#70a4c7]">

      {/* SLIDE LIGHTING (CENTER STAGE) */}
      <motion.div
        animate={{
          x: mouse.x * 30,
          y: mouse.y * 20,
        }}
        transition={{ type: "spring", stiffness: 60 }}
        className="absolute w-[700px] h-[700px] bg-purple-700 blur-3xl rounded-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
      />

      {/* LEFT SLIDE PANEL LIGHT */}
      <motion.div
        animate={{
          x: mouse.x * 15,
        }}
        className="absolute w-[500px] h-full bg-gradient-to-r from-violet-100/40 to-transparent left-0"
      />

      {/* RIGHT SLIDE PANEL LIGHT */}
      <motion.div
        animate={{
          x: mouse.x * -15,
        }}
        className="absolute w-[500px] h-full bg-gradient-to-l from-purple-100/40 to-transparent right-0"
      />

      {/* PRESENTATION GRID (LIKE PPT CANVAS) */}
      <motion.div
        animate={{
          backgroundPosition: ["0px 0px", "40px 40px"],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute inset-0 opacity-[0.08]
        bg-[linear-gradient(to_right,#FFDE21_1px,transparent_1px),linear-gradient(to_bottom,#8b5cf6_1px,transparent_1px)]
        [background-size:40px_40px]"
      />

      {/* SLIDE CAMERA PAN FEEL */}
      <motion.div
        animate={{
          x: mouse.x * 10,
          y: mouse.y * 10,
        }}
        transition={{ type: "spring", stiffness: 40 }}
        className="absolute inset-0 bg-gradient-to-b from-transparent via-yellow-600/30 to-transparent"
      />

      {/* SOFT HIGHLIGHT SPOT (LIKE PROJECTOR LIGHT) */}
      <motion.div
        animate={{
          scale: 1 + mouse.y * 0.03,
        }}
        className="absolute top-1/2 left-1/2 w-[600px] h-[300px]
        bg-purple-300/50 blur-3xl rounded-full -translate-x-1/2 -translate-y-1/2"
      />

    </div>
  );
};
const GeneratePage = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [generating, setGenerating] = useState(false);
  const [genStep, setGenStep] = useState(0);
  const [error, setError] = useState('');
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  const [form, setForm] = useState({
    startupName: '', tagline: '', industry: '',
    problem: '', targetUsers: '', solution: '', differentiation: '',
    features: '', market: '', marketSize: '',
    businessModel: '', pricing: '', traction: '', competitors: '', advantages: '',
    team: '', funding: '', useOfFunds: '', vision: ''
  });

  const handleChange = e =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleMouseMove = (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 2;
    const y = (e.clientY / window.innerHeight - 0.5) * 2;
    setMouse({ x, y });
  };

  const next = () => setStep(s => Math.min(s + 1, STEPS.length - 1));
  const prev = () => setStep(s => Math.max(s - 1, 0));

  // Generate PDF from pitch data
  const generatePitchPDF = async (pitchData) => {
    // Create temporary container
    const container = document.createElement('div');
    container.id = 'temp-pitch-export';
    container.style.position = 'absolute';
    container.style.left = '-9999px';
    container.style.top = '-9999px';
    container.style.width = '1200px';
    container.style.backgroundColor = '#0d0d1a';
    container.style.padding = '40px';
    container.style.fontFamily = 'system-ui, -apple-system, sans-serif';
    document.body.appendChild(container);

    // Create slides HTML
    const slidesHTML = pitchData.slides.map((slide, index) => `
      <div class="slide-export" style="
        width: 100%;
        height: 675px;
        background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
        border-radius: 16px;
        padding: 60px;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        text-align: center;
        color: white;
        position: relative;
        overflow: hidden;
      ">
        <div style="
          position: absolute;
          top: 40px;
          left: 40px;
          font-size: 24px;
          opacity: 0.7;
        ">${slide.emoji}</div>

        <h1 style="
          font-size: 48px;
          font-weight: 800;
          margin-bottom: 40px;
          background: linear-gradient(45deg, #ff6b6b, #4ecdc4, #45b7d1, #96ceb4);
          background-size: 400% 400%;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: gradient 3s ease infinite;
        ">${slide.title}</h1>

        <div style="flex: 1; display: flex; align-items: center;">
          <ul style="
            list-style: none;
            padding: 0;
            margin: 0;
            font-size: 24px;
            line-height: 1.6;
          ">
            ${slide.bullets.map(bullet => `
              <li style="
                margin-bottom: 20px;
                display: flex;
                align-items: flex-start;
                gap: 16px;
              ">
                <span style="
                  color: #4ecdc4;
                  font-size: 28px;
                  margin-top: -4px;
                ">•</span>
                <span>${bullet}</span>
              </li>
            `).join('')}
          </ul>
        </div>

        <div style="
          position: absolute;
          bottom: 40px;
          right: 40px;
          font-size: 18px;
          opacity: 0.6;
        ">${index + 1}/${pitchData.slides.length}</div>
      </div>
    `).join('');

    // Add title slide
    const titleSlide = `
      <div class="slide-export" style="
        width: 100%;
        height: 675px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        border-radius: 16px;
        padding: 60px;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        text-align: center;
        color: white;
        position: relative;
        overflow: hidden;
      ">
        <h1 style="
          font-size: 72px;
          font-weight: 900;
          margin-bottom: 20px;
          text-shadow: 0 4px 20px rgba(0,0,0,0.3);
        ">${pitchData.startupName || 'Your Startup'}</h1>

        <p style="
          font-size: 32px;
          opacity: 0.9;
          margin-bottom: 40px;
        ">${pitchData.tagline || 'Innovative Solutions for Tomorrow'}</p>

        <div style="
          position: absolute;
          bottom: 40px;
          left: 40px;
          font-size: 18px;
          opacity: 0.7;
        ">Generated by PitchAI</div>

        <div style="
          position: absolute;
          bottom: 40px;
          right: 40px;
          font-size: 18px;
          opacity: 0.7;
        ">1/${pitchData.slides.length + 1}</div>
      </div>
    `;

    container.innerHTML = titleSlide + slidesHTML;

    // Add CSS animation
    const style = document.createElement('style');
    style.textContent = `
      @keyframes gradient {
        0% { background-position: 0% 50%; }
        50% { background-position: 100% 50%; }
        100% { background-position: 0% 50%; }
      }
    `;
    container.appendChild(style);

    try {
      // Generate PDF
      await exportToPDF('temp-pitch-export', `${pitchData.startupName || 'PitchDeck'}_Generated.pdf`);
    } finally {
      // Clean up
      document.body.removeChild(container);
    }
  };

 const handleSubmit = async () => {
  if (!form.startupName.trim()) {
    setError('Startup name is required');
    return;
  }

  setGenerating(true);

  const timer = setInterval(() => {
    setGenStep(s => (s >= 5 ? (clearInterval(timer), 5) : s + 1));
  }, 2000);

  try {
    const payload = {
      ...form,
      idea: `
Startup: ${form.startupName}
Industry: ${form.industry}
Problem: ${form.problem}
Solution: ${form.solution}
Target Users: ${form.targetUsers}
Features: ${form.features}
      `
    };

    // 🔥 DEBUG HERE
    console.log("🔥 GENERATE CLICKED");
    console.log("📦 Payload:", payload);

    const res = await api.post('/api/pitch/generate', payload);

    clearInterval(timer);

    // Generate PDF from the response
    console.log("📄 Generating PDF...");
    await generatePitchPDF(res.data.pitch);

    // Navigate to deck view
    navigate(`/deck/${res.data.pitch._id}`);
  } catch (err) {
    clearInterval(timer);
    setGenerating(false);
    setGenStep(0);
    setError(err.message || 'Generation failed');
  }
};

  const renderStep = () => {
    switch (step) {
      case 0:
        return (
          <div className="space-y-5">
            <Field label="Startup Name" name="startupName" value={form.startupName} onChange={handleChange} required />
            <Field label="Tagline" name="tagline" value={form.tagline} onChange={handleChange} />
            <Field label="Industry" name="industry" value={form.industry} onChange={handleChange} required />
          </div>
        );

      case 1:
        return (
          <div className="space-y-5">
            <Field label="Problem" name="problem" value={form.problem} onChange={handleChange} textarea required />
            <Field label="Solution" name="solution" value={form.solution} onChange={handleChange} textarea required />
            <Field label="Features" name="features" value={form.features} onChange={handleChange} textarea />
          </div>
        );

      case 2:
        return (
          <div className="space-y-5">
            <Field label="Market" name="market" value={form.market} onChange={handleChange} />
            <Field label="Market Size" name="marketSize" value={form.marketSize} onChange={handleChange} />
            <Field label="Competitors" name="competitors" value={form.competitors} onChange={handleChange} />
          </div>
        );

      case 3:
        return (
          <div className="space-y-5">
            <Field label="Business Model" name="businessModel" value={form.businessModel} onChange={handleChange} />
            <Field label="Pricing" name="pricing" value={form.pricing} onChange={handleChange} />
            <Field label="Vision" name="vision" value={form.vision} onChange={handleChange} textarea />
          </div>
        );

      case 4:
        return (
          <div className="space-y-5">
            <Field label="Team" name="team" value={form.team} onChange={handleChange} textarea />
            <Field label="Funding" name="funding" value={form.funding} onChange={handleChange} />
            <Field label="Use of Funds" name="useOfFunds" value={form.useOfFunds} onChange={handleChange} textarea />
          </div>
        );
    }
  };

  return (
    <div
      className="min-h-screen relative overflow-hidden"
      onMouseMove={handleMouseMove}
    >
      <BackgroundFX mouse={mouse} />
      <Navbar />
      {generating && <LoadingOverlay currentStep={genStep} />}

      <div className="pt-24 max-w-2xl mx-auto px-4">

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10"
        >
          <h1 className="text-4xl font-black bg-gradient-to-r from-violet-600 to-purple-600 text-transparent bg-clip-text">
            Generate Pitch Deck
          </h1>
          <p className="text-violet-500 mt-2">
            AI builds your investor-ready pitch in seconds
          </p>
        </motion.div>

        {/* 3D STEPS */}
        <div className="flex gap-3 overflow-x-auto mb-10 perspective-[1200px]">
          {STEPS.map((s, i) => {
            const active = i === step;

            return (
              <motion.button
                key={s.id}
                onClick={() => setStep(i)}
                whileHover={{ scale: 1.1, rotateX: -15, rotateY: 15 }}
                whileTap={{ scale: 0.95 }}
                animate={{
                  rotateX: active ? 0 : 25,
                  rotateY: mouse.x * 10,
                  scale: active ? 1.2 : 0.95
                }}
                transition={{ type: 'spring', stiffness: 180, damping: 14 }}
                className={`min-w-[150px] px-4 py-3 rounded-2xl border backdrop-blur-xl
                  ${active
                    ? 'bg-gradient-to-r from-violet-600 to-purple-600 text-white'
                    : 'bg-white/30 text-violet-700'
                  }`}
                style={{
                  transformStyle: 'preserve-3d'
                }}
              >
                <div className="flex items-center justify-center gap-2">
                  <span>{s.icon}</span>
                  <span className="text-sm">{s.label}</span>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* FORM 3D FLIP */}
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, rotateY: 70, scale: 0.85, filter: 'blur(10px)' }}
            animate={{ opacity: 1, rotateY: 0, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, rotateY: -70, scale: 0.85, filter: 'blur(10px)' }}
            transition={{ type: 'spring', stiffness: 120, damping: 18 }}
            className="glass p-6 rounded-3xl shadow-2xl"
            style={{
              transformStyle: 'preserve-3d',
              perspective: 1500
            }}
          >
            <h2 className="text-xl font-bold text-violet-700 mb-6">
              {STEPS[step].icon} {STEPS[step].label}
            </h2>

            {renderStep()}
          </motion.div>
        </AnimatePresence>

        {/* ERROR */}
        {error && (
          <div className="mt-4 text-red-500 bg-red-100/60 p-3 rounded-xl">
            {error}
          </div>
        )}

        {/* NAV */}
        <div className="flex justify-between mt-6">
          <button
            onClick={prev}
            disabled={step === 0}
            className="px-4 py-2 rounded-xl bg-white/30 backdrop-blur disabled:opacity-40"
          >
            Back
          </button>

          {step < STEPS.length - 1 ? (
            <button
              onClick={next}
              className="px-6 py-2 rounded-xl bg-violet-600 text-white hover:scale-105 transition"
            >
              Next →
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              className="px-6 py-2 rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 text-white hover:scale-105 transition"
            >
              ✨ Generate Deck
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default GeneratePage;