import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import Image from 'next/image';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/community', label: 'Community' },
  { href: '/store', label: 'Store' },
  { href: '/leaderboard', label: 'Leaderboard' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'py-1 bg-[rgba(3,1,8,0.95)] backdrop-blur-xl border-b border-[rgba(57,255,20,0.15)] shadow-[0_4px_30px_rgba(0,0,0,0.6)]'
            : 'py-3 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo — uses uploaded image */}
          <Link href="/" className="flex items-center group">
            <div className={`relative transition-all duration-500 ${scrolled ? 'w-12 h-12' : 'w-16 h-16'}`}>
              <Image
                src="/logo.png"
                alt="STRK SMP"
                fill
                className="object-contain drop-shadow-[0_0_12px_rgba(57,255,20,0.4)] group-hover:drop-shadow-[0_0_20px_rgba(57,255,20,0.7)] transition-all duration-300"
                priority
              />
            </div>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const active = router.pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative px-5 py-2 font-bold tracking-widest uppercase text-sm transition-all duration-300 rounded
                    ${active ? 'text-[var(--neon-green)]' : 'text-gray-400 hover:text-white'}`}
                  style={{ fontFamily: 'Rajdhani, sans-serif' }}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 bg-[rgba(57,255,20,0.08)] border border-[rgba(57,255,20,0.25)] rounded"
                      transition={{ type: 'spring', bounce: 0.3, duration: 0.5 }}
                    />
                  )}
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="https://discord.gg/strksmp"
              target="_blank"
              rel="noreferrer"
              className="btn-neon btn-neon-purple text-sm py-2 px-5"
            >
              Join Discord
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden text-[var(--neon-green)] p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed top-[68px] left-0 right-0 z-40 bg-[rgba(3,1,8,0.97)] backdrop-blur-xl border-b border-[rgba(57,255,20,0.15)] md:hidden"
          >
            <div className="flex flex-col p-6 gap-2">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`px-4 py-3 rounded text-base font-bold tracking-widest uppercase transition-all duration-200 ${
                    router.pathname === link.href
                      ? 'text-[var(--neon-green)] bg-[rgba(57,255,20,0.08)]'
                      : 'text-gray-300 hover:text-white hover:bg-white/5'
                  }`}
                  style={{ fontFamily: 'Rajdhani, sans-serif' }}
                >
                  {link.label}
                </Link>
              ))}
              <a
                href="https://discord.gg/strksmp"
                target="_blank"
                rel="noreferrer"
                className="btn-neon btn-neon-purple text-center mt-2"
              >
                Join Discord
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
