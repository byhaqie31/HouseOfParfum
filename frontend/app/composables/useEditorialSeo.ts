export interface SeoBreadcrumb {
  name: string
  path: string
}

export interface SeoFaqItem {
  q: string
  a: string
}

export interface EditorialSeoOptions {
  title: string
  description: string
  path: string
  image?: string
  type?: 'website' | 'article'
  breadcrumbs?: SeoBreadcrumb[]
  faqs?: SeoFaqItem[]
  schemas?: Record<string, unknown>[]
}

/**
 * Sets canonical URL, Open Graph, Twitter cards, robots directives,
 * and JSON-LD structured data (Organization, BreadcrumbList, FAQPage,
 * and page-specific schemas) for SEO, GEO, and AEO readiness.
 */
const SAFE_HOST_RE = /^[a-zA-Z0-9.-]+(:\d{1,5})?$/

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

/**
 * Serializes JSON-LD safely for <script type="application/ld+json"> innerHTML,
 * escaping characters that could prematurely close a <script> tag or break JS parsing.
 */
function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029')
}

export function useEditorialSeo(options: EditorialSeoOptions) {
  const config = useRuntimeConfig()
  const url = useRequestURL()
  const origin = resolveSafeOrigin(String(config.public.siteUrl ?? ''), url)
  const canonical = `${origin}${options.path}`
  const imageUrl = options.image?.startsWith('http')
    ? options.image
    : `${origin}${options.image ?? '/images/perfumes/perfume-3.png'}`

  const jsonLdGraph: Record<string, unknown>[] = [
    {
      '@type': 'Organization',
      '@id': `${origin}/#organization`,
      name: 'House of Parfum',
      url: `${origin}/about`,
      logo: `${origin}/favicon/favicon.svg`,
      email: 'baihaqie@axelnova.tech',
      founder: {
        '@type': 'Person',
        name: 'Baihaqie Yusri',
        url: 'https://baihaqie.com',
      },
      parentOrganization: {
        '@type': 'Organization',
        name: 'Axel Nova Ventures',
        identifier: '202603119899 (CA0420977-U)',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Shah Alam',
          addressCountry: 'MY',
        },
      },
    },
    {
      '@type': 'WebSite',
      '@id': `${origin}/#website`,
      name: 'House of Parfum',
      url: `${origin}/about`,
      publisher: { '@id': `${origin}/#organization` },
      inLanguage: 'en',
    },
  ]

  if (options.breadcrumbs?.length) {
    jsonLdGraph.push({
      '@type': 'BreadcrumbList',
      itemListElement: options.breadcrumbs.map((crumb, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: crumb.name,
        item: `${origin}${crumb.path}`,
      })),
    })
  }

  if (options.faqs?.length) {
    jsonLdGraph.push({
      '@type': 'FAQPage',
      mainEntity: options.faqs.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a,
        },
      })),
    })
  }

  if (options.schemas?.length) {
    jsonLdGraph.push(...options.schemas)
  }

  useHead({
    title: options.title,
    htmlAttrs: { lang: 'en' },
    meta: [
      { name: 'description', content: options.description },
      { name: 'robots', content: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1' },
      { name: 'theme-color', content: '#111112' },
      { property: 'og:site_name', content: 'House of Parfum' },
      { property: 'og:type', content: options.type ?? 'website' },
      { property: 'og:title', content: `${options.title} · House of Parfum` },
      { property: 'og:description', content: options.description },
      { property: 'og:url', content: canonical },
      { property: 'og:image', content: imageUrl },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: `${options.title} · House of Parfum` },
      { name: 'twitter:description', content: options.description },
      { name: 'twitter:image', content: imageUrl },
    ],
    link: [
      { rel: 'canonical', href: canonical },
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Barlow:wght@200;300;400;500;600;700&family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300&family=Shippori+Mincho+B1:wght@400;500;600;700&display=swap',
      },
    ],
    script: [
      {
        key: `jsonld-${options.path}`,
        type: 'application/ld+json',
        innerHTML: serializeJsonLd({
          '@context': 'https://schema.org',
          '@graph': jsonLdGraph,
        }),
      },
    ],
  })
}
