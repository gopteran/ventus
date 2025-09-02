<script lang="ts">
	import { page } from '$app/stores';
	import { navigating } from '$app/stores';
	import LoadingSpinner from '$lib/components/LoadingSpinner.svelte';
	import { fly, fade } from 'svelte/transition';
	import { onMount } from 'svelte';

	// Svelte 5 children prop
	let { children }: { children: any } = $props();
	let mounted = $state(false);

	onMount(() => {
		mounted = true;
	});
</script>

<!-- Global Loading Indicator -->
{#if $navigating}
	<div 
		class="fixed top-0 left-0 right-0 z-50 bg-blue-600 h-1"
		transition:fade={{ duration: 150 }}
	>
		<div class="h-full bg-blue-400 animate-pulse"></div>
	</div>
{/if}

<!-- Page Transition Wrapper -->
{#if mounted}
	<div 
		key={$page.url.pathname}
		in:fly={{ x: 20, duration: 300, delay: 150 }}
		out:fly={{ x: -20, duration: 150 }}
		class="min-h-screen"
	>
		{@render children()}
	</div>
{:else}
	<div class="min-h-screen flex items-center justify-center">
		<LoadingSpinner size="lg" text="Loading Ventus..." />
	</div>
{/if}
