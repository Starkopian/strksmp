/**
 * Cloudflare Worker: /api/mc-status
 * Proxies Minecraft server status from mcsrvstat.us API.
 * Caches results for 30 seconds to avoid rate limiting.
 *
 * Environment Variables (set in Cloudflare dashboard):
 *   MC_SERVER_IP - e.g. "play.strksmp.net"
 */

const SERVER_IP = 'play.strksmp.net'; // fallback if env var not set
const CACHE_TTL = 30; // seconds

export default {
  async fetch(request, env, ctx) {
    const ip = env.MC_SERVER_IP || SERVER_IP;

    // ── CORS headers ──────────────────────────────────────
    const corsHeaders = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    };

    if (request.method === 'OPTIONS') {
      return new Response(null, { headers: corsHeaders });
    }

    // ── Try Cloudflare Cache ──────────────────────────────
    const cacheKey = new Request(`https://cache.strksmp.net/mc-status/${ip}`);
    const cache = caches.default;
    let cached = await cache.match(cacheKey);

    if (cached) {
      // Return cached response with CORS headers
      const response = new Response(cached.body, cached);
      response.headers.set('Access-Control-Allow-Origin', '*');
      response.headers.set('X-Cache', 'HIT');
      return response;
    }

    // ── Fetch from upstream API ───────────────────────────
    try {
      const upstream = await fetch(`https://api.mcsrvstat.us/2/${ip}`, {
        headers: { 'User-Agent': 'STRK-SMP-Website/1.0' },
        cf: { cacheTtl: CACHE_TTL },
      });

      if (!upstream.ok) {
        throw new Error(`Upstream returned ${upstream.status}`);
      }

      const data = await upstream.json();

      const response = new Response(JSON.stringify(data), {
        headers: {
          ...corsHeaders,
          'Content-Type': 'application/json',
          'Cache-Control': `public, max-age=${CACHE_TTL}`,
          'X-Cache': 'MISS',
        },
      });

      // Store in cache
      ctx.waitUntil(cache.put(cacheKey, response.clone()));

      return response;
    } catch (err) {
      // Return offline status on error
      return new Response(
        JSON.stringify({ online: false, error: err.message }),
        {
          status: 200, // return 200 so frontend can handle gracefully
          headers: {
            ...corsHeaders,
            'Content-Type': 'application/json',
          },
        }
      );
    }
  },
};
