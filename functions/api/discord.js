/**
 * Cloudflare Worker: /api/discord
 * Fetches Discord guild info using Bot Token via REST API.
 * NEVER exposes the token to the frontend.
 *
 * Environment Variables (set in Cloudflare dashboard):
 *   DISCORD_TOKEN - your Discord bot token
 *   GUILD_ID      - your Discord server/guild ID
 */

const CACHE_TTL = 60; // seconds - Discord rate limits are strict

export default {
  async fetch(request, env, ctx) {
    const corsHeaders = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    };

    if (request.method === 'OPTIONS') {
      return new Response(null, { headers: corsHeaders });
    }

    const token = env.DISCORD_TOKEN;
    const guildId = env.GUILD_ID;

    if (!token || !guildId) {
      return new Response(
        JSON.stringify({ error: 'Discord credentials not configured' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // ── Try Cloudflare Cache ──────────────────────────────
    const cacheKey = new Request(`https://cache.strksmp.net/discord/${guildId}`);
    const cache = caches.default;
    const cached = await cache.match(cacheKey);

    if (cached) {
      const response = new Response(cached.body, cached);
      response.headers.set('Access-Control-Allow-Origin', '*');
      response.headers.set('X-Cache', 'HIT');
      return response;
    }

    // ── Fetch from Discord REST API ───────────────────────
    try {
      // with_counts=true returns approximate_member_count and approximate_presence_count
      const discordRes = await fetch(
        `https://discord.com/api/v10/guilds/${guildId}?with_counts=true`,
        {
          headers: {
            Authorization: `Bot ${token}`,
            'Content-Type': 'application/json',
            'User-Agent': 'STRKSMP-Website (https://strksmp.pages.dev/, 1.0)',
          },
        }
      );

      if (!discordRes.ok) {
        const errBody = await discordRes.text();
        throw new Error(`Discord API ${discordRes.status}: ${errBody}`);
      }

      const guild = await discordRes.json();

      // ── Fetch roles (for staff display) ──────────────────
      let roles = [];
      try {
        const rolesRes = await fetch(
          `https://discord.com/api/v10/guilds/${guildId}/roles`,
          {
            headers: {
              Authorization: `Bot ${token}`,
              'User-Agent': 'STRKSMP-Website (https://strksmp.pages.dev/, 1.0)',
            },
          }
        );
        if (rolesRes.ok) roles = await rolesRes.json();
      } catch {
        // roles are optional - don't fail the whole request
      }

      // ── Build safe response (strip sensitive fields) ─────
      const safeData = {
        id: guild.id,
        name: guild.name,
        icon: guild.icon,
        banner: guild.banner,
        description: guild.description,
        approximate_member_count: guild.approximate_member_count,
        approximate_presence_count: guild.approximate_presence_count,
        vanity_url_code: guild.vanity_url_code,
        // Only return role names/colors (no permissions)
        roles: roles
          .filter(r => r.name !== '@everyone')
          .map(r => ({ id: r.id, name: r.name, color: r.color, position: r.position }))
          .sort((a, b) => b.position - a.position)
          .slice(0, 20),
      };

      const response = new Response(JSON.stringify(safeData), {
        headers: {
          ...corsHeaders,
          'Content-Type': 'application/json',
          'Cache-Control': `public, max-age=${CACHE_TTL}`,
          'X-Cache': 'MISS',
        },
      });

      ctx.waitUntil(cache.put(cacheKey, response.clone()));
      return response;

    } catch (err) {
      return new Response(
        JSON.stringify({ error: err.message }),
        {
          status: 502,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }
  },
};
