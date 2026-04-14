import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import api from '../services/api';
import Navbar from '../components/Navbar';
import LoadingOverlay from '../components/LoadingOverlay';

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
          className="peer w-full bg-white/40 backdrop-blur-xl border border-white/30
          rounded-2xl px-4 pt-6 pb-3 text-violet-900
          focus:outline-none focus:ring-2 focus:ring-violet-500
          transition-all duration-300"
        />
      ) : (
        <input
          name={name}
          value={value}
          onChange={onChange}
          placeholder=" "
          onFocus={() => setFocus(true)}
          onBlur={() => setFocus(false)}
          className="peer w-full bg-white/40 backdrop-blur-xl border border-white/30
          rounded-2xl px-4 pt-6 pb-3 text-violet-900
          focus:outline-none focus:ring-2 focus:ring-violet-500
          transition-all duration-300"
        />
      )}

      {/* Floating label */}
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

/* ---------------- BACKGROUND FX ---------------- */
const BackgroundFX = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      <motion.div
        animate={{ x: [0, 100, -80, 0], y: [0, 80, -60, 0] }}
        transition={{ duration: 20, repeat: Infinity }}
        className="absolute w-[28rem] h-[28rem] bg-violet-400/30 blur-3xl rounded-full top-10 left-10"
      />

      <motion.div
        animate={{ x: [0, -120, 80, 0], y: [0, -90, 60, 0] }}
        transition={{ duration: 25, repeat: Infinity }}
        className="absolute w-[32rem] h-[32rem] bg-purple-400/30 blur-3xl rounded-full bottom-10 right-10"
      />

      <motion.div
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 18, repeat: Infinity }}
        className="absolute w-72 h-72 bg-pink-300/20 blur-3xl rounded-full top-1/2 left-1/2"
      />

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(139,92,246,0.15)_1px,transparent_0)] [background-size:40px_40px]" />
    </div>
  );
};

const GeneratePage = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [generating, setGenerating] = useState(false);
  const [genStep, setGenStep] = useState(0);
  const [error, setError] = useState('');

  const [form, setForm] = useState({
    startupName: '', tagline: '', industry: '',
    problem: '', targetUsers: '', solution: '', differentiation: '',
    features: '', market: '', marketSize: '',
    businessModel: '', pricing: '', traction: '', competitors: '', advantages: '',
    team: '', funding: '', useOfFunds: '', vision: ''
  });

  const handleChange = e =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const next = () => setStep(s => Math.min(s + 1, STEPS.length - 1));
  const prev = () => setStep(s => Math.max(s - 1, 0));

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

      const res = await api.post('/api/pitch/generate', payload);

      clearInterval(timer);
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
    <div className="min-h-screen relative overflow-hidden">
      <BackgroundFX />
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
        <div className="flex gap-3 overflow-x-auto mb-10 perspective-container">
          {STEPS.map((s, i) => {
            const active = i === step;
            const past = i < step;

            return (
             <motion.button
  key={s.id}
  onClick={() => setStep(i)}
  whileHover={{ scale: 1.08, rotateX: -12, rotateY: 12 }}
  whileTap={{ scale: 0.95 }}
  animate={{
    rotateX: i === step ? 0 : 20,
    scale: i === step ? 1.15 : 0.95,
    z: i === step ? 50 : 0
  }}
  transition={{ type: "spring", stiffness: 200, damping: 15 }}
  className={`min-w-[140px] px-4 py-3 rounded-2xl border border-white/30 backdrop-blur-xl`}
  style={{
    transformStyle: "preserve-3d"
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

        {/* FORM (3D FLIP) */}
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, rotateY: 40, scale: 0.9, filter: 'blur(6px)' }}
            animate={{ opacity: 1, rotateY: 0, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, rotateY: -40, scale: 0.9, filter: 'blur(6px)' }}
            transition={{ duration: 0.5 }}
            className="glass p-6 rounded-3xl shadow-2xl"
            style={{
              transformStyle: 'preserve-3d',
              perspective: 1200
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