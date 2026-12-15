import type { APIRoute } from 'astro';

export const GET: APIRoute = () => {
  const robotsTxt = `
User-agent: *
Allow: /
Disallow: /admin/
Disallow: /thank-you/

# AI search crawlers — allow indexing/retrieval (read-only public pages)
User-agent: OAI-SearchBot
Allow: /
Disallow: /admin/
Disallow: /thank-you/

User-agent: GPTBot
Allow: /
Disallow: /admin/
Disallow: /thank-you/

User-agent: ChatGPT-User
Allow: /

User-agent: ClaudeBot
Allow: /
Disallow: /admin/
Disallow: /thank-you/

User-agent: Claude-Web
Allow: /
Disallow: /admin/
Disallow: /thank-you/

User-agent: anthropic-ai
Allow: /
Disallow: /admin/
Disallow: /thank-you/

User-agent: PerplexityBot
Allow: /
Disallow: /admin/
Disallow: /thank-you/

User-agent: Google-Extended
Allow: /
Disallow: /admin/
Disallow: /thank-you/

User-agent: Bingbot
Allow: /
Disallow: /admin/
Disallow: /thank-you/

User-agent: Applebot
Allow: /
Disallow: /admin/
Disallow: /thank-you/

User-agent: CCBot
Allow: /
Disallow: /admin/
Disallow: /thank-you/

# Sitemap
Sitemap: https://carelong.com.cn/sitemap.xml

# LLM discovery files
Allow: /llms.txt
Allow: /llms-full.txt
`.trim();

  return new Response(robotsTxt, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=86400',
    },
  });
};
