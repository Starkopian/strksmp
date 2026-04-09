/**
 * Cloudflare Worker: /api/mc-status
 * Proxies Minecraft server status from mcsrvstat.us API.
 * Caches results for 30 seconds to avoid rate limiting.
 *
 * Environment Variables (Cloudflare dashboard):
 *   MC_SERVER_IP - server hostname (default: strong-cycling.gl.joinmc.link)
 */

// !! Updated to correct server IP !!
const DEFAULT_IP = 'strong-cycling.gl.joinmc.link';
const CACHE_TTL  = 30; // seconds

export default {
  async fetch(request, env, ctx) {
    const ip = env.MC_SERVER_IP || DEFAULT_IP;

    const corsHeaders = {
      'Access-Control-Allow-Origin':  '*',
      'Access-Control-Allow-Methods': 'GET, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    };

    if (request.method === 'OPTIONS') {
      return new Response(null, { headers: corsHeaders });
    }

    // Try Cloudflare cache
    const cacheKey = new Request(`https://cache.strksmp.net/mc-status/${ip}`);
    const cache    = caches.default;
    const cached   = await cache.match(cacheKey);

    if (cached) {
      const response = new Response(cached.body, cached);
      response.headers.set('Access-Control-Allow-Origin', '*');
      response.headers.set('X-Cache', 'HIT');
      return response;
    }

    try {
      const upstream = await fetch(`https://api.mcsrvstat.us/2/${ip}`, {
        headers: { 'User-Agent': 'STRK-SMP-Website/2.0' },
        cf: { cacheTtl: CACHE_TTL },
      });
      if (!upstream.ok) throw new Error(`Upstream ${upstream.status}`);

      const data     = await upstream.json();
      const response = new Response(JSON.stringify(data), {
        headers: {
          ...corsHeaders,
          'Content-Type':  'application/json',
          'Cache-Control': `public, max-age=${CACHE_TTL}`,
          'X-Cache':       'MISS',
        },
      });

      ctx.waitUntil(cache.put(cacheKey, response.clone()));
      return response;
    } catch (err) {
      return new Response(
        JSON.stringify({ online: false, error: err.message }),
        { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }
  },
};
