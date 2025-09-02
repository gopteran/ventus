<script lang="ts">
	import { onMount, onDestroy } from 'svelte';
	import { page } from '$app/stores';
	import { invalidateAll } from '$app/navigation';
	import { systemStatus, notifications, addNotification, generateMockData } from '$lib/stores/index.js';
	import { Monitor, Users, Activity, Zap, Server, AlertTriangle, RefreshCw } from '@lucide/svelte';
	import type { PageData } from './$types';

	// Svelte 5 props
	let { data }: { data: PageData } = $props();

	let refreshInterval: number;
	let mounted = $state(false);
	let isRefreshing = $state(false);

	// Svelte 5: Use $effect() instead of $: reactive statements
	$effect(() => {
		if (data.servers && mounted) {
			systemStatus.set({
				servers: data.servers.servers || [],
				uptime: 0,
				activeUsers: data.servers.activeUsers || 0,
				lastUpdate: new Date(),
				isConnected: true
			});
		}
	});

	onMount(() => {
		mounted = true;
		
		if (data.error) {
			addNotification('error', data.error);
		} else if (data.initialLoad) {
			addNotification('success', 'Dashboard loaded successfully');
		}

		// Refresh data every 5 seconds using SvelteKit's invalidation
		refreshInterval = setInterval(async () => {
			try {
				// This invalidates the load function and triggers a re-fetch
				await invalidateAll();
			} catch (error) {
				console.error('Failed to refresh data:', error);
				addNotification('warning', 'Failed to refresh dashboard data');
			}
		}, 5000);
	});

	onDestroy(() => {
		if (refreshInterval) {
			clearInterval(refreshInterval);
		}
	});

	async function manualRefresh() {
		if (isRefreshing) return;
		
		isRefreshing = true;
		try {
			await invalidateAll();
			addNotification('success', 'Dashboard refreshed');
		} catch (error) {
			addNotification('error', 'Failed to refresh dashboard');
		} finally {
			isRefreshing = false;
		}
	}

	async function restartServer(serverId: string) {
		try {
			const response = await fetch('/api/servers', {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json'
				},
				body: JSON.stringify({
					action: 'restart_server',
					serverId
				})
			});

			const result = await response.json();
			
			if (result.success) {
				addNotification('success', result.message);
				// Invalidate to refresh the server status
				await invalidateAll();
			} else {
				addNotification('error', result.message);
			}
		} catch (error) {
			addNotification('error', 'Failed to restart server');
		}
	}

	function getStatusColor(status: string) {
		switch (status) {
			case 'online': return 'text-green-600 bg-green-100';
			case 'offline': return 'text-red-600 bg-red-100';
			case 'maintenance': return 'text-yellow-600 bg-yellow-100';
			default: return 'text-gray-600 bg-gray-100';
		}
	}

	function formatUptime(seconds: number) {
		const days = Math.floor(seconds / 86400);
		const hours = Math.floor((seconds % 86400) / 3600);
		const minutes = Math.floor((seconds % 3600) / 60);
		
		if (days > 0) return `${days}d ${hours}h`;
		if (hours > 0) return `${hours}h ${minutes}m`;
		return `${minutes}m`;
	}
</script>

<svelte:head>
	<title>Dashboard - Ventus</title>
</svelte:head>

