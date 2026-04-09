import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Layout from '../components/Layout';
import DiscordPanel from '../components/DiscordPanel';

function FadeUp({ children, delay = 0, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const STAFF = [
  { name: 'Striker', role: 'Owner', color: '#ff4444', avatar: '👑', desc: 'Founder & Lead Developer' },
  { name: 'Phantom', role: 'Admin', color: '#ff6b35', avatar: '🔥', desc: 'Server Manager & Event Coordinator' },
  { name: 'NightOwl', role: 'Admin', color: '#ff6b35', avatar: '🦉', desc: 'Community Manager' },
  { name: 'ArcticFox', role: 'Moderator', color: '#5865f2', avatar: '🦊', desc: 'Player Support & Moderation' },
  { name: 'StarDust', role: 'Moderator', color: '#5865f2', avatar: '⭐', desc: 'Builder & Event Helper' },
  { name: 'Cobalt', role: 'Builder', color: '#39ff14', avatar: '🏗️', desc: 'Lead Builder & Spawn Designer' },
];

const SOCIALS = [
  {
    name: 'Discord',
    handle: 'discord.gg/strksmp',
    href: 'https://discord.gg/vJuHxN49ej',
    color: '#5865f2',
    bg: 'rgba(88,101,242,0.1)',
    border: 'rgba(88,101,242,0.3)',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
        <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057.1 18.08.11 18.102.128 18.115a19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z"/>
      </svg>
    ),
    members: '3,800+',
    label: 'Community Members',
  },
  {
    name: 'YouTube',
    handle: '@strksmp',
    href: 'https://youtube.com/@strksmp',
    color: '#ff0000',
    bg: 'rgba(255,0,0,0.08)',
    border: 'rgba(255,0,0,0.25)',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
      </svg>
    ),
    members: '500+',
    label: 'Subscribers',
  },
  {
    name: 'Instagram',
    handle: '@strksmp',
    href: 'https://instagram.com/strksmp',
    color: '#e1306c',
    bg: 'rgba(225,48,108,0.08)',
    border: 'rgba(225,48,108,0.25)',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/>
      </svg>
    ),
    members: '1,200+',
    label: 'Followers',
  },
  {
    name: 'X / Twitter',
    handle: '@strksmp',
    href: 'https://twitter.com/strksmp',
    color: '#ffffff',
    bg: 'rgba(255,255,255,0.05)',
    border: 'rgba(255,255,255,0.15)',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
    ),
    members: '850+',
    label: 'Followers',
  },
];

const ROLE_BADGE = {
  Owner: { color: '#ff4444', bg: 'rgba(255,68,68,0.12)', border: 'rgba(255,68,68,0.3)' },
  Admin: { color: '#ff6b35', bg: 'rgba(255,107,53,0.12)', border: 'rgba(255,107,53,0.3)' },
  Moderator: { color: '#5865f2', bg: 'rgba(88,101,242,0.12)', border: 'rgba(88,101,242,0.3)' },
  Builder: { color: '#39ff14', bg: 'rgba(57,255,20,0.12)', border: 'rgba(57,255,20,0.3)' },
};

export default function Community() {
  return (
    <Layout>
      {/* Page header */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <FadeUp>
            <p className="text-[var(--neon-green)] text-xs font-bold tracking-widest uppercase pixel-text mb-4">
              Our Community
            </p>
            <h1
              className="text-5xl md:text-7xl font-black text-white mb-5"
              style={{ fontFamily: 'Rajdhani, sans-serif' }}
            >
              Connect &amp; <span className="glow-green">Conquer</span>
            </h1>
            <p className="text-gray-400 max-w-xl mx-auto leading-relaxed">
              Join our growing community across Discord, YouTube, Instagram, and more.
              We're more than a Minecraft server — we're a family.
            </p>
          </FadeUp>
        </div>
      </section>

      {/* Discord + Social overview */}
      <section className="px-6 pb-16">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-6 mb-12">
          <DiscordPanel />

          {/* Social links grid */}
          <div className="grid grid-cols-2 gap-4">
            {SOCIALS.map((s, i) => (
              <FadeUp key={s.name} delay={i * 0.07}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="glass-card p-5 flex flex-col gap-3 group hover:scale-[1.03] transition-all duration-300 h-full"
                  style={{ borderColor: s.border }}
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                    style={{ background: s.bg, color: s.color }}
                  >
                    {s.icon}
                  </div>
                  <div>
                    <p className="text-white font-bold text-base" style={{ fontFamily: 'Rajdhani, sans-serif', color: s.color }}>
                      {s.name}
                    </p>
                    <p className="text-gray-600 text-xs">{s.handle}</p>
                  </div>
                  <div className="mt-auto">
                    <p className="font-bold text-lg" style={{ fontFamily: 'Rajdhani, sans-serif', color: s.color }}>{s.members}</p>
                    <p className="text-gray-600 text-xs">{s.label}</p>
                  </div>
                </a>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Staff section */}
      <section className="py-16 px-6 border-t border-white/5">
        <div className="max-w-5xl mx-auto">
          <FadeUp>
            <div className="text-center mb-12">
              <h2
                className="text-4xl md:text-5xl font-black text-white mb-3"
                style={{ fontFamily: 'Rajdhani, sans-serif' }}
              >
                Our <span className="glow-purple">Staff Team</span>
              </h2>
              <p className="text-gray-500 text-sm">The people who make STRK SMP awesome</p>
            </div>
          </FadeUp>

          <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-5">
            {STAFF.map((member, i) => {
              const badge = ROLE_BADGE[member.role] || ROLE_BADGE.Builder;
              return (
                <FadeUp key={member.name} delay={i * 0.07}>
                  <div className="glass-card p-6 text-center group hover:scale-[1.02] transition-all duration-300">
                    {/* Avatar */}
                    <div
                      className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-4 transition-all duration-300 group-hover:scale-110"
                      style={{ background: `${member.color}15`, border: `1px solid ${member.color}30` }}
                    >
                      {member.avatar}
                    </div>

                    {/* Name */}
                    <h3
                      className="text-white font-bold text-xl mb-1"
                      style={{ fontFamily: 'Rajdhani, sans-serif' }}
                    >
                      {member.name}
                    </h3>

                    {/* Role badge */}
                    <span
                      className="inline-block px-3 py-0.5 rounded text-xs font-bold tracking-widest uppercase mb-3"
                      style={{
                        color: badge.color,
                        background: badge.bg,
                        border: `1px solid ${badge.border}`,
                        fontFamily: 'Rajdhani, sans-serif',
                      }}
                    >
                      {member.role}
                    </span>

                    {/* Desc */}
                    <p className="text-gray-500 text-xs">{member.desc}</p>
                  </div>
                </FadeUp>
              );
            })}
          </div>
        </div>
      </section>
    </Layout>
  );
}
