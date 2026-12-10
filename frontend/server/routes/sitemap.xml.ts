export default defineEventHandler((event) => {
  const url = getRequestURL(event)
  const origin = `${url.protocol}//${url.host}`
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
        `  <url>\n    <loc>${origin}${r.path}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${r.changefreq}</changefreq>\n    <priority>${r.priority}</priority>\n  </url>`,
    ),
    '</urlset>',
  ].join('\n')

  setHeader(event, 'Content-Type', 'application/xml; charset=utf-8')
  return xml
})
