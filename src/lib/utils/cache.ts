import { browser } from '$app/environment';
import { invalidateAll } from '$app/navigation';

class CacheManager {
	private cache = new Map<string, { data: unknown; timestamp: number; ttl: number }>();
	private readonly DEFAULT_TTL = 5 * 60 * 1000; // 5 minutes

	set(key: string, data: unknown, ttl = this.DEFAULT_TTL) {
		if (!browser) return;
		
		this.cache.set(key, {
			data,
			timestamp: Date.now(),
			ttl
		});
	}

	get(key: string) {
		if (!browser) return null;
		
		const cached = this.cache.get(key);
		if (!cached) return null;

		if (Date.now() - cached.timestamp > cached.ttl) {
			this.cache.delete(key);
			return null;
		}

		return cached.data;
	}

	invalidate(pattern?: string) {
		if (!browser) return;
		
		if (pattern) {
			// Invalidate keys matching pattern
			for (const key of this.cache.keys()) {
				if (key.includes(pattern)) {
					this.cache.delete(key);
				}
			}
		} else {
			// Clear all cache
			this.cache.clear();
		}
		
		// Also invalidate SvelteKit's internal cache
		invalidateAll();
	}

	clear() {
		if (!browser) return;
		this.cache.clear();
	}
}

export const cacheManager = new CacheManager();

// Enhanced fetch wrapper with caching
export async function cachedFetch(url: string, options: RequestInit & { 
	cacheTTL?: number;
	cacheKey?: string;
	bypassCache?: boolean;
} = {}) {
	const { cacheTTL, cacheKey = url, bypassCache = false, ...fetchOptions } = options;
	
	// Check cache first (only for GET requests)
	if (!bypassCache && (!fetchOptions.method || fetchOptions.method === 'GET')) {
		const cached = cacheManager.get(cacheKey);
		if (cached) {
			return new Response(JSON.stringify(cached), {
				headers: { 'Content-Type': 'application/json' }
			});
		}
	}
	
	try {
		const response = await fetch(url, fetchOptions);
		
		// Cache successful GET responses
		if (response.ok && (!fetchOptions.method || fetchOptions.method === 'GET')) {
			const data = await response.clone().json();
			cacheManager.set(cacheKey, data, cacheTTL);
		}
		
		return response;
	} catch (error) {
		// Return cached data if available on error
		const cached = cacheManager.get(cacheKey);
		if (cached) {
			console.warn('Using stale cache due to fetch error:', error);
			return new Response(JSON.stringify(cached), {
				headers: { 'Content-Type': 'application/json' }
			});
		}
		throw error;
	}
}

// Optimistic updates helper
export function optimisticUpdate<T>(
	currentData: T,
	updateFn: (data: T) => T,
	revertFn?: (data: T) => T
) {
	const optimisticData = updateFn(currentData);
	
	return {
		optimisticData,
		revert: revertFn ? () => revertFn(optimisticData) : () => currentData
	};
}
