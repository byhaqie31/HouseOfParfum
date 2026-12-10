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
export function useEditorialSeo(options: EditorialSeoOptions) {
  const url = useRequestURL()
  const origin = `${url.protocol}//${url.host}`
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
        href: 'https://fonts.googleapis.com/css2?family=Barlow+Semi+Condensed:wght@300;400;500;600;700&family=Barlow:wght@200;300;400;500;600;700&family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300&family=Shippori+Mincho+B1:wght@400;500;600;700&display=swap',
      },
    ],
    script: [
      {
        key: `jsonld-${options.path}`,
        type: 'application/ld+json',
        innerHTML: JSON.stringify({
          '@context': 'https://schema.org',
          '@graph': jsonLdGraph,
        }),
      },
    ],
  })
}
