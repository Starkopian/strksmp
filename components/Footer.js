import Link from 'next/link';
import Image from 'next/image';

const DISCORD_URL = 'https://discord.gg/vJuHxN49ej';
const SERVER_IP   = 'strong-cycling.gl.joinmc.link';

const DiscordIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057.1 18.08.11 18.102.128 18.115a19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z"/>
  </svg>
);
const YoutubeIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
  </svg>
);
const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/>
  </svg>
);
const TwitterIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);

const SOCIALS = [
  { icon: <DiscordIcon />,   href: 'https://discord.gg/vJuHxN49ej',      label: 'Discord',    color: '#5865f2' },
  { icon: <YoutubeIcon />,   href: 'https://youtube.com/@strksmp',       label: 'YouTube',    color: '#ff0000' },
  { icon: <InstagramIcon />, href: 'https://instagram.com/strksmp',      label: 'Instagram',  color: '#e1306c' },
  { icon: <TwitterIcon />,   href: 'https://twitter.com/strksmp',        label: 'X / Twitter',color: '#1da1f2' },
];

const NAV_LINKS = [
  { href: '/',            label: 'Home' },
  { href: '/community',   label: 'Community' },
  { href: '/store',       label: 'Store' },
  { href: '/leaderboard', label: 'Leaderboard' },
];

export default function Footer() {
  return (
    <footer className="border-t border-[rgba(57,255,20,0.08)] bg-[rgba(2,0,6,0.95)] backdrop-blur-xl mt-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">

          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-3 mb-4 group w-fit">
              <div className="relative w-11 h-11 drop-shadow-[0_0_8px_rgba(57,255,20,0.4)] group-hover:drop-shadow-[0_0_14px_rgba(57,255,20,0.7)] transition-all">
                <Image src="/logo.png" alt="STRK SMP" fill className="object-contain" />
              </div>
              <span className="font-bold text-xl tracking-widest glow-green" style={{ fontFamily: 'Rajdhani' }}>
                STRK <span className="text-white/40 font-normal">SMP</span>
              </span>
            </Link>
            <p className="text-gray-500 text-sm leading-relaxed mb-5">
              The ultimate Minecraft Survival Multiplayer experience. Build, survive, conquer — together.
            </p>
            {/* Server IP pill */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-black/40 border border-[rgba(57,255,20,0.15)]">
              <div className="w-1.5 h-1.5 rounded-full bg-[var(--neon-green)] status-online" />
              <code className="text-[var(--neon-green)] text-xs pixel-text">{SERVER_IP}</code>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-[var(--neon-green)] font-bold tracking-widest uppercase text-xs mb-5 pixel-text">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-gray-500 hover:text-[var(--neon-green)] transition-colors text-sm flex items-center gap-2 group">
                    <span className="w-1 h-1 rounded-full bg-[var(--neon-green)]/30 group-hover:bg-[var(--neon-green)] transition-colors" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Socials + Discord CTA */}
          <div>
            <h4 className="text-[var(--neon-green)] font-bold tracking-widest uppercase text-xs mb-5 pixel-text">
              Community
            </h4>
            <div className="flex flex-wrap gap-2.5 mb-5">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  title={s.label}
                  className="group w-10 h-10 rounded-lg border border-white/[0.08] flex items-center justify-center text-gray-500 hover:text-white transition-all duration-300 relative overflow-hidden"
                >
                  <span
                    className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{ background: `${s.color}20`, boxShadow: `0 0 12px ${s.color}55` }}
                  />
                  <span className="relative group-hover:scale-110 transition-transform duration-200" style={{ color: 'inherit' }}>
                    {s.icon}
                  </span>
                </a>
              ))}
            </div>
            {/* Discord join CTA */}
            <a
              href={DISCORD_URL}
              target="_blank"
              rel="noreferrer"
              className="btn-neon btn-discord text-sm py-2.5 px-4 w-full justify-center"
            >
              <DiscordIcon />
              Join our Discord
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-white/[0.04] flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-gray-700 text-xs pixel-text order-2 sm:order-1">
            © {new Date().getFullYear()} STRK SMP · Not affiliated with Mojang Studios.
          </p>
          <p className="text-gray-700 text-xs order-1 sm:order-2 flex items-center gap-2">
            Made with <span className="text-[var(--neon-green)]">♥</span> for the community
          </p>
        </div>
      </div>
    </footer>
  );
}
