<script lang="ts">
	import { Monitor, Activity, Users, Wind } from '@lucide/svelte';
	import { onMount } from 'svelte';
	import Navigation from '$lib/components/Navigation.svelte';
	import HeroSection from '$lib/components/HeroSection.svelte';

	let mounted = false;

	onMount(() => {
		mounted = true;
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
	<title>Ventus - Gopteran</title>
	<meta name="description" content="Ventus is the sleek, modern frontend interface for the Gopteran ecosystem. Manage servers, services, and user accounts with real-time updates." />
</svelte:head>

<div class="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
	<!-- Navigation -->
	<Navigation />

	<!-- Hero Section -->
	<HeroSection />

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

			<div class="grid md:grid-cols-3 gap-8">
				{#each features as feature, index}
					<div class={`group bg-white/80 backdrop-blur-sm p-8 rounded-2xl border border-slate-200/50 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} 
						 style="animation-delay: {index * 200}ms;">
						<div class="bg-blue-100 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-200 transition-colors">
							<svelte:component this={feature.icon} class="h-8 w-8 text-blue-600" />
						</div>
						<h3 class="text-xl font-semibold text-slate-900 mb-3">{feature.title}</h3>
						<p class="text-slate-600 leading-relaxed">{feature.description}</p>
					</div>
				{/each}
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
			<button class="bg-white text-blue-600 hover:bg-blue-50 px-8 py-4 rounded-xl text-lg font-semibold transition-all duration-300 hover:scale-105 hover:shadow-xl">
				Launch Dashboard
			</button>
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
