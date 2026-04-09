import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import Layout from '../components/Layout';
import ServerStatus from '../components/ServerStatus';
import DiscordPanel from '../components/DiscordPanel';
import AnimatedCounter from '../components/AnimatedCounter';
import { ChevronDown, Sword, Shield, Trophy, Zap, Copy } from 'lucide-react';

const DISCORD_URL = 'https://discord.gg/vJuHxN49ej';
const SERVER_IP   = 'strong-cycling.gl.joinmc.link';

/* Reusable scroll-reveal wrapper */
function FadeUp({ children, delay = 0, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-70px' }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const STATS = [
  { label: 'Active Players',   value: 1240, suffix: '+', icon: <Sword  size={18} /> },
  { label: 'Discord Members',  value: 3800, suffix: '+', icon: <Shield size={18} /> },
  { label: 'Days Online',      value: 365,  suffix: '+', icon: <Trophy size={18} /> },
  { label: 'Events Hosted',    value: 84,   suffix: '',  icon: <Zap    size={18} /> },
];

const FEATURES = [
  { title: 'Survival+',  description: 'Enhanced vanilla gameplay with QoL improvements and custom mechanics.',          icon: '⚔️', color: 'var(--neon-green)'  },
  { title: 'Economy',    description: 'Player-driven economy with shops, auctions, and rare resource trading.',          icon: '💎', color: 'var(--neon-purple)' },
  { title: 'Events',     description: 'Weekly tournaments and seasonal challenges with exclusive rewards.',              icon: '🏆', color: '#ffd700'             },
  { title: 'Community',  description: 'Active Discord, friendly staff, and a welcoming environment for all players.',   icon: '🌐', color: '#5865f2'             },
];

export default function Home() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroY       = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const bgScale     = useTransform(scrollYProgress, [0, 1], [1, 1.07]);

  const copyIP = () => navigator.clipboard.writeText(SERVER_IP);

  return (
    <Layout>

      {/* ══════════════════════════════════════════════════
          HERO — full viewport, parallax BG
      ══════════════════════════════════════════════════ */}
      <section ref={heroRef} className="relative min-h-screen w-full flex items-center justify-center overflow-hidden">

        {/* Parallax background */}
        <motion.div style={{ scale: bgScale }} className="absolute inset-0 z-0 will-change-transform">
          <Image
            src="/bg-hero.jpg"
            alt="STRK SMP"
            fill
            priority
            className="object-cover"
            quality={90}
          />
          {/* Layered overlays for depth */}
          <div className="absolute inset-0 bg-[rgba(3,1,8,0.70)]" />
          <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(57,255,20,0.07)_0%,transparent_55%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(135deg,transparent_50%,rgba(191,0,255,0.06)_100%)]" />
          {/* Grid */}
          <div className="absolute inset-0"
            style={{
              backgroundImage: `linear-gradient(rgba(57,255,20,0.03) 1px,transparent 1px),linear-gradient(90deg,rgba(57,255,20,0.03) 1px,transparent 1px)`,
              backgroundSize: '55px 55px',
            }}
          />
          {/* Vignette edges */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_50%,transparent_40%,rgba(3,1,8,0.6)_100%)]" />
        </motion.div>

        {/* Hero content */}
        <motion.div
          style={{ y: heroY, opacity: heroOpacity }}
          className="relative z-10 text-center px-4 sm:px-6 w-full max-w-5xl mx-auto"
        >
          {/* Floating logo */}
          <motion.div
            initial={{ opacity: 0, y: -30, scale: 0.85 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="flex justify-center mb-6"
          >
            <div
              className="relative drop-shadow-[0_0_50px_rgba(57,255,20,0.35)] animate-float"
              style={{ width: 'clamp(140px, 22vw, 220px)', height: 'clamp(140px, 22vw, 220px)' }}
            >
              <Image src="/logo.png" alt="STRK SMP" fill className="object-contain" priority />
            </div>
          </motion.div>

          {/* Live badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, delay: 0.3 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[rgba(57,255,20,0.3)] bg-[rgba(57,255,20,0.06)] mb-6"
          >
            <div className="w-2 h-2 rounded-full bg-[var(--neon-green)] status-online" />
            <span className="text-[var(--neon-green)] text-xs font-bold tracking-widest uppercase pixel-text">
              Server Live — Join Now
            </span>
          </motion.div>

          {/* Tagline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.35 }}
            className="font-black text-white leading-tight mb-3"
            style={{
              fontFamily: 'Rajdhani, sans-serif',
              fontSize: 'clamp(2.4rem, 7vw, 5.5rem)',
            }}
          >
            Build. Survive.{' '}
            <span className="glow-green">Conquer.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="text-gray-400 max-w-xl mx-auto mb-10 leading-relaxed"
            style={{ fontSize: 'clamp(0.95rem, 2vw, 1.15rem)' }}
          >
            The ultimate Minecraft Survival Multiplayer experience.
            Premium gameplay, thriving economy, and a community that&apos;s here to stay.
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="flex flex-col sm:flex-row gap-3 justify-center items-center"
          >
            <button onClick={copyIP} className="btn-neon text-sm sm:text-base w-full sm:w-auto justify-center">
              <Copy size={15} />
              {SERVER_IP}
            </button>
            <a
              href={DISCORD_URL}
              target="_blank"
              rel="noreferrer"
              className="btn-neon btn-discord text-sm sm:text-base w-full sm:w-auto justify-center"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057.1 18.08.11 18.102.128 18.115a19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z"/>
              </svg>
              Join Discord
            </a>
          </motion.div>

          {/* Scroll chevron */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="absolute -bottom-16 left-1/2 -translate-x-1/2"
          >
            <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2.2 }} className="text-gray-600">
              <ChevronDown size={22} />
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* ══════════════════════════════════════════════════
          STATS ROW — tight to hero, no gap
      ══════════════════════════════════════════════════ */}
      <section className="section-gap px-4 sm:px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {STATS.map((stat, i) => (
            <FadeUp key={stat.label} delay={i * 0.07}>
              <div className="glass-card glass-card-hover p-4 sm:p-5 text-center group">
                <div className="text-[var(--neon-green)] flex justify-center mb-2.5 opacity-50 group-hover:opacity-100 transition-opacity">
                  {stat.icon}
                </div>
                <div
                  className="text-2xl sm:text-3xl md:text-4xl font-black glow-green mb-1"
                  style={{ fontFamily: 'Rajdhani, sans-serif' }}
                >
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </div>
                <p className="text-gray-500 text-xs uppercase tracking-widest">{stat.label}</p>
              </div>
            </FadeUp>
          ))}
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          LIVE STATUS (MC + Discord)
      ══════════════════════════════════════════════════ */}
      <section className="section-gap px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <FadeUp>
            <div className="text-center mb-10">
              <h2
                className="font-black text-white mb-2"
                style={{ fontFamily: 'Rajdhani, sans-serif', fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}
              >
                Live <span className="glow-green">Status</span>
              </h2>
              <p className="text-gray-500 text-sm">Real-time server & community data · auto-refreshes every 30s</p>
            </div>
          </FadeUp>

          {/* Equal-height grid */}
          <div className="grid md:grid-cols-2 gap-5 items-stretch">
            <ServerStatus />
            <DiscordPanel />
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          GALLERY
      ══════════════════════════════════════════════════ */}
      <section className="section-gap px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <FadeUp>
            <div className="text-center mb-10">
              <h2
                className="font-black text-white mb-2"
                style={{ fontFamily: 'Rajdhani, sans-serif', fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}
              >
                World <span className="glow-purple">Gallery</span>
              </h2>
              <p className="text-gray-500 text-sm">Moments from our world</p>
            </div>
          </FadeUp>

          <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
            {[
              { src: '/bg-animals.jpg', label: 'Explore & Survive', sub: 'Venture into the wild',    delay: 0    },
              { src: '/bg-house.jpg',   label: 'Build & Thrive',    sub: 'Create your dream base',  delay: 0.1  },
            ].map((img) => (
              <FadeUp key={img.src} delay={img.delay}>
                <div className="relative overflow-hidden rounded-2xl group border border-white/[0.06]"
                  style={{ paddingBottom: '56.25%' /* 16:9 */ }}
                >
                  <Image
                    src={img.src}
                    alt={img.label}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[rgba(3,1,8,0.85)] via-transparent to-transparent" />
                  <div className="absolute bottom-0 left-0 p-5">
                    <p
                      className="text-white font-bold text-xl tracking-widest leading-tight"
                      style={{ fontFamily: 'Rajdhani, sans-serif', textShadow: '0 0 12px rgba(57,255,20,0.45)' }}
                    >
                      {img.label}
                    </p>
                    <p className="text-gray-400 text-xs mt-0.5">{img.sub}</p>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          FEATURES
      ══════════════════════════════════════════════════ */}
      <section className="section-gap px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <FadeUp>
            <div className="text-center mb-12">
              <h2
                className="font-black text-white mb-2"
                style={{ fontFamily: 'Rajdhani, sans-serif', fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}
              >
                Why <span className="glow-purple">STRK SMP?</span>
              </h2>
              <p className="text-gray-500 max-w-md mx-auto text-sm">
                Carefully crafted features that make every session unforgettable.
              </p>
            </div>
          </FadeUp>

          <div className="grid sm:grid-cols-2 gap-4">
            {FEATURES.map((feat, i) => (
              <FadeUp key={feat.title} delay={i * 0.08}>
                <div
                  className="glass-card glass-card-hover p-5 sm:p-6 group"
                  style={{ '--hover-border': feat.color }}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl shrink-0"
                      style={{ background: `${feat.color}15`, border: `1px solid ${feat.color}30` }}
                    >
                      {feat.icon}
                    </div>
                    <div>
                      <h3
                        className="font-bold text-xl mb-1.5 tracking-wide"
                        style={{ fontFamily: 'Rajdhani, sans-serif', color: feat.color }}
                      >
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

      {/* ══════════════════════════════════════════════════
          CTA BANNER
      ══════════════════════════════════════════════════ */}
      <section className="section-gap px-4 sm:px-6 pb-20">
        <div className="max-w-4xl mx-auto">
          <FadeUp>
            <div className="glass-card border-animate p-10 sm:p-14 text-center relative overflow-hidden">
              {/* Watermark */}
              <div className="absolute inset-0 flex items-center justify-center opacity-[0.035] pointer-events-none select-none">
                <Image src="/logo2.png" alt="" width={380} height={380} className="object-contain" />
              </div>
              {/* Glow */}
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_55%_at_50%_50%,rgba(57,255,20,0.055)_0%,transparent_70%)]" />

              <div className="relative z-10">
                <p className="text-[var(--neon-green)] text-xs font-bold tracking-widest uppercase pixel-text mb-4">
                  Ready to Play?
                </p>
                <h2
                  className="font-black text-white mb-5"
                  style={{ fontFamily: 'Rajdhani, sans-serif', fontSize: 'clamp(2.2rem, 6vw, 4rem)' }}
                >
                  Start Your Journey
                </h2>
                <p className="text-gray-400 mb-8 max-w-lg mx-auto text-sm leading-relaxed">
                  Connect today and join thousands of players building, surviving, and competing on STRK SMP.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
                  <button onClick={copyIP} className="btn-neon text-base w-full sm:w-auto justify-center">
                    <Copy size={15} />
                    Copy Server IP
                  </button>
                  <a
                    href={DISCORD_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-neon btn-discord text-base w-full sm:w-auto justify-center"
                  >
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                      <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057.1 18.08.11 18.102.128 18.115a19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z"/>
                    </svg>
                    Join Discord
                  </a>
                  <Link href="/store" className="btn-neon btn-neon-purple text-base w-full sm:w-auto justify-center">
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
