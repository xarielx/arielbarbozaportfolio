import { defineConfig } from 'astro/config'
import sitemap from '@astrojs/sitemap'

export default defineConfig({
    site: 'https://arielbarboza.com',
    integrations: [sitemap({ lastmod: new Date() })],
})
