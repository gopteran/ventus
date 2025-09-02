import { writable, derived } from 'svelte/store';
import { browser } from '$app/environment';

interface PerformanceMetrics {
	navigationTiming: PerformanceNavigationTiming | null;
	paintTiming: PerformanceEntry[];
	resourceTiming: PerformanceResourceTiming[];
	firstContentfulPaint: number | null;
	largestContentfulPaint: number | null;
	cumulativeLayoutShift: number;
	firstInputDelay: number | null;
	framework: string;
	version: string;
}

export const performanceMetrics = writable<PerformanceMetrics>({
	navigationTiming: null,
	paintTiming: [],
	resourceTiming: [],
	firstContentfulPaint: null,
	largestContentfulPaint: null,
	cumulativeLayoutShift: 0,
	firstInputDelay: null,
	framework: 'Svelte 5',
	version: '5.0.0'
});

// Core Web Vitals monitoring with Svelte 5 enhancements
export const coreWebVitals = derived(performanceMetrics, ($metrics) => ({
	lcp: $metrics.largestContentfulPaint,
	cls: $metrics.cumulativeLayoutShift,
	fid: $metrics.firstInputDelay,
	fcp: $metrics.firstContentfulPaint,
	framework: $metrics.framework,
	version: $metrics.version
}));

// Initialize performance monitoring
export function initPerformanceMonitoring() {
	if (!browser) return;

	// Navigation timing
	if (performance.getEntriesByType) {
		const navTiming = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
		const paintTiming = performance.getEntriesByType('paint');
		const resourceTiming = performance.getEntriesByType('resource') as PerformanceResourceTiming[];

		performanceMetrics.update(metrics => ({
			...metrics,
			navigationTiming: navTiming,
			paintTiming,
			resourceTiming
		}));

		// First Contentful Paint
		const fcp = paintTiming.find(entry => entry.name === 'first-contentful-paint');
		if (fcp) {
			performanceMetrics.update(metrics => ({
				...metrics,
				firstContentfulPaint: fcp.startTime
			}));
		}
	}

	// Largest Contentful Paint
	if ('PerformanceObserver' in window) {
		try {
			const lcpObserver = new PerformanceObserver((list) => {
				const entries = list.getEntries();
				const lastEntry = entries[entries.length - 1];
				performanceMetrics.update(metrics => ({
					...metrics,
					largestContentfulPaint: lastEntry.startTime
				}));
			});
			lcpObserver.observe({ entryTypes: ['largest-contentful-paint'] });

			// Cumulative Layout Shift
			const clsObserver = new PerformanceObserver((list) => {
				for (const entry of list.getEntries()) {
					const layoutShiftEntry = entry as PerformanceEntry & { 
						hadRecentInput?: boolean; 
						value?: number; 
					};
					if (!layoutShiftEntry.hadRecentInput) {
						performanceMetrics.update(metrics => ({
							...metrics,
							cumulativeLayoutShift: metrics.cumulativeLayoutShift + (layoutShiftEntry.value || 0)
						}));
					}
				}
			});
			clsObserver.observe({ entryTypes: ['layout-shift'] });

			// First Input Delay
			const fidObserver = new PerformanceObserver((list) => {
				for (const entry of list.getEntries()) {
					const fidEntry = entry as PerformanceEntry & { processingStart?: number };
					performanceMetrics.update(metrics => ({
						...metrics,
						firstInputDelay: (fidEntry.processingStart || 0) - entry.startTime
					}));
				}
			});
			fidObserver.observe({ entryTypes: ['first-input'] });
		} catch (e) {
			console.warn('Performance monitoring not fully supported:', e);
		}
	}
}

// Helper to get page load time
export function getPageLoadTime(): number | null {
	if (!browser || !performance.timing) return null;
	
	return performance.timing.loadEventEnd - performance.timing.navigationStart;
}

// Helper to get time to interactive
export function getTimeToInteractive(): number | null {
	if (!browser) return null;
	
	const navTiming = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
	if (!navTiming) return null;
	
	return navTiming.domInteractive - navTiming.fetchStart;
}
