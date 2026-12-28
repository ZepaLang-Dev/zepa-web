import { createInertiaApp } from '@inertiajs/vue3'
import { createApp, h } from 'vue'

// Zepa action: web_page("Posts/Index", props, request, frontend, manifest)
createInertiaApp({
  resolve: (name) => {
    const pages = import.meta.glob('./Pages/**/*.vue', { eager: true })
    return pages[`./Pages/${name}.vue`]
  },
  setup({ el, App, props, plugin }) {
    createApp({ render: () => h(App, props) }).use(plugin).mount(el)
  },
})
