<script lang="ts">
	import '../app.css';
	import favicon from '$lib/assets/favicon.svg';
	import NotificationToast from '$lib/components/NotificationToast.svelte';
	import PageTransition from '$lib/components/PageTransition.svelte';
	import { onMount } from 'svelte';
	import { initializeWebSocket } from '$lib/stores/index.js';
	import { initPerformanceMonitoring, performanceMetrics } from '$lib/stores/performance.js';
	import { dev } from '$app/environment';

	let { children } = $props();

	onMount(() => {
		// Initialize performance monitoring
		initPerformanceMonitoring();
		
		// Initialize WebSocket connection for real-time updates
		// Note: This will fail in development, but shows the pattern
		// initializeWebSocket();
		
		// Log performance metrics in development
		if (dev) {
			setTimeout(() => {
				performanceMetrics.subscribe(metrics => {
					if (metrics.firstContentfulPaint) {
						console.log('🎨 First Contentful Paint:', metrics.firstContentfulPaint.toFixed(2) + 'ms');
						console.log('🚀 Framework:', metrics.framework, metrics.version);
					}
					if (metrics.largestContentfulPaint) {
						console.log('🖼️ Largest Contentful Paint:', metrics.largestContentfulPaint.toFixed(2) + 'ms');
					}
				});
			}, 1000);
		}
	});
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<meta name="viewport" content="width=device-width, initial-scale=1" />
</svelte:head>

<!-- Global Notification System -->
<NotificationToast />

<!-- Page Transitions -->
<PageTransition>
	{@render children?.()}
</PageTransition>
