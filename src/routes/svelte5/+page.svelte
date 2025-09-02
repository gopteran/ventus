<script lang="ts">
	import { Monitor, Cpu, Database, Zap, Users, Activity, RefreshCw } from '@lucide/svelte';
	import { onMount } from 'svelte';
	import Navigation from '$lib/components/Navigation.svelte';
	import Svelte5Dashboard from '$lib/components/Svelte5Dashboard.svelte';

	// Svelte 5 state runes for reactive state management
	let counter = $state(0);
	let name = $state('');
	let items = $state(['Server 1', 'Server 2', 'Server 3']);
	let isLoading = $state(false);
	let selectedTab = $state('overview');

	// Svelte 5 derived state (computed values)
	let greeting = $derived(() => {
		return name ? `Hello, ${name}!` : 'Enter your name above';
	});

	let evenNumbers = $derived(() => {
		return Array.from({ length: counter }, (_, i) => i + 1).filter(n => n % 2 === 0);
	});

	let stats = $derived(() => ({
		totalItems: items.length,
		totalCount: counter,
		hasItems: items.length > 0,
		averageLength: items.length > 0 ? items.reduce((sum, item) => sum + item.length, 0) / items.length : 0
	}));

	// Svelte 5 effect rune for side effects
	$effect(() => {
		// This runs whenever counter changes
		if (counter > 0 && counter % 10 === 0) {
			console.log(`Counter reached milestone: ${counter}`);
		}
	});

	// Cleanup effect
	$effect(() => {
		const interval = setInterval(() => {
			// Auto-increment counter every 5 seconds
			if (counter < 100) {
				counter++;
			}
		}, 5000);

		return () => clearInterval(interval);
	});

	// Event handlers with proper Svelte 5 patterns
	const increment = () => {
		counter++;
	};

	const decrement = () => {
		counter = Math.max(0, counter - 1);
	};

	const reset = () => {
		counter = 0;
		name = '';
		items = ['Server 1', 'Server 2', 'Server 3'];
	};

	const addItem = () => {
		const newItem = `Server ${items.length + 1}`;
		items = [...items, newItem];
	};

	const removeItem = (index: number) => {
		items = items.filter((_, i) => i !== index);
	};

	const refresh = async () => {
		isLoading = true;
		await new Promise(resolve => setTimeout(resolve, 1500));
		counter = Math.floor(Math.random() * 50);
		isLoading = false;
	};

	const tabs = [
		{ id: 'overview', label: 'Overview', icon: Monitor },
		{ id: 'performance', label: 'Performance', icon: Activity },
		{ id: 'servers', label: 'Servers', icon: Database },
		{ id: 'users', label: 'Users', icon: Users }
	];
</script>

<svelte:head>
	<title>Svelte 5 Showcase - Ventus</title>
	<meta name="description" content="Demonstrating Svelte 5 runes, reactivity, and modern patterns" />
</svelte:head>

