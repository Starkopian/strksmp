import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import Layout from '../components/Layout';
import ServerStatus from '../components/ServerStatus';
import DiscordPanel from '../components/DiscordPanel';
import AnimatedCounter from '../components/AnimatedCounter';
import { ChevronDown, Sword, Shield, Trophy, Zap } from 'lucide-react';
import Link from 'next/link';

function FadeUp({ children, delay = 0, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, delay, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const STATS = [
  { label: 'Active Players', value: 1240, suffix: '+', icon: <Sword size={20} /> },
  { label: 'Discord Members', value: 3800, suffix: '+', icon: <Shield size={20} /> },
  { label: 'Days Online', value: 365, suffix: '+', icon: <Trophy size={20} /> },
  { label: 'Events Hosted', value: 84, suffix: '', icon: <Zap size={20} /> },
];

const FEATURES = [
  {
    title: 'Survival+',
    description: 'Enhanced vanilla gameplay with quality-of-life improvements and custom mechanics.',
    icon: '⚔️', color: 'var(--neon-green)',
  },
  {
    title: 'Economy',
    description: 'Player-driven economy with shops, auctions, and rare resource trading.',
    icon: '💎', color: 'var(--neon-purple)',
  },
  {
    title: 'Events',
    description: 'Weekly events, tournaments, and seasonal challenges with exclusive rewards.',
    icon: '🏆', color: '#ffd700',
  },
  {
    title: 'Community',
    description: 'Active Discord, friendly staff, and a welcoming community for all skill levels.',
    icon: '🌐', color: '#5865f2',
  },
];

export default function Home() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroY       = useTransform(scrollYProgress, [0, 1], ['0%', '25%']);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const bgScale     = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  return (
    <Layout>

      {/* ═══ HERO ═══════════════════════════════════════════ */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">

        {/* Parallax BG image */}
        <motion.div
          style={{ scale: bgScale }}
          className="absolute inset-0 z-0 will-change-transform"
        >
          <Image
            src="/bg-hero.jpg"
            alt="STRK SMP background"
            fill
            priority
            className="object-cover"
            quality={85}
          />
          {/* Dark overlay so text pops */}
          <div className="absolute inset-0 bg-[rgba(3,1,8,0.72)]" />
          {/* Green tint from bottom */}
          <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(57,255,20,0.06)_0%,transparent_50%)]" />
          {/* Purple tint from top-right */}
          <div className="absolute inset-0 bg-[linear-gradient(135deg,transparent_50%,rgba(191,0,255,0.05)_100%)]" />
          {/* Grid overlay */}
          <div className="absolute inset-0"
            style={{
              backgroundImage: `linear-gradient(rgba(57,255,20,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(57,255,20,0.04) 1px,transparent 1px)`,
              backgroundSize: '50px 50px',
            }}
          />
        </motion.div>

        {/* Hero content */}
        <motion.div
          style={{ y: heroY, opacity: heroOpacity }}
          className="relative z-10 text-center px-6 max-w-5xl mx-auto"
        >
          {/* Logo image — large, floating */}
          <motion.div
            initial={{ opacity: 0, y: -30, scale: 0.85 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="flex justify-center mb-6"
          >
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
              className="relative w-52 h-52 md:w-64 md:h-64 drop-shadow-[0_0_40px_rgba(57,255,20,0.3)]"
            >
              <Image src="/logo.png" alt="STRK SMP" fill className="object-contain" priority />
            </motion.div>
          </motion.div>

          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[rgba(57,255,20,0.3)] bg-[rgba(57,255,20,0.05)] mb-6"
          >
            <div className="w-2 h-2 rounded-full bg-[var(--neon-green)] animate-pulse" />
            <span className="text-[var(--neon-green)] text-xs font-bold tracking-widest uppercase pixel-text">
              Server Live — Join Now
            </span>
          </motion.div>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            The ultimate Minecraft Survival Multiplayer experience.
            <br className="hidden md:block" />
            Build. Survive. <span className="text-[var(--neon-green)]">Conquer.</span>
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <button
              onClick={() => navigator.clipboard.writeText('play.strksmp.net')}
              className="btn-neon text-base flex items-center gap-2"
            >
              <Zap size={16} />
              play.strksmp.net
            </button>
            <a
              href="https://discord.gg/strksmp"
              target="_blank"
              rel="noreferrer"
              className="btn-neon btn-neon-purple text-base"
            >
              Join Discord
            </a>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4 }}
            className="absolute -bottom-12 left-1/2 -translate-x-1/2"
          >
            <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2 }} className="text-gray-600">
              <ChevronDown size={24} />
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* ═══ STATS ROW ══════════════════════════════════════ */}
      <section className="py-16 px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
          {STATS.map((stat, i) => (
            <FadeUp key={stat.label} delay={i * 0.08}>
              <div className="glass-card p-5 text-center group hover:border-[rgba(57,255,20,0.3)] transition-all duration-300">
                <div className="text-[var(--neon-green)] flex justify-center mb-3 opacity-60 group-hover:opacity-100 transition-opacity">
                  {stat.icon}
                </div>
                <div className="text-3xl md:text-4xl font-black glow-green mb-1" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </div>
                <p className="text-gray-500 text-xs uppercase tracking-widest">{stat.label}</p>
              </div>
            </FadeUp>
          ))}
        </div>
      </section>

      {/* ═══ LIVE STATUS ════════════════════════════════════ */}
      <section className="py-8 px-6">
        <div className="max-w-5xl mx-auto">
          <FadeUp>
            <div className="text-center mb-10">
              <h2 className="text-4xl md:text-5xl font-black text-white mb-3" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
                Live <span className="glow-green">Status</span>
              </h2>
              <p className="text-gray-500 text-sm">Real-time server & community data</p>
            </div>
          </FadeUp>
          <div className="grid md:grid-cols-2 gap-6">
            <ServerStatus />
            <DiscordPanel />
          </div>
        </div>
      </section>

      {/* ═══ SHOWCASE IMAGES ════════════════════════════════ */}
      <section className="py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <FadeUp>
            <div className="text-center mb-10">
              <h2 className="text-4xl md:text-5xl font-black text-white mb-3" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
                World <span className="glow-purple">Gallery</span>
              </h2>
              <p className="text-gray-500 text-sm">Stunning moments from our server</p>
            </div>
          </FadeUp>
          <div className="grid md:grid-cols-2 gap-5">
            {[
              { src: '/bg-animals.jpg', label: 'Explore & Survive', delay: 0 },
              { src: '/bg-house.jpg',   label: 'Build & Thrive',    delay: 0.1 },
            ].map((img) => (
              <FadeUp key={img.src} delay={img.delay}>
                <div className="relative h-60 rounded-xl overflow-hidden group border border-white/5">
                  <Image
                    src={img.src}
                    alt={img.label}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[rgba(3,1,8,0.8)] to-transparent" />
                  <p className="absolute bottom-4 left-5 text-white font-bold text-lg tracking-widest"
                    style={{ fontFamily: 'Rajdhani, sans-serif', textShadow: '0 0 10px rgba(57,255,20,0.5)' }}>
                    {img.label}
                  </p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ FEATURES ═══════════════════════════════════════ */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <FadeUp>
            <div className="text-center mb-14">
              <h2 className="text-4xl md:text-5xl font-black text-white mb-3" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
                Why <span className="glow-purple">STRK SMP?</span>
              </h2>
              <p className="text-gray-500 max-w-xl mx-auto text-sm">
                Carefully crafted features that make every session unforgettable.
              </p>
            </div>
          </FadeUp>
          <div className="grid md:grid-cols-2 gap-5">
            {FEATURES.map((feat, i) => (
              <FadeUp key={feat.title} delay={i * 0.1}>
                <div className="glass-card p-6 group hover:scale-[1.02] transition-all duration-300">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
                      style={{ background: `${feat.color}15`, border: `1px solid ${feat.color}30` }}>
                      {feat.icon}
                    </div>
                    <div>
                      <h3 className="font-bold text-xl mb-2 tracking-wide" style={{ fontFamily: 'Rajdhani, sans-serif', color: feat.color }}>
                        {feat.title}
                      </h3>
                      <p className="text-gray-500 text-sm leading-relaxed">{feat.description}</p>
                    </div>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ CTA BANNER ═════════════════════════════════════ */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <FadeUp>
            <div className="glass-card border-animate p-12 text-center relative overflow-hidden">
              {/* Logo watermark */}
              <div className="absolute inset-0 flex items-center justify-center opacity-[0.04] pointer-events-none">
                <Image src="/logo2.png" alt="" width={400} height={400} className="object-contain" />
              </div>
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_50%,rgba(57,255,20,0.05)_0%,transparent_70%)]" />
              <div className="relative z-10">
                <p className="text-[var(--neon-green)] text-xs font-bold tracking-widest uppercase pixel-text mb-4">Ready to Play?</p>
                <h2 className="text-5xl md:text-6xl font-black text-white mb-6" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
                  Start Your Journey
                </h2>
                <p className="text-gray-400 mb-8 max-w-lg mx-auto">
                  Connect today and join thousands of players building, surviving, and competing on STRK SMP.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button onClick={() => navigator.clipboard.writeText('play.strksmp.net')} className="btn-neon text-base">
                    Copy Server IP
                  </button>
                  <Link href="/store" className="btn-neon btn-neon-purple text-base">
                    View Ranks
                  </Link>
                </div>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

    </Layout>
  );
}
