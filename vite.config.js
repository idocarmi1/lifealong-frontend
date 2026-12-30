import { URL } from 'node:url'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// Allow only the configured project, not arbitrary Supabase tenants.
function pagePolicy(url = '') {
  const origin = /^https:\/\/[a-z0-9-]+\.supabase\.co\/?$/.test(url.trim()) ? new URL(url).origin : ''
  return [
    "default-src 'none'",
    "script-src 'self'",
    "style-src 'self'",
    "img-src 'self' data:",
    "media-src blob:",
    "font-src 'self'",
    "connect-src 'self'" + (origin ? ' ' + origin : ''),
    "form-action 'none'",
    "base-uri 'none'",
    "object-src 'none'",
  ].join('; ')
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', 'VITE_SUPABASE_')
  const policy = pagePolicy(env.VITE_SUPABASE_URL)
  return {
    plugins: [
      react(),
      {
        name: 'lifealong-browser-policy',
        apply: 'build',
        transformIndexHtml() {
          return [
            {
              tag: 'meta',
              attrs: { 'http-equiv': 'Content-Security-Policy', content: policy },
              injectTo: 'head-prepend',
            },
          ]
        },
      },
    ],
    // The production host must send these response headers independently.
    preview: {
      headers: {
        'Content-Security-Policy': policy + "; frame-ancestors 'none'",
        'X-Content-Type-Options': 'nosniff',
        'X-Frame-Options': 'DENY',
        'Referrer-Policy': 'no-referrer',
        'Permissions-Policy': 'camera=(), microphone=(self), geolocation=()',
        'Cache-Control': 'no-store',
      },
    },
    build: {
      rolldownOptions: {
        output: {
          codeSplitting: {
            groups: [{ name: 'supabase', test: /node_modules[\\/]@supabase[\\/]/ }],
          },
        },
      },
    },
  }
})
