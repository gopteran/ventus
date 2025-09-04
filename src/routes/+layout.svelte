<script lang="ts">
	import '../app.css';
	import favicon from '$lib/assets/gopteran.png';
	import Header from '$lib/components/Header.svelte';
	import { Toaster } from '$lib/components/ui/sonner/index.js';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>
<Toaster position="top-right" />
<Header logo={favicon} />
{@render children?.()}
