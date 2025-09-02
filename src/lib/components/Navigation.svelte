<script lang="ts">
	import { Wind, Menu, X } from '@lucide/svelte';
	import { onMount } from 'svelte';

	let isMenuOpen = $state(false);
	let mounted = $state(false);

	onMount(() => {
		mounted = true;
	});

	function toggleMenu() {
		isMenuOpen = !isMenuOpen;
	}

	function closeMenu() {
		isMenuOpen = false;
	}
</script>

<nav class="relative z-50 bg-white/80 backdrop-blur-md border-b border-slate-200/50">
	<div class="mx-auto max-w-7xl px-6 lg:px-8">
		<div class="flex items-center justify-between h-16">
			<!-- Logo -->
			<div class="flex items-center gap-2">
				<Wind class="h-8 w-8 text-blue-600 animate-gentle-wind" />
				<span class="text-2xl font-bold text-slate-900">Ventus</span>
			</div>

			<!-- Desktop Navigation -->
			<div class="hidden md:flex items-center gap-8">
				<a href="/" data-sveltekit-prefetch class="text-slate-600 hover:text-slate-900 transition-colors duration-200">
					Home
				</a>
				<a href="/dashboard" data-sveltekit-prefetch class="text-slate-600 hover:text-slate-900 transition-colors duration-200">
					Dashboard
				</a>
				<a href="/svelte5" data-sveltekit-prefetch class="text-slate-600 hover:text-slate-900 transition-colors duration-200">
					Svelte 5
				</a>
				<a href="/users" data-sveltekit-prefetch class="text-slate-600 hover:text-slate-900 transition-colors duration-200">
					Users
				</a>
				<a href="#features" class="text-slate-600 hover:text-slate-900 transition-colors duration-200">
					Features
				</a>
				<a href="#about" class="text-slate-600 hover:text-slate-900 transition-colors duration-200">
					About
				</a>
				<button class="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-6 py-2 rounded-lg transition-all duration-200 hover:scale-105 hover:shadow-lg">
					Get Started
				</button>
			</div>

			<!-- Mobile menu button -->
			<button 
				class="md:hidden p-2 rounded-lg hover:bg-slate-100 transition-colors"
				onclick={toggleMenu}
				aria-label="Toggle menu"
			>
				{#if isMenuOpen}
					<X class="h-6 w-6 text-slate-600" />
				{:else}
					<Menu class="h-6 w-6 text-slate-600" />
				{/if}
			</button>
		</div>
	</div>

	<!-- Mobile Navigation -->
	{#if isMenuOpen}
		<div class="md:hidden absolute top-full left-0 right-0 bg-white/95 backdrop-blur-md border-b border-slate-200/50 shadow-lg">
			<div class="px-6 py-4 space-y-4">
				<a 
					href="/" 
					data-sveltekit-prefetch
					class="block text-slate-600 hover:text-slate-900 transition-colors duration-200 py-2"
					onclick={closeMenu}
				>
					Home
				</a>
				<a 
					href="/dashboard" 
					data-sveltekit-prefetch
					class="block text-slate-600 hover:text-slate-900 transition-colors duration-200 py-2"
					onclick={closeMenu}
				>
					Dashboard
				</a>
				<a 
					href="/svelte5" 
					data-sveltekit-prefetch
					class="block text-slate-600 hover:text-slate-900 transition-colors duration-200 py-2"
					onclick={closeMenu}
				>
					Svelte 5
				</a>
				<a 
					href="/users" 
					data-sveltekit-prefetch
					class="block text-slate-600 hover:text-slate-900 transition-colors duration-200 py-2"
					onclick={closeMenu}
				>
					Users
				</a>
				<a 
					href="#features" 
					class="block text-slate-600 hover:text-slate-900 transition-colors duration-200 py-2"
					onclick={closeMenu}
				>
					Features
				</a>
				<a 
					href="#about" 
					class="block text-slate-600 hover:text-slate-900 transition-colors duration-200 py-2"
					onclick={closeMenu}
				>
					About
				</a>
				<button class="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-6 py-3 rounded-lg transition-all duration-200 mt-4">
					Get Started
				</button>
			</div>
		</div>
	{/if}
</nav>
