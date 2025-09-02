import type { LayoutLoad } from './$types';
import { cacheManager } from '$lib/utils/cache.js';

export const load: LayoutLoad = async ({ url, fetch }) => {
	// Preload critical data for better performance
	const promises: Promise<unknown>[] = [];
	
	// Preload dashboard data if we're heading there
	if (url.pathname === '/dashboard' || url.pathname.startsWith('/dashboard')) {
		promises.push(
			fetch('/api/servers').then(r => r.json()).catch(() => null)
		);
	}
	
	// Wait for critical data with timeout
	const criticalData = await Promise.allSettled(
		promises.map(p => Promise.race([
			p,
			new Promise((_, reject) => setTimeout(() => reject(new Error('Timeout')), 2000))
		]))
	);
	
	return {
		preloadedData: criticalData.map(result => 
			result.status === 'fulfilled' ? result.value : null
		),
		// Expose cache manager for client-side use
		cache: {
			invalidate: (pattern?: string) => cacheManager.invalidate(pattern),
			clear: () => cacheManager.clear()
		}
	};
};
