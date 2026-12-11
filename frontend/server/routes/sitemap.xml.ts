const SAFE_HOST_RE = /^[a-zA-Z0-9.-]+(:\d{1,5})?$/

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

function resolveSafeOrigin(configuredSiteUrl: string, requestUrl: URL): string {
  const configured = configuredSiteUrl.trim().replace(/\/+$/, '')
  if (configured) {
    try {
      const parsed = new URL(configured)
      if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
        return parsed.origin
      }
    }
    catch {
      // Fall through to validated request origin
    }
  }
  const protocol = requestUrl.protocol === 'https:' ? 'https:' : 'http:'
  const host = SAFE_HOST_RE.test(requestUrl.host) ? requestUrl.host : 'localhost'
  return `${protocol}//${host}`
}

export default defineEventHandler((event) => {
  const config = useRuntimeConfig(event)
  const url = getRequestURL(event)
  const origin = resolveSafeOrigin(String(config.public.siteUrl ?? ''), url)
  const today = new Date().toISOString().slice(0, 10)

  const routes = [
    { path: '/about', priority: '1.0', changefreq: 'weekly' },
    { path: '/almanac', priority: '0.9', changefreq: 'weekly' },
    { path: '/anatomy', priority: '0.9', changefreq: 'monthly' },
    { path: '/wardrobe', priority: '0.8', changefreq: 'monthly' },
    { path: '/journal', priority: '0.8', changefreq: 'monthly' },
    { path: '/ritual', priority: '0.8', changefreq: 'monthly' },
    { path: '/contact', priority: '0.5', changefreq: 'yearly' },
    { path: '/privacy', priority: '0.3', changefreq: 'yearly' },
    { path: '/terms', priority: '0.3', changefreq: 'yearly' },
    { path: '/cookies', priority: '0.3', changefreq: 'yearly' },
  ]

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...routes.map(
      (r) =>
        `  <url>\n    <loc>${escapeXml(`${origin}${r.path}`)}</loc>\n    <lastmod>${escapeXml(today)}</lastmod>\n    <changefreq>${escapeXml(r.changefreq)}</changefreq>\n    <priority>${escapeXml(r.priority)}</priority>\n  </url>`,
    ),
    '</urlset>',
  ].join('\n')

  setHeader(event, 'Content-Type', 'application/xml; charset=utf-8')
  setHeader(event, 'X-Content-Type-Options', 'nosniff')
  setHeader(event, 'Cache-Control', 'public, max-age=3600')
  return xml
})
