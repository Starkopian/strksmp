import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Layout from '../components/Layout';
import { Trophy, Sword, Skull, Crown } from 'lucide-react';

// Pickaxe is not in this version of lucide-react — use inline SVG
const PickaxeIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
    <path d="M14.5 2.5 20 8l-2 2-5.5-5.5z"/>
    <path d="m4 20 8-8"/>
    <path d="M4.5 9.5 9 14l-4.5 6"/>
  </svg>
);

function FadeUp({ children, delay = 0, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const CATEGORIES = [
  { id: 'playtime', label: 'Playtime', iconKey: 'trophy', unit: 'hours', color: '#ffd700' },
  { id: 'kills', label: 'PvP Kills', iconKey: 'sword', unit: 'kills', color: '#ef4444' },
  { id: 'blocks', label: 'Blocks Mined', iconKey: 'pickaxe', unit: 'blocks', color: '#39ff14' },
  { id: 'deaths', label: 'Deaths', iconKey: 'skull', unit: 'deaths', color: '#8b5cf6' },
];

function CategoryIcon({ iconKey }) {
  if (iconKey === 'trophy') return <Trophy size={16} />;
  if (iconKey === 'sword') return <Sword size={16} />;
  if (iconKey === 'pickaxe') return <PickaxeIcon />;
  if (iconKey === 'skull') return <Skull size={16} />;
  return null;
}

// Mock leaderboard data (replace with real API in production)
const MOCK_DATA = {
  playtime: [
    { rank: 1, name: 'Striker_', value: 2840, rank_name: 'Striker', rank_color: '#39ff14', avatar: '⚡' },
    { rank: 2, name: 'NightOwl', value: 2210, rank_name: 'Legend', rank_color: '#a855f7', avatar: '🦉' },
    { rank: 3, name: 'ArcticFox', value: 1960, rank_name: 'Elite', rank_color: '#3b82f6', avatar: '🦊' },
    { rank: 4, name: 'StarDust', value: 1740, rank_name: 'Elite', rank_color: '#3b82f6', avatar: '⭐' },
    { rank: 5, name: 'Phantom', value: 1580, rank_name: 'Legend', rank_color: '#a855f7', avatar: '👻' },
    { rank: 6, name: 'Cobalt', value: 1340, rank_name: 'Knight', rank_color: '#22c55e', avatar: '💙' },
    { rank: 7, name: 'VoidWalker', value: 1200, rank_name: 'Elite', rank_color: '#3b82f6', avatar: '🌑' },
    { rank: 8, name: 'SolarFlare', value: 1080, rank_name: 'Knight', rank_color: '#22c55e', avatar: '☀️' },
    { rank: 9, name: 'Ember', value: 980, rank_name: 'Knight', rank_color: '#22c55e', avatar: '🔥' },
    { rank: 10, name: 'Quasar', value: 860, rank_name: 'Recruit', rank_color: '#6b7280', avatar: '🌠' },
  ],
  kills: [
    { rank: 1, name: 'Phantom', value: 1842, rank_name: 'Legend', rank_color: '#a855f7', avatar: '👻' },
    { rank: 2, name: 'Striker_', value: 1560, rank_name: 'Striker', rank_color: '#39ff14', avatar: '⚡' },
    { rank: 3, name: 'VoidWalker', value: 1380, rank_name: 'Elite', rank_color: '#3b82f6', avatar: '🌑' },
    { rank: 4, name: 'ArcticFox', value: 1120, rank_name: 'Elite', rank_color: '#3b82f6', avatar: '🦊' },
    { rank: 5, name: 'Ember', value: 960, rank_name: 'Knight', rank_color: '#22c55e', avatar: '🔥' },
    { rank: 6, name: 'StarDust', value: 840, rank_name: 'Elite', rank_color: '#3b82f6', avatar: '⭐' },
    { rank: 7, name: 'NightOwl', value: 720, rank_name: 'Legend', rank_color: '#a855f7', avatar: '🦉' },
    { rank: 8, name: 'SolarFlare', value: 610, rank_name: 'Knight', rank_color: '#22c55e', avatar: '☀️' },
    { rank: 9, name: 'Cobalt', value: 490, rank_name: 'Knight', rank_color: '#22c55e', avatar: '💙' },
    { rank: 10, name: 'Quasar', value: 380, rank_name: 'Recruit', rank_color: '#6b7280', avatar: '🌠' },
  ],
  blocks: [
    { rank: 1, name: 'Cobalt', value: 4820000, rank_name: 'Knight', rank_color: '#22c55e', avatar: '💙' },
    { rank: 2, name: 'NightOwl', value: 3940000, rank_name: 'Legend', rank_color: '#a855f7', avatar: '🦉' },
    { rank: 3, name: 'Quasar', value: 3210000, rank_name: 'Recruit', rank_color: '#6b7280', avatar: '🌠' },
    { rank: 4, name: 'StarDust', value: 2870000, rank_name: 'Elite', rank_color: '#3b82f6', avatar: '⭐' },
    { rank: 5, name: 'SolarFlare', value: 2540000, rank_name: 'Knight', rank_color: '#22c55e', avatar: '☀️' },
    { rank: 6, name: 'Striker_', value: 2210000, rank_name: 'Striker', rank_color: '#39ff14', avatar: '⚡' },
    { rank: 7, name: 'ArcticFox', value: 1980000, rank_name: 'Elite', rank_color: '#3b82f6', avatar: '🦊' },
    { rank: 8, name: 'Ember', value: 1640000, rank_name: 'Knight', rank_color: '#22c55e', avatar: '🔥' },
    { rank: 9, name: 'Phantom', value: 1320000, rank_name: 'Legend', rank_color: '#a855f7', avatar: '👻' },
    { rank: 10, name: 'VoidWalker', value: 1080000, rank_name: 'Elite', rank_color: '#3b82f6', avatar: '🌑' },
  ],
  deaths: [
    { rank: 1, name: 'Quasar', value: 842, rank_name: 'Recruit', rank_color: '#6b7280', avatar: '🌠' },
    { rank: 2, name: 'Ember', value: 720, rank_name: 'Knight', rank_color: '#22c55e', avatar: '🔥' },
    { rank: 3, name: 'SolarFlare', value: 614, rank_name: 'Knight', rank_color: '#22c55e', avatar: '☀️' },
    { rank: 4, name: 'VoidWalker', value: 540, rank_name: 'Elite', rank_color: '#3b82f6', avatar: '🌑' },
    { rank: 5, name: 'StarDust', value: 480, rank_name: 'Elite', rank_color: '#3b82f6', avatar: '⭐' },
    { rank: 6, name: 'Phantom', value: 420, rank_name: 'Legend', rank_color: '#a855f7', avatar: '👻' },
    { rank: 7, name: 'ArcticFox', value: 380, rank_name: 'Elite', rank_color: '#3b82f6', avatar: '🦊' },
    { rank: 8, name: 'NightOwl', value: 310, rank_name: 'Legend', rank_color: '#a855f7', avatar: '🦉' },
    { rank: 9, name: 'Cobalt', value: 270, rank_name: 'Knight', rank_color: '#22c55e', avatar: '💙' },
    { rank: 10, name: 'Striker_', value: 180, rank_name: 'Striker', rank_color: '#39ff14', avatar: '⚡' },
  ],
};

const RANK_ICONS = ['🥇', '🥈', '🥉'];
const RANK_COLORS = ['#ffd700', '#c0c0c0', '#cd7f32'];

function formatValue(value, unit) {
  if (unit === 'blocks' && value > 999) {
    return value >= 1000000
      ? (value / 1000000).toFixed(1) + 'M'
      : (value / 1000).toFixed(0) + 'K';
  }
  if (unit === 'hours') return `${value.toLocaleString()}h`;
  return value.toLocaleString();
}

export default function Leaderboard() {
  const [activeCategory, setActiveCategory] = useState('playtime');
  const category = CATEGORIES.find(c => c.id === activeCategory);
  const players = MOCK_DATA[activeCategory];

  return (
    <Layout>
      {/* Header */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <FadeUp>
            <p className="text-[var(--neon-green)] text-xs font-bold tracking-widest uppercase pixel-text mb-4">
              Hall of Fame
            </p>
            <h1
              className="text-5xl md:text-7xl font-black text-white mb-5"
              style={{ fontFamily: 'Rajdhani, sans-serif' }}
            >
              Leader<span className="glow-green">board</span>
            </h1>
            <p className="text-gray-400 max-w-lg mx-auto">
              The top warriors, builders, and survivors of STRK SMP. Rise through the ranks.
            </p>
          </FadeUp>
        </div>
      </section>

      {/* Category tabs */}
      <section className="px-6 pb-6">
        <div className="max-w-4xl mx-auto">
          <FadeUp>
            <div className="flex flex-wrap gap-2 justify-center mb-10">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-lg font-bold text-sm tracking-widest uppercase transition-all duration-300 ${
                    activeCategory === cat.id
                      ? 'text-black'
                      : 'text-gray-500 glass-card hover:text-white'
                  }`}
                  style={{
                    fontFamily: 'Rajdhani, sans-serif',
                    background: activeCategory === cat.id ? cat.color : undefined,
                    boxShadow: activeCategory === cat.id ? `0 0 20px ${cat.color}60` : undefined,
                  }}
                >
                  <CategoryIcon iconKey={cat.iconKey} />
                  {cat.label}
                </button>
              ))}
            </div>
          </FadeUp>

          {/* Top 3 podium */}
          <FadeUp>
            <div className="grid grid-cols-3 gap-4 mb-8">
              {[players[1], players[0], players[2]].map((player, i) => {
                const podiumRank = i === 0 ? 2 : i === 1 ? 1 : 3;
                const heights = ['h-28', 'h-36', 'h-24'];
                return (
                  <motion.div
                    key={player.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className={`glass-card p-4 flex flex-col items-center justify-end ${heights[i]} relative`}
                    style={{ borderColor: `${RANK_COLORS[podiumRank - 1]}40` }}
                  >
                    <span className="text-2xl mb-1">{player.avatar}</span>
                    <p className="text-white font-bold text-sm" style={{ fontFamily: 'Rajdhani, sans-serif' }}>{player.name}</p>
                    <p className="text-xs" style={{ color: category.color }}>
                      {formatValue(player.value, category.unit)}
                    </p>
                    <div
                      className="absolute top-3 right-3 text-lg"
                      title={`#${podiumRank}`}
                    >
                      {RANK_ICONS[podiumRank - 1]}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </FadeUp>

          {/* Full list */}
          <div className="glass-card overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                {players.map((player, i) => (
                  <motion.div
                    key={player.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.04 }}
                    className={`flex items-center gap-4 px-6 py-4 ${
                      i < players.length - 1 ? 'border-b border-white/5' : ''
                    } hover:bg-white/[0.02] transition-colors`}
                  >
                    {/* Rank number */}
                    <div
                      className="w-8 text-center font-black text-sm"
                      style={{
                        fontFamily: 'Rajdhani, sans-serif',
                        color: i < 3 ? RANK_COLORS[i] : '#6b7280',
                      }}
                    >
                      {i < 3 ? RANK_ICONS[i] : `#${player.rank}`}
                    </div>

                    {/* Avatar */}
                    <div className="text-xl w-8 text-center">{player.avatar}</div>

                    {/* Name + rank */}
                    <div className="flex-1 min-w-0">
                      <p className="text-white font-bold text-sm" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
                        {player.name}
                      </p>
                      <span
                        className="text-xs font-bold"
                        style={{ color: player.rank_color }}
                      >
                        {player.rank_name}
                      </span>
                    </div>

                    {/* Value */}
                    <div className="text-right">
                      <p
                        className="font-black text-lg"
                        style={{ fontFamily: 'Rajdhani, sans-serif', color: category.color }}
                      >
                        {formatValue(player.value, category.unit)}
                      </p>
                      <p className="text-gray-600 text-xs">{category.unit}</p>
                    </div>

                    {/* Bar */}
                    <div className="hidden sm:block w-24">
                      <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${(player.value / players[0].value) * 100}%` }}
                          transition={{ duration: 0.8, delay: i * 0.04 + 0.2 }}
                          className="h-full rounded-full"
                          style={{ background: category.color }}
                        />
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          <FadeUp>
            <p className="text-center text-gray-600 text-xs mt-6 pixel-text">
              ✦ Leaderboard updates every hour ✦ Stats are for the current season
            </p>
          </FadeUp>
        </div>
      </section>
    </Layout>
  );
}