<div class="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100">
	<Navigation />
	
	<main class="pt-24 pb-16">
		<div class="mx-auto max-w-7xl px-6 lg:px-8">
			<!-- Header -->
			<div class="text-center mb-12">
				<h1 class="text-5xl font-bold text-slate-900 mb-4">
					🚀 Svelte 5 Showcase
				</h1>
				<p class="text-xl text-slate-600 max-w-3xl mx-auto">
					Experience the power of Svelte 5 runes, enhanced reactivity, and modern development patterns. 
					This page demonstrates real-time state management, derived values, and side effects.
				</p>
			</div>

			<!-- Tabs -->
			<div class="mb-8">
				<div class="flex justify-center">
					<div class="bg-white/80 backdrop-blur-sm rounded-2xl p-2 shadow-xl border border-slate-200">
						<div class="flex gap-2">
							{#each tabs as tab}
								{@const IconComponent = tab.icon}
								<button
									onclick={() => selectedTab = tab.id}
									class="flex items-center gap-2 px-6 py-3 rounded-xl transition-all duration-300 {selectedTab === tab.id ? 'bg-blue-500 text-white shadow-lg' : 'text-slate-600 hover:bg-slate-100'}"
								>
									<IconComponent class="h-4 w-4" />
									{tab.label}
								</button>
							{/each}
						</div>
					</div>
				</div>
			</div>

			<!-- Content based on selected tab -->
			{#if selectedTab === 'overview'}
				<div class="grid lg:grid-cols-2 gap-8">
					<!-- Counter Demo -->
					<div class="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-slate-200">
						<h3 class="text-2xl font-semibold text-slate-900 mb-6">Reactive Counter</h3>
						
						<div class="text-center mb-6">
							<div class="text-6xl font-bold text-blue-600 mb-4">{counter}</div>
							<p class="text-slate-600">Auto-increments every 5 seconds</p>
						</div>

						<div class="flex justify-center gap-4 mb-6">
							<button onclick={increment} class="px-6 py-3 bg-green-500 hover:bg-green-600 text-white rounded-xl font-semibold transition-colors">
								+1
							</button>
							<button onclick={decrement} class="px-6 py-3 bg-red-500 hover:bg-red-600 text-white rounded-xl font-semibold transition-colors">
								-1
							</button>
							<button onclick={reset} class="px-6 py-3 bg-slate-500 hover:bg-slate-600 text-white rounded-xl font-semibold transition-colors">
								Reset
							</button>
						</div>

						<div class="bg-slate-50 rounded-xl p-4">
							<h4 class="font-semibold text-slate-700 mb-2">Derived Values:</h4>
							<div class="text-sm text-slate-600 space-y-1">
								<div>Even numbers up to {counter}: {evenNumbers.join(', ') || 'None'}</div>
								<div>Total even numbers: {evenNumbers.length}</div>
							</div>
						</div>
					</div>

					<!-- Name Input Demo -->
					<div class="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-slate-200">
						<h3 class="text-2xl font-semibold text-slate-900 mb-6">Reactive Input</h3>
						
						<div class="mb-6">
							<label class="block text-sm font-medium text-slate-700 mb-2">Your Name:</label>
							<input 
								bind:value={name}
								placeholder="Enter your name..."
								class="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
							/>
						</div>

						<div class="text-center">
							<div class="text-2xl font-semibold text-slate-900 mb-4">{greeting}</div>
							<div class="text-sm text-slate-600">
								{#if name}
									Character count: {name.length}
								{:else}
									Start typing to see reactive updates!
								{/if}
							</div>
						</div>
					</div>
				</div>

			{:else if selectedTab === 'performance'}
				<Svelte5Dashboard 
					title="Real-time Performance Metrics"
					showMetrics={true}
					updateInterval={2000}
				/>

			{:else if selectedTab === 'servers'}
				<div class="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-slate-200">
					<div class="flex items-center justify-between mb-6">
						<h3 class="text-2xl font-semibold text-slate-900">Server Management</h3>
						<div class="flex gap-3">
							<button 
								onclick={addItem}
								class="px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg font-semibold transition-colors"
							>
								Add Server
							</button>
							<button 
								onclick={refresh}
								disabled={isLoading}
								class="flex items-center gap-2 px-4 py-2 bg-blue-500 hover:bg-blue-600 disabled:bg-slate-400 text-white rounded-lg font-semibold transition-colors"
							>
								{#if isLoading}
									<div class="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full"></div>
								{:else}
									<RefreshCw class="h-4 w-4" />
								{/if}
								Refresh
							</button>
						</div>
					</div>

					<div class="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
						{#each items as item, index}
							<div class="p-4 bg-slate-50 rounded-xl border border-slate-200 hover:border-slate-300 transition-colors">
								<div class="flex items-center justify-between">
									<span class="font-medium text-slate-900">{item}</span>
									<button 
										onclick={() => removeItem(index)}
										class="text-red-500 hover:text-red-700 font-bold"
									>
										×
									</button>
								</div>
								<div class="text-sm text-slate-600 mt-1">Status: Online</div>
							</div>
						{/each}
					</div>

					<div class="bg-blue-50 rounded-xl p-4">
						<h4 class="font-semibold text-slate-700 mb-2">Statistics:</h4>
						<div class="grid md:grid-cols-2 gap-4 text-sm text-slate-600">
							<div>Total Servers: {stats.totalItems}</div>
							<div>Has Items: {stats.hasItems ? 'Yes' : 'No'}</div>
							<div>Average Name Length: {stats.averageLength.toFixed(1)}</div>
							<div>Counter Value: {stats.totalCount}</div>
						</div>
					</div>
				</div>

			{:else if selectedTab === 'users'}
				<div class="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-slate-200">
					<h3 class="text-2xl font-semibold text-slate-900 mb-6">User Analytics</h3>
					
					<div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
						<div class="text-center p-6 bg-gradient-to-br from-green-50 to-green-100 rounded-xl">
							<Users class="h-8 w-8 text-green-600 mx-auto mb-3" />
							<div class="text-3xl font-bold text-slate-900">{1247 + counter}</div>
							<div class="text-sm text-slate-600">Active Users</div>
						</div>
						
						<div class="text-center p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl">
							<Activity class="h-8 w-8 text-blue-600 mx-auto mb-3" />
							<div class="text-3xl font-bold text-slate-900">{(counter * 2.5).toFixed(0)}</div>
							<div class="text-sm text-slate-600">Sessions</div>
						</div>
						
						<div class="text-center p-6 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl">
							<Zap class="h-8 w-8 text-purple-600 mx-auto mb-3" />
							<div class="text-3xl font-bold text-slate-900">{(counter * 1.8).toFixed(0)}</div>
							<div class="text-sm text-slate-600">Actions/min</div>
						</div>
						
						<div class="text-center p-6 bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl">
							<Cpu class="h-8 w-8 text-orange-600 mx-auto mb-3" />
							<div class="text-3xl font-bold text-slate-900">{((counter % 100) + 50).toFixed(0)}ms</div>
							<div class="text-sm text-slate-600">Avg Response</div>
						</div>
					</div>

					<div class="mt-8 p-6 bg-slate-50 rounded-xl">
						<h4 class="font-semibold text-slate-700 mb-4">Real-time Activity Feed</h4>
						<div class="space-y-2 max-h-32 overflow-y-auto">
							{#each Array.from({ length: Math.min(5, counter) }, (_, i) => i) as i}
								<div class="text-sm text-slate-600 p-2 bg-white rounded border">
									User_{i + 1} performed action at {new Date().toLocaleTimeString()}
								</div>
							{/each}
						</div>
					</div>
				</div>
			{/if}

			<!-- Feature Summary -->
			<div class="mt-12 bg-gradient-to-r from-blue-600 to-purple-700 rounded-2xl p-8 text-white">
				<h3 class="text-2xl font-bold mb-4">🎯 Svelte 5 Features Demonstrated</h3>
				<div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
					<div>
						<h4 class="font-semibold mb-2">$state() Runes</h4>
						<p class="text-blue-100 text-sm">Reactive state management with automatic updates</p>
					</div>
					<div>
						<h4 class="font-semibold mb-2">$derived() Values</h4>
						<p class="text-blue-100 text-sm">Computed values that update automatically</p>
					</div>
					<div>
						<h4 class="font-semibold mb-2">$effect() Side Effects</h4>
						<p class="text-blue-100 text-sm">Lifecycle management and cleanup</p>
					</div>
					<div>
						<h4 class="font-semibold mb-2">$props() Destructuring</h4>
						<p class="text-blue-100 text-sm">Type-safe component properties</p>
					</div>
				</div>
			</div>
		</div>
	</main>
</div>
