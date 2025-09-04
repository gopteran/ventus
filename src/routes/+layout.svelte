<script lang="ts">
	import '../app.css';
	import favicon from '$lib/assets/gopteran.png';
	import Header from '$lib/components/Header.svelte';
	import { Toaster } from '$lib/components/ui/sonner/index.js';
	import Footer from '$lib/components/Footer.svelte';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>
<Toaster position="top-right" />
<Header logo={favicon} />
<main class="min-h-[calc(100vh-8rem)]">
	{@render children?.()}
</main>
<Footer logo={favicon} />
