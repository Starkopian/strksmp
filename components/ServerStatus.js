import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Copy, Check, Users, RefreshCw, Server, Wifi, WifiOff } from 'lucide-react';

// !! Updated to the real server IP !!
const SERVER_IP = 'strong-cycling.gl.joinmc.link:25565';
const MC_API    = `https://api.mcsrvstat.us/2/${SERVER_IP}`;

export default function ServerStatus() {
  const [status,      setStatus]      = useState(null);
  const [loading,     setLoading]     = useState(true);
  const [error,       setError]       = useState(null);
  const [copied,      setCopied]      = useState(false);
  const [lastUpdated, setLastUpdated] = useState(null);
  const [refreshing,  setRefreshing]  = useState(false);

  const fetchStatus = useCallback(async (isRefresh = false) => {
    if (isRefresh) setRefreshing(true);
    try {
      // Try Cloudflare Worker proxy first (handles caching + CORS)
      let data;
      try {
        const res = await fetch('/api/mc-status');
        if (!res.ok) throw new Error('proxy-failed');
        data = await res.json();
      } catch {
        // Direct API fallback — mcsrvstat.us supports CORS
        const res = await fetch(MC_API);
        if (!res.ok) throw new Error('api-failed');
        data = await res.json();
      }
      setStatus(data);
      setError(null);
      setLastUpdated(new Date());
    } catch (err) {
      setError('Could not reach status API');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchStatus();
    // Auto-refresh every 30 s
    const interval = setInterval(() => fetchStatus(true), 30_000);
    return () => clearInterval(interval);
  }, [fetchStatus]);

  const copyIP = async () => {
    await navigator.clipboard.writeText(SERVER_IP);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const online      = status?.online   ?? false;
  const playerCount = status?.players?.online ?? 0;
  const maxPlayers  = status?.players?.max    ?? 0;
  const motd        = status?.motd?.clean?.[0] ?? 'Welcome to STRK SMP!';
  const version     = status?.version ?? '—';
  const pct         = maxPlayers > 0 ? Math.min((playerCount / maxPlayers) * 100, 100) : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="glass-card p-6 md:p-7 relative overflow-hidden scan-line h-full"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2.5">
          <Server size={16} className="text-[var(--neon-green)] shrink-0" />
          <h3 className="text-[var(--neon-green)] font-bold tracking-widest uppercase text-sm pixel-text">
            Minecraft Server
          </h3>
        </div>
        <div className="flex items-center gap-2">
          {lastUpdated && (
            <span className="text-gray-600 text-xs pixel-text hidden sm:block">
              {lastUpdated.toLocaleTimeString()}
            </span>
          )}
          <button
            onClick={() => fetchStatus(true)}
            disabled={refreshing}
            className="text-gray-500 hover:text-[var(--neon-green)] transition-colors p-1.5 rounded hover:bg-[rgba(57,255,20,0.08)]"
            title="Refresh"
          >
            <RefreshCw size={13} className={refreshing ? 'animate-spin' : ''} />
          </button>
        </div>
      </div>

      {loading ? (
        <StatusSkeleton />
      ) : error ? (
        <div className="text-red-400 text-sm text-center py-6 pixel-text">{error}</div>
      ) : (
        <div className="space-y-4">

          {/* Online / Offline badge */}
          <div className="flex items-center gap-3">
            <div className="relative flex items-center justify-center w-5 h-5 shrink-0">
              <div className={`w-3 h-3 rounded-full ${online ? 'bg-[var(--neon-green)] status-online' : 'bg-red-500 status-offline'}`} />
              {online && (
                <div className="absolute w-3 h-3 rounded-full bg-[var(--neon-green)] opacity-25 animate-ping" />
              )}
            </div>
            <span
              className={`font-bold text-xl tracking-widest uppercase ${online ? 'glow-green' : 'text-red-400'}`}
              style={{ fontFamily: 'Rajdhani, sans-serif' }}
            >
              {online ? 'Online' : 'Offline'}
            </span>
            {online && (
              <span className="text-gray-500 text-xs pixel-text ml-auto shrink-0">v{version}</span>
            )}
          </div>

          {/* Server IP copy row */}
          <div className="flex items-center gap-3 bg-black/40 border border-white/[0.07] rounded-lg p-3">
            <Wifi size={14} className="text-[var(--neon-green)] shrink-0" />
            <code className="text-white font-mono text-sm flex-1 truncate min-w-0">
              {SERVER_IP}
            </code>
            <button
              onClick={copyIP}
              className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded border transition-all duration-300 font-bold tracking-wider shrink-0"
              style={{
                fontFamily: 'Rajdhani, sans-serif',
                color:        copied ? '#39ff14' : 'rgba(255,255,255,0.45)',
                borderColor:  copied ? 'rgba(57,255,20,0.4)'   : 'rgba(255,255,255,0.1)',
                background:   copied ? 'rgba(57,255,20,0.08)'  : 'transparent',
              }}
            >
              <AnimatePresence mode="wait">
                {copied ? (
                  <motion.span key="check" initial={{scale:0.5}} animate={{scale:1}} exit={{scale:0.5}} className="flex items-center gap-1">
                    <Check size={12} /> Copied!
                  </motion.span>
                ) : (
                  <motion.span key="copy" className="flex items-center gap-1">
                    <Copy size={12} /> Copy IP
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>

          {/* Player count */}
          {online && (
            <>
              <div className="flex items-center gap-2.5">
                <Users size={15} className="text-[var(--neon-green)] shrink-0" />
                <span className="text-gray-300 text-sm">Players Online</span>
                <div className="ml-auto flex items-end gap-1 shrink-0">
                  <span className="text-[var(--neon-green)] font-bold text-2xl leading-none" style={{ fontFamily: 'Rajdhani' }}>
                    {playerCount}
                  </span>
                  <span className="text-gray-600 text-sm mb-0.5">/ {maxPlayers}</span>
                </div>
              </div>

              {/* Player bar */}
              {maxPlayers > 0 && (
                <div className="w-full h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${pct}%` }}
                    transition={{ duration: 1, ease: 'easeOut', delay: 0.3 }}
                    className="h-full rounded-full progress-shimmer"
                  />
                </div>
              )}
            </>
          )}

          {/* MOTD */}
          {motd && (
            <p className="text-gray-500 text-xs pixel-text truncate border-t border-white/[0.06] pt-3.5">
              ✦ {motd}
            </p>
          )}
        </div>
      )}
    </motion.div>
  );
}

function StatusSkeleton() {
  return (
    <div className="space-y-4 animate-pulse">
      {[70, 100, 60, 40].map((w, i) => (
        <div key={i} className="h-4 bg-white/[0.05] rounded" style={{ width: `${w}%` }} />
      ))}
    </div>
  );
}
