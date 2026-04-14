import { motion } from 'framer-motion';
import { PieChart, Pie, Cell, LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { getTheme } from '../utils/themes';

const CHART_COLORS = ['#6366f1', '#8b5cf6', '#06b6d4', '#10b981', '#f59e0b', '#ef4444'];

const SlideGraph = ({ graph, accent }) => {
  if (!graph || !graph.type || graph.type === 'null' || !graph.data?.length) return null;

  const data = graph.data.slice(0, 8);
  const color = accent || '#6366f1';

  if (graph.type === 'pie') {
    return (
      <ResponsiveContainer width="100%" height={120}>
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={50}>
            {data.map((_, i) => (
              <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{ background: '#1a1a2e', border: 'none', borderRadius: 8, fontSize: 11 }}
            labelStyle={{ color: '#fff' }}
          />
        </PieChart>
      </ResponsiveContainer>
    );
  }

  if (graph.type === 'line') {
    const key = Object.keys(data[0] || {}).find(k => k !== 'name' && k !== 'month' && k !== 'label') || 'value';
    return (
      <ResponsiveContainer width="100%" height={120}>
        <LineChart data={data}>
          <XAxis dataKey="name" tick={{ fontSize: 9, fill: '#ffffff60' }} />
          <YAxis tick={{ fontSize: 9, fill: '#ffffff60' }} />
          <Tooltip contentStyle={{ background: '#1a1a2e', border: 'none', borderRadius: 8, fontSize: 11 }} />
          <Line type="monotone" dataKey={key} stroke={color} strokeWidth={2} dot={{ fill: color, r: 3 }} />
        </LineChart>
      </ResponsiveContainer>
    );
  }

  if (graph.type === 'bar') {
    const key = Object.keys(data[0] || {}).find(k => k !== 'name' && k !== 'year' && k !== 'label') || 'value';
    return (
      <ResponsiveContainer width="100%" height={120}>
        <BarChart data={data}>
          <XAxis dataKey="name" tick={{ fontSize: 9, fill: '#ffffff60' }} />
          <YAxis tick={{ fontSize: 9, fill: '#ffffff60' }} />
          <Tooltip contentStyle={{ background: '#1a1a2e', border: 'none', borderRadius: 8, fontSize: 11 }} />
          <Bar dataKey={key} fill={color} radius={[3, 3, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    );
  }

  return null;
};

const SlideCard = ({ slide, index, niche, isActive, onClick, compact = false }) => {
  const theme = getTheme(niche);
  const hasGraph = slide.graph && slide.graph.type && slide.graph.type !== 'null' && slide.graph.data?.length;
  const isFirst = index === 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      onClick={onClick}
      className={`slide-card relative rounded-2xl overflow-hidden cursor-pointer border transition-all duration-300 ${
        isActive
          ? 'border-pitch-500 shadow-2xl shadow-pitch-900/50 scale-[1.02]'
          : 'border-white/10 hover:border-white/30'
      } ${compact ? 'aspect-video' : ''}`}
      style={{ background: theme.bg }}
    >
      {/* Accent left bar */}
      <div className="absolute left-0 top-0 bottom-0 w-1 rounded-l-2xl" style={{ background: theme.accent }} />

      <div className={`p-${compact ? '3' : '5'} h-full flex flex-col`}>
        {/* Slide number + emoji */}
        <div className="flex items-center justify-between mb-2">
          <span className={`text-xs font-mono px-2 py-0.5 rounded-full border`}
            style={{ color: theme.accent, borderColor: theme.accent + '40', background: theme.accent + '15' }}>
            {String(index + 1).padStart(2, '0')}
          </span>
          {slide.emoji && <span className={compact ? 'text-lg' : 'text-2xl'}>{slide.emoji}</span>}
        </div>

        {/* Title */}
        <h3
          className={`font-display font-bold leading-tight mb-2 ${compact ? 'text-sm' : 'text-lg'}`}
          style={{ color: isFirst ? theme.accent : '#ffffff' }}
        >
          {isFirst ? (slide.title || 'Cover Slide') : slide.title}
        </h3>

        {/* Bullets */}
        {!compact && slide.bullets?.length > 0 && (
          <ul className="space-y-1.5 flex-1">
            {slide.bullets.slice(0, hasGraph ? 3 : 5).map((b, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-white/70">
                <span style={{ color: theme.accent }} className="mt-0.5 flex-shrink-0">▸</span>
                <span className="leading-snug">{b}</span>
              </li>
            ))}
          </ul>
        )}

        {/* Graph */}
        {!compact && hasGraph && (
          <div className="mt-3 bg-white/5 rounded-xl p-2">
            <SlideGraph graph={slide.graph} accent={theme.accent} />
          </div>
        )}

        {/* Image prompt hint */}
        {!compact && slide.imagePrompt && (
          <p className="mt-2 text-xs text-white/30 italic truncate">
            🖼 {slide.imagePrompt}
          </p>
        )}
      </div>
    </motion.div>
  );
};

export { SlideGraph };
export default SlideCard;
