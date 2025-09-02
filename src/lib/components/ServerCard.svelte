<script lang="ts">
	import { enhance } from '$app/forms';
	import { page } from '$app/stores';
	import { beforeNavigate, afterNavigate } from '$app/navigation';
	import { Monitor, Loader2 } from '@lucide/svelte';
	import { onMount } from 'svelte';
	import { cacheManager } from '$lib/utils/cache.js';
	import type { Server } from '$lib/types/index.js';

	// Svelte 5 props
	let { server }: { server: Server } = $props();
	
	let isSubmitting = $state(false);
	let formElement: HTMLFormElement;

	// Progressive enhancement - works without JS, enhanced with JS
	const enhanceForm = enhance(({ formElement, formData, action, cancel, submitter }) => {
		isSubmitting = true;
		
		// Optimistic UI update
		const originalStatus = server.status;
		server.status = 'maintenance';
		
		return async ({ result, update }) => {
			isSubmitting = false;
			
			if (result.type === 'success') {
				// Invalidate server cache to refresh data
				cacheManager.invalidate('/api/servers');
				await update();
			} else {
				// Revert optimistic update on error
				server.status = originalStatus;
				await update();
			}
		};
	});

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
			
			<!-- Progressive Enhancement Form -->
			<form 
				bind:this={formElement}
				method="POST" 
				action="?/restart"
				use:enhanceForm
				class="inline"
			>
				<input type="hidden" name="serverId" value={server.id} />
				<button 
					type="submit"
					class="px-3 py-1 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors disabled:opacity-50 flex items-center gap-1"
					disabled={server.status !== 'online' || isSubmitting}
				>
					{#if isSubmitting}
						<Loader2 class="h-3 w-3 animate-spin" />
					{/if}
					{isSubmitting ? 'Restarting...' : 'Restart'}
				</button>
			</form>
		</div>
	</div>
</div>
