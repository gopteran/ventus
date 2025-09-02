<script lang="ts">
	import { Monitor, Activity, Users, Wind } from '@lucide/svelte';
	import { onMount } from 'svelte';
	import Navigation from '$lib/components/Navigation.svelte';
	import HeroSection from '$lib/components/HeroSection.svelte';
	import Svelte5Dashboard from '$lib/components/Svelte5Dashboard.svelte';
	import { performanceMetrics } from '$lib/stores/performance.js';
	import { dev } from '$app/environment';
	import type { PageData } from './$types.js';

	// Svelte 5 props rune
	let { data }: { data: PageData } = $props();

	// Svelte 5 state runes
	let mounted = $state(false);
	let showPerformance = $state(false);

	onMount(() => {
		mounted = true;
		
		// Show performance metrics in development mode
		if (dev) {
			setTimeout(() => {
				showPerformance = true;
			}, 2000);
		}
	});

	const features = [
		{
			icon: Monitor,
			title: 'Server Management',
			description: 'Intuitive interface for managing servers, services, and infrastructure with real-time monitoring.'
		},
		{
			icon: Activity,
			title: 'Live Updates',
			description: 'Real-time status updates, notifications, and logs from your Gopteran ecosystem.'
		},
		{
			icon: Users,
			title: 'User Administration',
			description: 'Secure user account management with seamless integration to Carina backend and Remora CLI.'
		}
	];
</script>

<svelte:head>
	<title>{data.meta.title}</title>
	<meta name="description" content={data.meta.description} />
</svelte:head>

<div class="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
	<!-- Navigation -->
	<Navigation />

	<!-- Hero Section -->
	<HeroSection />

	<!-- Performance Demo (Development Only) -->
	{#if dev && showPerformance && $performanceMetrics.firstContentfulPaint}
		<div class="fixed bottom-4 right-4 bg-slate-900 text-white p-4 rounded-lg shadow-xl z-50 max-w-sm">
			<h4 class="font-semibold mb-2">🚀 Svelte 5 + SvelteKit Performance</h4>
			<div class="text-sm space-y-1">
				<div>FCP: {$performanceMetrics.firstContentfulPaint.toFixed(0)}ms</div>
				{#if $performanceMetrics.largestContentfulPaint}
					<div>LCP: {$performanceMetrics.largestContentfulPaint.toFixed(0)}ms</div>
				{/if}
				<div class="text-green-400">✓ Svelte 5 Runes</div>
				<div class="text-green-400">✓ SSR Loaded</div>
				<div class="text-green-400">✓ Service Worker Active</div>
			</div>
		</div>
	{/if}

	<!-- Stats Section (Server-Side Rendered) -->
	<section class="py-16 bg-white/30 backdrop-blur-sm">
		<div class="mx-auto max-w-7xl px-6 lg:px-8">
			<div class="grid grid-cols-2 md:grid-cols-4 gap-8">
				<div class="text-center">
					<div class="text-3xl font-bold text-slate-900">{data.stats.totalServers}</div>
					<div class="text-slate-600">Active Servers</div>
				</div>
				<div class="text-center">
					<div class="text-3xl font-bold text-slate-900">{data.stats.activeUsers}</div>
					<div class="text-slate-600">Connected Users</div>
				</div>
				<div class="text-center">
					<div class="text-3xl font-bold text-slate-900">{data.stats.dataProcessed}</div>
					<div class="text-slate-600">Data Processed</div>
				</div>
				<div class="text-center">
					<div class="text-3xl font-bold text-slate-900">{data.stats.uptime}</div>
					<div class="text-slate-600">Uptime</div>
				</div>
			</div>
		</div>
	</section>

	<!-- Features Section -->
	<section id="features" class="py-24 bg-white/50 backdrop-blur-sm">
		<div class="mx-auto max-w-7xl px-6 lg:px-8">
			<div class="text-center mb-16">
				<h2 class="text-4xl font-bold text-slate-900 mb-4">
					The Wind Beneath Gopteran's Wings
				</h2>
				<p class="text-lg text-slate-600 max-w-2xl mx-auto">
					Ventus delivers smooth navigation, real-time updates, and seamless interaction across the entire Gopteran ecosystem.
				</p>
			</div>

			<div class="grid md:grid-cols-3 gap-8 mb-16">
				{#each features as feature, index}
					{@const IconComponent = feature.icon}
					<div class={`group bg-white/80 backdrop-blur-sm p-8 rounded-2xl border border-slate-200/50 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} 
						 style="animation-delay: {index * 200}ms;">
						<div class="bg-blue-100 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-200 transition-colors">
							<!-- Svelte 5: Use dynamic component directly instead of svelte:component -->
							<IconComponent class="h-8 w-8 text-blue-600" />
						</div>
						<h3 class="text-xl font-semibold text-slate-900 mb-3">{feature.title}</h3>
						<p class="text-slate-600 leading-relaxed">{feature.description}</p>
					</div>
				{/each}
			</div>

			<!-- Svelte 5 Showcase -->
			<div class="max-w-4xl mx-auto">
				<div class="text-center mb-8">
					<h3 class="text-2xl font-bold text-slate-900 mb-2">
						🚀 Powered by Svelte 5
					</h3>
					<p class="text-slate-600">
						Experience the latest in reactive UI technology with runes, enhanced performance, and better developer experience.
					</p>
				</div>
				<Svelte5Dashboard />
			</div>
		</div>
	</section>

	<!-- CTA Section -->
	<section class="py-24 bg-gradient-to-r from-blue-600 to-indigo-700">
		<div class="mx-auto max-w-4xl px-6 lg:px-8 text-center">
			<h2 class="text-4xl font-bold text-white mb-6">
				Ready to Take Flight?
			</h2>
			<p class="text-xl text-blue-100 mb-8">
				Experience the power of effortless infrastructure management with Ventus and the Gopteran ecosystem.
			</p>
			<a href="/dashboard" class="bg-white text-blue-600 hover:bg-blue-50 px-8 py-4 rounded-xl text-lg font-semibold transition-all duration-300 hover:scale-105 hover:shadow-xl">
				Launch Dashboard
			</a>
		</div>
	</section>

	<!-- Footer -->
	<footer class="bg-slate-900 text-white py-16">
		<div class="mx-auto max-w-7xl px-6 lg:px-8">
			<div class="flex flex-col md:flex-row justify-between items-center">
				<div class="flex items-center gap-2 mb-4 md:mb-0">
					<Wind class="h-8 w-8 text-blue-400" />
					<span class="text-2xl font-bold">Ventus</span>
				</div>
				<div class="flex gap-6">
					<button class="text-slate-400 hover:text-white transition-colors">Privacy</button>
					<button class="text-slate-400 hover:text-white transition-colors">Terms</button>
					<button class="text-slate-400 hover:text-white transition-colors">Support</button>
				</div>
			</div>
			<div class="border-t border-slate-800 mt-8 pt-8 text-center text-slate-400">
				<p>&copy; 2025 Ventus. Part of the Gopteran ecosystem. The wind beneath your infrastructure's wings.</p>
			</div>
		</div>
	</footer>
</div>