<div class="min-h-screen bg-gray-50">
	<!-- Header -->
	<div class="bg-white shadow-sm border-b">
		<div class="mx-auto max-w-7xl px-6 lg:px-8 py-4">
			<div class="flex items-center justify-between">
				<div>
					<h1 class="text-2xl font-bold text-gray-900">Gopteran Dashboard</h1>
					<p class="text-gray-600">Monitor your infrastructure in real-time</p>
				</div>
				<div class="flex items-center gap-4">
					<button 
						onclick={manualRefresh}
						disabled={isRefreshing}
						class="flex items-center gap-2 px-3 py-1 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors disabled:opacity-50"
					>
						<RefreshCw class={`h-4 w-4 ${isRefreshing ? 'animate-spin' : ''}`} />
						Refresh
					</button>
					<div class="flex items-center gap-2 text-sm">
						<div class={`flex items-center gap-1 px-3 py-1 rounded-full ${$systemStatus.isConnected ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
							<div class={`w-2 h-2 rounded-full ${$systemStatus.isConnected ? 'bg-green-500' : 'bg-red-500'}`}></div>
							{$systemStatus.isConnected ? 'Connected' : 'Disconnected'}
						</div>
						<span class="text-gray-500">
							Last updated: {$systemStatus.lastUpdate.toLocaleTimeString()}
						</span>
					</div>
				</div>
			</div>
		</div>
	</div>

	<div class="mx-auto max-w-7xl px-6 lg:px-8 py-8">
		<!-- Stats Grid -->
		<div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
			<div class="bg-white rounded-xl p-6 shadow-sm border">
				<div class="flex items-center justify-between">
					<div>
						<p class="text-sm font-medium text-gray-600">Total Servers</p>
						<p class="text-3xl font-bold text-gray-900">{$systemStatus.servers.length}</p>
					</div>
					<Server class="h-12 w-12 text-blue-600" />
				</div>
			</div>

			<div class="bg-white rounded-xl p-6 shadow-sm border">
				<div class="flex items-center justify-between">
					<div>
						<p class="text-sm font-medium text-gray-600">Active Users</p>
						<p class="text-3xl font-bold text-gray-900">{$systemStatus.activeUsers}</p>
					</div>
					<Users class="h-12 w-12 text-green-600" />
				</div>
			</div>

			<div class="bg-white rounded-xl p-6 shadow-sm border">
				<div class="flex items-center justify-between">
					<div>
						<p class="text-sm font-medium text-gray-600">Online Servers</p>
						<p class="text-3xl font-bold text-gray-900">
							{$systemStatus.servers.filter(s => s.status === 'online').length}
						</p>
					</div>
					<Activity class="h-12 w-12 text-emerald-600" />
				</div>
			</div>

			<div class="bg-white rounded-xl p-6 shadow-sm border">
				<div class="flex items-center justify-between">
					<div>
						<p class="text-sm font-medium text-gray-600">System Uptime</p>
						<p class="text-3xl font-bold text-gray-900">99.9%</p>
					</div>
					<Zap class="h-12 w-12 text-purple-600" />
				</div>
			</div>
		</div>

		<!-- Servers Grid -->
		<div class="bg-white rounded-xl shadow-sm border overflow-hidden">
			<div class="px-6 py-4 border-b bg-gray-50">
				<h2 class="text-lg font-semibold text-gray-900">Server Status</h2>
			</div>
			
			<div class="divide-y divide-gray-200">
				{#each $systemStatus.servers as server (server.id)}
					<div class="px-6 py-4 hover:bg-gray-50 transition-colors">
						<div class="flex items-center justify-between">
							<div class="flex items-center space-x-4">
								<div class="flex-shrink-0">
									<Monitor class="h-8 w-8 text-gray-400" />
								</div>
								<div>
									<div class="flex items-center gap-2">
										<h3 class="text-lg font-medium text-gray-900">{server.name}</h3>
										<span class={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(server.status)}`}>
											{server.status}
										</span>
									</div>
									<p class="text-sm text-gray-500">ID: {server.id} • {server.location || 'Unknown location'}</p>
								</div>
							</div>

							<div class="flex items-center space-x-6">
								<div class="text-center">
									<div class="text-sm font-medium text-gray-900">{server.cpu.toFixed(1)}%</div>
									<div class="text-xs text-gray-500">CPU</div>
								</div>
								<div class="text-center">
									<div class="text-sm font-medium text-gray-900">{server.memory.toFixed(1)}%</div>
									<div class="text-xs text-gray-500">Memory</div>
								</div>
								<div class="text-center">
									<div class="text-sm font-medium text-gray-900">{formatUptime(server.uptime || 0)}</div>
									<div class="text-xs text-gray-500">Uptime</div>
								</div>
								<button 
									class="px-3 py-1 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors disabled:opacity-50"
									onclick={() => restartServer(server.id)}
									disabled={server.status !== 'online'}
								>
									Restart
								</button>
							</div>
						</div>
					</div>
				{/each}
			</div>
		</div>

		<!-- Recent Users -->
		<div class="mt-8 bg-white rounded-xl shadow-sm border overflow-hidden">
			<div class="px-6 py-4 border-b bg-gray-50">
				<h2 class="text-lg font-semibold text-gray-900">Recent Users</h2>
			</div>
			
			<div class="divide-y divide-gray-200">
				{#each data.recentUsers as user (user.id)}
					<div class="px-6 py-4">
						<div class="flex items-center justify-between">
							<div class="flex items-center space-x-3">
								<div class="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
									<span class="text-white text-sm font-medium">
										{user.username.charAt(0).toUpperCase()}
									</span>
								</div>
								<div>
									<div class="text-sm font-medium text-gray-900">{user.username}</div>
									<div class="text-sm text-gray-500">{user.email}</div>
								</div>
							</div>
							<div class="text-right">
								<div class="text-sm text-gray-900 capitalize">{user.role}</div>
								<div class="text-xs text-gray-500">
									Last login: {new Date(user.lastLogin).toLocaleString()}
								</div>
							</div>
						</div>
					</div>
				{/each}
			</div>
		</div>
	</div>
</div>
