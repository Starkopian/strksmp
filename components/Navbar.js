import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Zap } from 'lucide-react';
import Image from 'next/image';

// Updated Discord link throughout
const DISCORD_URL = 'https://discord.gg/vJuHxN49ej';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/community', label: 'Community' },
  { href: '/store', label: 'Store' },
  { href: '/leaderboard', label: 'Leaderboard' },
];

export default function Navbar() {
  const [scrolled, setScrolled]       = useState(false);
  const [mobileOpen, setMobileOpen]   = useState(false);
  const router = useRouter();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => { setMobileOpen(false); }, [router.pathname]);

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'py-1 bg-[rgba(3,1,8,0.96)] backdrop-blur-xl border-b border-[rgba(57,255,20,0.15)] shadow-[0_4px_40px_rgba(0,0,0,0.7)]'
            : 'py-2 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group shrink-0">
            <div className={`relative transition-all duration-500 ${scrolled ? 'w-10 h-10' : 'w-14 h-14'}`}>
              <Image
                src="/logo.png"
                alt="STRK SMP"
                fill
                className="object-contain drop-shadow-[0_0_12px_rgba(57,255,20,0.4)] group-hover:drop-shadow-[0_0_20px_rgba(57,255,20,0.7)] transition-all duration-300"
                priority
              />
            </div>
            <span
              className={`font-bold tracking-widest glow-green transition-all duration-500 hidden sm:block ${scrolled ? 'text-base' : 'text-lg'}`}
              style={{ fontFamily: 'Rajdhani, sans-serif' }}
            >
              STRK <span className="text-white/40 font-normal">SMP</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const active = router.pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative px-4 py-2 font-bold tracking-widest uppercase text-sm transition-all duration-200 rounded
                    ${active ? 'text-[var(--neon-green)]' : 'text-gray-400 hover:text-white'}`}
                  style={{ fontFamily: 'Rajdhani, sans-serif' }}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 bg-[rgba(57,255,20,0.08)] border border-[rgba(57,255,20,0.22)] rounded"
                      transition={{ type: 'spring', bounce: 0.25, duration: 0.45 }}
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </Link>
              );
            })}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a href={DISCORD_URL} target="_blank" rel="noreferrer" className="btn-neon btn-discord text-sm py-2 px-5">
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 shrink-0">
                <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057.1 18.08.11 18.102.128 18.115a19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z"/>
              </svg>
              Join Discord
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden text-[var(--neon-green)] p-2 rounded border border-[rgba(57,255,20,0.2)] hover:bg-[rgba(57,255,20,0.08)] transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.22 }}
            className="fixed top-[60px] left-0 right-0 z-40 bg-[rgba(3,1,8,0.98)] backdrop-blur-xl border-b border-[rgba(57,255,20,0.15)] md:hidden"
          >
            <div className="flex flex-col p-5 gap-1">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`px-4 py-3 rounded text-base font-bold tracking-widest uppercase transition-all duration-200 ${
                    router.pathname === link.href
                      ? 'text-[var(--neon-green)] bg-[rgba(57,255,20,0.08)] border border-[rgba(57,255,20,0.2)]'
                      : 'text-gray-300 hover:text-white hover:bg-white/5'
                  }`}
                  style={{ fontFamily: 'Rajdhani, sans-serif' }}
                >
                  {link.label}
                </Link>
              ))}
              <a
                href={DISCORD_URL}
                target="_blank"
                rel="noreferrer"
                className="btn-discord btn-neon text-center mt-3 justify-center"
                onClick={() => setMobileOpen(false)}
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                  <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057.1 18.08.11 18.102.128 18.115a19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z"/>
                </svg>
                Join Discord
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
