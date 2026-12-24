/** Resolve a path under /public/img against Vite's base (relative for GitHub Pages). */
const BASE = import.meta.env.BASE_URL.endsWith('/') ? import.meta.env.BASE_URL : `${import.meta.env.BASE_URL}/`

export const img = (path: string) => `${BASE}img/${path}`
