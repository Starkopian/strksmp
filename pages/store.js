import { useState } from 'react';
import { motion } from 'framer-motion';
import Layout from '../components/Layout';
import { Check, Zap, Star, Crown, Gem, ShieldCheck } from 'lucide-react';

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

const RANKS = [
  {
    name: 'Recruit',
    price: 'Free',
    priceNum: 0,
    color: '#6b7280',
    glow: 'rgba(107,114,128,0.3)',
    icon: <ShieldCheck size={28} />,
    popular: false,
    perks: [
      'Access to survival world',
      '5 home locations',
      'Basic kit (starter gear)',
      'Community Discord access',
      'Chat color: White',
    ],
  },
  {
    name: 'Knight',
    price: '$4.99',
    priceNum: 4.99,
    color: '#22c55e',
    glow: 'rgba(34,197,94,0.35)',
    icon: <Zap size={28} />,
    popular: false,
    perks: [
      'Everything in Recruit',
      '10 home locations',
      'Knight kit (iron gear)',
      'Colored chat: Green',
      '/fly in spawn zone',
      'Priority queue access',
    ],
  },
  {
    name: 'Elite',
    price: '$9.99',
    priceNum: 9.99,
    color: '#3b82f6',
    glow: 'rgba(59,130,246,0.35)',
    icon: <Star size={28} />,
    popular: true,
    perks: [
      'Everything in Knight',
      '20 home locations',
      'Elite kit (diamond gear)',
      'Colored chat: Blue',
      '/fly everywhere',
      'Custom nickname',
      'Particle effects',
      'Monthly mystery crate',
    ],
  },
  {
    name: 'Legend',
    price: '$19.99',
    priceNum: 19.99,
    color: '#a855f7',
    glow: 'rgba(168,85,247,0.35)',
    icon: <Crown size={28} />,
    popular: false,
    perks: [
      'Everything in Elite',
      '50 home locations',
      'Legend kit (netherite gear)',
      'Colored chat: Purple',
      '/god mode in spawn',
      'Private Discord channel',
      '2x economy rewards',
      'Weekly loot drop',
      'Staff-level commands (non-punish)',
    ],
  },
  {
    name: 'Striker',
    price: '$34.99',
    priceNum: 34.99,
    color: '#39ff14',
    glow: 'rgba(57,255,20,0.4)',
    icon: <Gem size={28} />,
    popular: false,
    perks: [
      'ALL previous ranks included',
      'Unlimited homes',
      'Striker kit (custom enchanted)',
      'Animated chat prefix',
      'All particle effects',
      'Custom join message',
      '5x economy rewards',
      'Daily exclusive crate key',
      'Discord VIP role',
      'Early access to updates',
    ],
  },
];

export default function Store() {
  const [hoveredRank, setHoveredRank] = useState(null);

  return (
    <Layout>
      {/* Header */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <FadeUp>
            <p className="text-[var(--neon-green)] text-xs font-bold tracking-widest uppercase pixel-text mb-4">
              Rank Store
            </p>
            <h1
              className="text-5xl md:text-7xl font-black text-white mb-5"
              style={{ fontFamily: 'Rajdhani, sans-serif' }}
            >
              Choose Your <span className="glow-green">Power</span>
            </h1>
            <p className="text-gray-400 max-w-xl mx-auto leading-relaxed mb-4">
              Unlock exclusive perks, cosmetics, and abilities. All purchases support server development.
            </p>
            <p className="text-yellow-500/70 text-xs pixel-text">
              ⚠ All purchases are final. No refunds. Prices in USD.
            </p>
          </FadeUp>
        </div>
      </section>

      {/* Rank cards */}
      <section className="px-6 pb-24">
        <div className="max-w-6xl mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
            {RANKS.map((rank, i) => (
              <FadeUp key={rank.name} delay={i * 0.08}>
                <motion.div
                  onHoverStart={() => setHoveredRank(rank.name)}
                  onHoverEnd={() => setHoveredRank(null)}
                  className={`glass-card p-6 flex flex-col h-full relative rank-card ${
                    rank.popular ? 'border-[rgba(59,130,246,0.4)]' : ''
                  }`}
                  style={{
                    boxShadow: hoveredRank === rank.name ? `0 0 30px ${rank.glow}, 0 8px 40px rgba(0,0,0,0.4)` : 'none',
                    borderColor: hoveredRank === rank.name ? `${rank.color}40` : undefined,
                    transition: 'box-shadow 0.3s ease, border-color 0.3s ease',
                  }}
                >
                  {/* Popular badge */}
                  {rank.popular && (
                    <div
                      className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-bold tracking-widest uppercase text-white"
                      style={{ background: rank.color, fontFamily: 'Rajdhani, sans-serif', boxShadow: `0 0 12px ${rank.glow}` }}
                    >
                      Most Popular
                    </div>
                  )}

                  {/* Icon */}
                  <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center mb-5 mx-auto"
                    style={{ background: `${rank.color}15`, color: rank.color, border: `1px solid ${rank.color}30` }}
                  >
                    {rank.icon}
                  </div>

                  {/* Name */}
                  <h3
                    className="text-center font-black text-2xl mb-1"
                    style={{ fontFamily: 'Rajdhani, sans-serif', color: rank.color }}
                  >
                    {rank.name}
                  </h3>

                  {/* Price */}
                  <div className="text-center mb-6">
                    <span
                      className="text-4xl font-black text-white"
                      style={{ fontFamily: 'Rajdhani, sans-serif' }}
                    >
                      {rank.price}
                    </span>
                    {rank.priceNum > 0 && <span className="text-gray-600 text-sm">/once</span>}
                  </div>

                  {/* Perks */}
                  <ul className="space-y-2 flex-1 mb-6">
                    {rank.perks.map((perk) => (
                      <li key={perk} className="flex items-start gap-2 text-sm text-gray-400">
                        <Check size={14} className="mt-0.5 flex-shrink-0" style={{ color: rank.color }} />
                        {perk}
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <button
                    className="w-full py-3 rounded-lg font-bold text-sm tracking-widest uppercase transition-all duration-300"
                    style={{
                      fontFamily: 'Rajdhani, sans-serif',
                      color: rank.priceNum === 0 ? rank.color : '#000',
                      background: rank.priceNum === 0 ? 'transparent' : rank.color,
                      border: `1px solid ${rank.color}`,
                      boxShadow: hoveredRank === rank.name && rank.priceNum > 0 ? `0 0 20px ${rank.glow}` : 'none',
                    }}
                  >
                    {rank.priceNum === 0 ? 'Default Rank' : `Purchase — ${rank.price}`}
                  </button>
                </motion.div>
              </FadeUp>
            ))}
          </div>

          {/* Note */}
          <FadeUp>
            <div className="mt-12 glass-card p-6 text-center">
              <p className="text-gray-500 text-sm leading-relaxed">
                All rank purchases are <span className="text-[var(--neon-green)]">permanent</span> and never expire.
                Ranks stack — purchasing Elite grants all Knight perks.
                For support, join our <a href="https://discord.gg/vJuHxN49ej" target="_blank" rel="noreferrer" className="text-[#5865f2] hover:underline">Discord</a> and open a ticket.
              </p>
            </div>
          </FadeUp>
        </div>
      </section>
    </Layout>
  );
}
