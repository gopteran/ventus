<script lang="ts">
	import { Activity, Zap, Users, Server } from '@lucide/svelte';
	import { onMount } from 'svelte';

	// Svelte 5 props with destructuring and typing
	let { 
		title = 'Svelte 5 Powered Dashboard',
		showMetrics = true,
		updateInterval = 5000
	}: {
		title?: string;
		showMetrics?: boolean;
		updateInterval?: number;
	} = $props();

	// Svelte 5 state runes for reactive state
	let cpuUsage = $state(0);
	let memoryUsage = $state(0);
	let activeConnections = $state(0);
	let requestsPerSecond = $state(0);
	let isLoading = $state(true);
	let animationFrame = $state(0);

	// Svelte 5 derived state (computed values)
	let systemHealth = $derived(() => {
		const avgUsage = (cpuUsage + memoryUsage) / 2;
		if (avgUsage < 30) return { status: 'excellent', color: 'green' };
		if (avgUsage < 60) return { status: 'good', color: 'blue' };
		if (avgUsage < 80) return { status: 'warning', color: 'yellow' };
		return { status: 'critical', color: 'red' };
	});

	let performanceScore = $derived(() => {
		return Math.max(0, 100 - ((cpuUsage + memoryUsage) / 2));
	});

	// Svelte 5 effect rune for side effects
	$effect(() => {
		if (!showMetrics) return;

		const interval = setInterval(() => {
			// Simulate realistic system metrics
			cpuUsage = Math.max(0, Math.min(100, cpuUsage + (Math.random() - 0.5) * 10));
			memoryUsage = Math.max(0, Math.min(100, memoryUsage + (Math.random() - 0.5) * 8));
			activeConnections = Math.max(0, activeConnections + Math.floor((Math.random() - 0.5) * 5));
			requestsPerSecond = Math.max(0, Math.floor(Math.random() * 100 + 50));
		}, updateInterval);

		return () => clearInterval(interval);
	});

	// Animation frame effect
	$effect(() => {
		let raf: number;
		
		const animate = () => {
			animationFrame = (animationFrame + 1) % 360;
			raf = requestAnimationFrame(animate);
		};
		
		raf = requestAnimationFrame(animate);
		return () => cancelAnimationFrame(raf);
	});

	onMount(() => {
		// Initialize with some starting values
		cpuUsage = 25 + Math.random() * 30;
		memoryUsage = 30 + Math.random() * 25;
		activeConnections = Math.floor(Math.random() * 50 + 20);
		requestsPerSecond = Math.floor(Math.random() * 50 + 25);
		isLoading = false;
	});

	// Svelte 5 event handlers with better typing
	const refreshMetrics = () => {
		isLoading = true;
		setTimeout(() => {
			cpuUsage = Math.random() * 100;
			memoryUsage = Math.random() * 100;
			activeConnections = Math.floor(Math.random() * 100);
			requestsPerSecond = Math.floor(Math.random() * 200);
			isLoading = false;
		}, 1000);
	};
</script>

<div class="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-slate-200">
	<div class="flex items-center justify-between mb-6">
		<h3 class="text-xl font-semibold text-slate-900">{title}</h3>
		<div class="flex items-center gap-2">
			<div 
				class="w-3 h-3 rounded-full animate-pulse"
				class:bg-green-500={systemHealth.color === 'green'}
				class:bg-blue-500={systemHealth.color === 'blue'}
				class:bg-yellow-500={systemHealth.color === 'yellow'}
				class:bg-red-500={systemHealth.color === 'red'}
			></div>
			<span class="text-sm font-medium text-slate-600 capitalize">
				{systemHealth.status}
			</span>
		</div>
	</div>

	{#if isLoading}
		<div class="flex items-center justify-center h-48">
			<div class="animate-spin w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full"></div>
		</div>
	{:else}
		<div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
			<div class="text-center p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl">
				<Activity class="h-6 w-6 text-blue-600 mx-auto mb-2" />
				<div class="text-2xl font-bold text-slate-900">{cpuUsage.toFixed(1)}%</div>
				<div class="text-sm text-slate-600">CPU Usage</div>
			</div>
			
			<div class="text-center p-4 bg-gradient-to-br from-green-50 to-green-100 rounded-xl">
				<Zap class="h-6 w-6 text-green-600 mx-auto mb-2" />
				<div class="text-2xl font-bold text-slate-900">{memoryUsage.toFixed(1)}%</div>
				<div class="text-sm text-slate-600">Memory</div>
			</div>
			
			<div class="text-center p-4 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl">
				<Users class="h-6 w-6 text-purple-600 mx-auto mb-2" />
				<div class="text-2xl font-bold text-slate-900">{activeConnections}</div>
				<div class="text-sm text-slate-600">Connections</div>
			</div>
			
			<div class="text-center p-4 bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl">
				<Server class="h-6 w-6 text-orange-600 mx-auto mb-2" />
				<div class="text-2xl font-bold text-slate-900">{requestsPerSecond}</div>
				<div class="text-sm text-slate-600">Req/sec</div>
			</div>
		</div>

		<!-- Performance Score with animated progress -->
		<div class="mb-4">
			<div class="flex items-center justify-between mb-2">
				<span class="text-sm font-medium text-slate-700">Performance Score</span>
				<span class="text-sm font-bold text-slate-900">{performanceScore.toFixed(0)}/100</span>
			</div>
			<div class="w-full bg-slate-200 rounded-full h-2">
				<div 
					class="h-2 rounded-full transition-all duration-1000 ease-out"
					class:bg-green-500={performanceScore >= 80}
					class:bg-blue-500={performanceScore >= 60 && performanceScore < 80}
					class:bg-yellow-500={performanceScore >= 40 && performanceScore < 60}
					class:bg-red-500={performanceScore < 40}
					style="width: {performanceScore}%"
				></div>
			</div>
		</div>

		<!-- Svelte 5 showcase badge -->
		<div class="flex items-center justify-between">
			<div class="flex items-center gap-2">
				<div 
					class="w-4 h-4 rounded-full bg-gradient-to-r from-orange-400 to-red-500"
					style="transform: rotate({animationFrame}deg)"
				></div>
				<span class="text-sm font-medium text-slate-700">Powered by Svelte 5 Runes</span>
			</div>
			<button 
				onclick={refreshMetrics}
				class="px-3 py-1 bg-blue-500 hover:bg-blue-600 text-white text-sm rounded-lg transition-colors"
			>
				Refresh
			</button>
		</div>
	{/if}
</div>
