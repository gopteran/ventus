import adapter from '@sveltejs/adapter-auto';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	// Consult https://svelte.dev/docs/kit/integrations
	// for more information about preprocessors
	preprocess: vitePreprocess(),
	
	// Svelte 5 configuration
	compilerOptions: {
		runes: true
	},

	kit: {
		// adapter-auto only supports some environments, see https://svelte.dev/docs/kit/adapter-auto for a list.
		// If your environment is not supported, or you settled on a specific environment, switch out the adapter.
		// See https://svelte.dev/docs/kit/adapters for more information about adapters.
		adapter: adapter(),
		
		// Enhanced service worker configuration
		serviceWorker: {
			register: true,
			files: (filepath) => !/\.DS_Store/.test(filepath)
		},
		
		// Prerender configuration for better performance
		prerender: {
			handleHttpError: ({ path, message }) => {
				// Don't fail build on 404s for dynamic routes
				if (path.startsWith('/api/')) {
					return;
				}
				throw new Error(message);
			}
		},
		
		// CSP configuration - relaxed for development
		csp: {
			mode: 'hash',
			directives: {
				'script-src': ['self', 'unsafe-inline'],
				'style-src': ['self', 'unsafe-inline'],
				'img-src': ['self', 'data:', 'https:'],
				'font-src': ['self', 'data:'],
				'connect-src': ['self', 'ws:', 'wss:']
			}
		}
	}
};

export default config;
