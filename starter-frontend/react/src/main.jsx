import { createInertiaApp } from '@inertiajs/react'
import { createRoot } from 'react-dom/client'

// Zepa action: web_page("Posts/Index", props, request, frontend, manifest)
// First visit hydrates from the shell's data-page JSON; later visits
// are X-Inertia JSON handled by the adapter - no client router needed.
createInertiaApp({
  resolve: (name) => {
    const pages = import.meta.glob('./Pages/**/*.jsx', { eager: true })
    return pages[`./Pages/${name}.jsx`]
  },
  setup({ el, App, props }) {
    createRoot(el).render(<App {...props} />)
  },
})
