export default defineEventHandler((event) => {
  const path = event.path || ''

  // Core defensive HTTP response headers for all SSR pages and server routes
  setHeader(event, 'X-Frame-Options', 'DENY')
  setHeader(event, 'X-Content-Type-Options', 'nosniff')
  setHeader(event, 'Referrer-Policy', 'strict-origin-when-cross-origin')
  setHeader(event, 'Permissions-Policy', 'camera=(), microphone=(), geolocation=()')
  setHeader(event, 'Cross-Origin-Opener-Policy', 'same-origin')
  removeResponseHeader(event, 'x-powered-by')

  // Prevent search indexing and shared-proxy caching of private/auth routes
  if (
    path.startsWith('/user')
    || path.startsWith('/admin')
    || path.startsWith('/auth')
  ) {
    setHeader(event, 'X-Robots-Tag', 'noindex, nofollow')
    setHeader(event, 'Cache-Control', 'no-store')
  }
})
