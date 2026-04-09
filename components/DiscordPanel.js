import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Users, Circle, Hash, ExternalLink } from 'lucide-react';

// !! Updated Discord invite link !!
const DISCORD_URL = 'https://discord.gg/vJuHxN49ej';

const DiscordIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 shrink-0">
    <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057.1 18.08.11 18.102.128 18.115a19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z"/>
  </svg>
);

export default function DiscordPanel() {
  const [data,    setData]    = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/discord')
      .then(r => r.json())
      .then(d  => { setData(d); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  const memberCount = data?.approximate_member_count  ?? 0;
  const onlineCount = data?.approximate_presence_count ?? 0;
  const name        = data?.name ?? 'STRK SMP';
  const iconUrl     = data?.icon
    ? `https://cdn.discordapp.com/icons/${data.id}/${data.icon}.png?size=128`
    : null;

  // Prefer vanity URL if available, else fall back to our known invite
  const inviteUrl = data?.vanity_url_code
    ? `https://discord.gg/${data.vanity_url_code}`
    : DISCORD_URL;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="glass-card p-6 md:p-7 h-full"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2.5">
          <span className="text-[#5865f2]"><DiscordIcon /></span>
          <h3 className="text-[#5865f2] font-bold tracking-widest uppercase text-sm pixel-text">
            Discord Server
          </h3>
        </div>
        {/* Live online indicator */}
        {!loading && onlineCount > 0 && (
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-green-400 status-online" />
            <span className="text-green-400 text-xs pixel-text">{onlineCount} online</span>
          </div>
        )}
      </div>

      {loading ? (
        <DiscordSkeleton />
      ) : (
        <div className="space-y-5">

          {/* Server info row */}
          <div className="flex items-center gap-4">
            {iconUrl ? (
              <img src={iconUrl} alt={name} className="w-14 h-14 rounded-2xl border border-[#5865f2]/30 shrink-0" />
            ) : (
              <div className="w-14 h-14 rounded-2xl bg-[#5865f2]/20 border border-[#5865f2]/30 flex items-center justify-center text-[#5865f2] shrink-0">
                <Hash size={24} />
              </div>
            )}
            <div className="min-w-0">
              <p className="text-white font-bold text-xl truncate" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
                {name}
              </p>
              <p className="text-gray-500 text-xs">Official Community Server</p>
            </div>
          </div>

          {/* Stats grid */}
          <div className="grid grid-cols-2 gap-3">
            <StatBox
              icon={<Circle size={8} className="fill-gray-400 text-gray-400" />}
              label="Members"
              value={memberCount > 0 ? memberCount.toLocaleString() : '—'}
              valueClass="text-white"
            />
            <StatBox
              icon={<Circle size={8} className="fill-green-400 text-green-400" />}
              label="Online Now"
              value={onlineCount > 0 ? onlineCount.toLocaleString() : '—'}
              valueClass="text-green-400"
            />
          </div>

          {/* Join button */}
          <a
            href={inviteUrl}
            target="_blank"
            rel="noreferrer"
            className="btn-neon btn-discord w-full justify-center text-sm"
          >
            <DiscordIcon />
            Join Community
            <ExternalLink size={13} className="opacity-70" />
          </a>

          {/* Roles preview if available */}
          {data?.roles?.length > 0 && (
            <div className="flex flex-wrap gap-1.5 border-t border-white/[0.06] pt-4">
              {data.roles.slice(0, 6).map(role => (
                <span
                  key={role.id}
                  className="text-xs px-2 py-0.5 rounded-full border"
                  style={{
                    color:        role.color ? `#${role.color.toString(16).padStart(6, '0')}` : '#888',
                    borderColor:  role.color ? `#${role.color.toString(16).padStart(6, '0')}44` : '#333',
                    background:   role.color ? `#${role.color.toString(16).padStart(6, '0')}11` : 'transparent',
                    fontFamily: 'Rajdhani, sans-serif',
                  }}
                >
                  {role.name}
                </span>
              ))}
            </div>
          )}
        </div>
      )}
    </motion.div>
  );
}

function StatBox({ icon, label, value, valueClass }) {
  return (
    <div className="bg-black/35 border border-white/[0.06] rounded-lg p-3 text-center">
      <div className="flex items-center justify-center gap-1.5 mb-1.5">
        {icon}
        <span className="text-gray-500 text-xs uppercase tracking-widest" style={{ fontFamily: 'Rajdhani' }}>
          {label}
        </span>
      </div>
      <p className={`font-bold text-2xl ${valueClass}`} style={{ fontFamily: 'Rajdhani, sans-serif' }}>
        {value}
      </p>
    </div>
  );
}

function DiscordSkeleton() {
  return (
    <div className="space-y-4 animate-pulse">
      <div className="flex items-center gap-4">
        <div className="w-14 h-14 rounded-2xl bg-white/[0.05] shrink-0" />
        <div className="space-y-2 flex-1">
          <div className="h-4 bg-white/[0.05] rounded w-3/4" />
          <div className="h-3 bg-white/[0.05] rounded w-1/2" />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div className="h-20 bg-white/[0.05] rounded-lg" />
        <div className="h-20 bg-white/[0.05] rounded-lg" />
      </div>
      <div className="h-12 bg-white/[0.05] rounded-lg" />
    </div>
  );
}
