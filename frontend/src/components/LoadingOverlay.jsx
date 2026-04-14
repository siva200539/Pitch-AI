import { motion } from 'framer-motion';

const steps = [
  { icon: '🧠', label: 'Analyzing your startup...' },
  { icon: '🎯', label: 'Detecting industry niche...' },
  { icon: '🎨', label: 'Selecting design theme...' },
  { icon: '✍️', label: 'Writing slide content...' },
  { icon: '📊', label: 'Generating chart data...' },
  { icon: '✨', label: 'Finalizing your deck...' }
];

const LoadingOverlay = ({ currentStep = 0 }) => {
  const step = steps[Math.min(currentStep, steps.length - 1)];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-dark-900/90 backdrop-blur-lg">
      <div className="text-center max-w-sm px-8">
        {/* Animated orb */}
        <div className="relative w-32 h-32 mx-auto mb-8">
          <motion.div
            animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute inset-0 rounded-full bg-pitch-600/30 blur-xl"
          />
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-0 rounded-full border-2 border-transparent border-t-pitch-500 border-r-purple-500"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-4 rounded-full border border-transparent border-t-cyan-400/50"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.span
              key={currentStep}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-4xl"
            >
              {step.icon}
            </motion.span>
          </div>
        </div>

        <motion.h2
          key={currentStep}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-xl font-display font-bold text-white mb-2"
        >
          {step.label}
        </motion.h2>

        <p className="text-white/40 text-sm mb-8">
          AI is crafting your investor-ready pitch deck
        </p>

        {/* Progress dots */}
        <div className="flex items-center justify-center gap-2">
          {steps.map((_, i) => (
            <motion.div
              key={i}
              animate={{
                width: i === currentStep ? 24 : 8,
                opacity: i <= currentStep ? 1 : 0.2
              }}
              transition={{ duration: 0.3 }}
              className="h-2 rounded-full bg-pitch-500"
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default LoadingOverlay;
