<script lang="ts">
	import { notifications } from '$lib/stores/index.js';
	import { CheckCircle, AlertCircle, AlertTriangle, Info, X } from '@lucide/svelte';
	import { fly } from 'svelte/transition';

	function removeNotification(id: string) {
		notifications.update(items => items.filter(item => item.id !== id));
	}

	function getIcon(type: string) {
		switch (type) {
			case 'success': return CheckCircle;
			case 'error': return AlertCircle;
			case 'warning': return AlertTriangle;
			case 'info': return Info;
			default: return Info;
		}
	}

	function getColors(type: string) {
		switch (type) {
			case 'success': return 'bg-green-50 border-green-200 text-green-800';
			case 'error': return 'bg-red-50 border-red-200 text-red-800';
			case 'warning': return 'bg-yellow-50 border-yellow-200 text-yellow-800';
			case 'info': return 'bg-blue-50 border-blue-200 text-blue-800';
			default: return 'bg-gray-50 border-gray-200 text-gray-800';
		}
	}

	function getIconColor(type: string) {
		switch (type) {
			case 'success': return 'text-green-500';
			case 'error': return 'text-red-500';
			case 'warning': return 'text-yellow-500';
			case 'info': return 'text-blue-500';
			default: return 'text-gray-500';
		}
	}
</script>

<!-- Toast Notifications Container -->
<div class="fixed top-4 right-4 z-50 space-y-2 w-96">
	{#each $notifications as notification (notification.id)}
		{@const IconComponent = getIcon(notification.type)}
		<div 
			transition:fly={{ x: 300, duration: 300 }}
			class={`p-4 rounded-lg border shadow-lg ${getColors(notification.type)}`}
		>
			<div class="flex items-start">
				<div class="flex-shrink-0">
					<IconComponent class={`h-5 w-5 ${getIconColor(notification.type)}`} />
				</div>
				<div class="ml-3 flex-1">
					<p class="text-sm font-medium">
						{notification.message}
					</p>
					<p class="text-xs opacity-75 mt-1">
						{notification.timestamp.toLocaleTimeString()}
					</p>
				</div>
				<div class="ml-auto pl-3">
					<button 
						class="inline-flex rounded-md p-1.5 hover:bg-black/5 transition-colors"
						onclick={() => removeNotification(notification.id)}
					>
						<X class="h-4 w-4" />
					</button>
				</div>
			</div>
		</div>
	{/each}
</div>
