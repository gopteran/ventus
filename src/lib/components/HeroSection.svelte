<script lang="ts">
	import { ArrowRight, Cloud, Sparkles } from '@lucide/svelte';
	import { onMount } from 'svelte';

	let mounted = $state(false);
	let heroRef: HTMLElement;

	onMount(() => {
		mounted = true;
		
		// Add parallax effect on mouse move
		const handleMouseMove = (e: MouseEvent) => {
			if (!heroRef) return;
			
			const { clientX, clientY } = e;
			const { innerWidth, innerHeight } = window;
			
			const x = (clientX / innerWidth - 0.5) * 20;
			const y = (clientY / innerHeight - 0.5) * 20;
			
			heroRef.style.transform = `translate(${x}px, ${y}px)`;
		};

		window.addEventListener('mousemove', handleMouseMove);
		
		return () => {
			window.removeEventListener('mousemove', handleMouseMove);
		};
	});
</script>

<section class="relative overflow-hidden">
	<!-- Animated background elements -->
	<div class="absolute inset-0 overflow-hidden">
		<div class="absolute -top-40 -right-40 w-80 h-80 bg-blue-200/30 rounded-full blur-3xl animate-pulse"></div>
		<div class="absolute top-60 -left-40 w-96 h-96 bg-indigo-200/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
		<div class="absolute top-20 left-1/2 w-64 h-64 bg-cyan-200/20 rounded-full blur-3xl animate-float"></div>
	</div>

	<div bind:this={heroRef} class="relative mx-auto max-w-7xl px-6 lg:px-8 pt-20 pb-32 transition-transform duration-300 ease-out">
		<div class="text-center">
			<div class={`transition-all duration-1000 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
				<h1 class="text-5xl lg:text-7xl font-bold text-slate-900 mb-6">
					Gopteran's
					<span class="gradient-text block lg:inline">
						Frontend Interface
					</span>
				</h1>
				<p class="text-xl text-slate-600 mb-8 max-w-3xl mx-auto leading-relaxed">
					Ventus is the sleek, modern interface for the Gopteran ecosystem. 
					Manage servers, services, and user accounts with real-time updates and seamless interaction.
				</p>
				<div class="flex flex-col sm:flex-row gap-4 justify-center items-center">
					<a href="/dashboard" class="group bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-4 rounded-xl text-lg font-semibold transition-all duration-300 hover:scale-105 hover:shadow-xl flex items-center gap-2">
						Access Dashboard
						<ArrowRight class="h-5 w-5 group-hover:translate-x-1 transition-transform" />
					</a>
					<button class="border-2 border-slate-300 hover:border-slate-400 text-slate-700 px-8 py-4 rounded-xl text-lg font-semibold transition-all duration-300 hover:bg-slate-50 hover:scale-105">
						Learn About Gopteran
					</button>
				</div>
			</div>
		</div>

		<!-- Floating elements -->
		<div class="absolute top-32 left-10 opacity-20 animate-float">
			<Cloud class="h-16 w-16 text-blue-400" style="animation-delay: 0.5s;" />
		</div>
		<div class="absolute top-48 right-20 opacity-20 animate-gentle-wind">
			<Sparkles class="h-12 w-12 text-indigo-400" style="animation-delay: 1s;" />
		</div>
		<div class="absolute bottom-20 left-1/4 opacity-15 animate-float">
			<div class="w-6 h-6 bg-blue-300 rounded-full" style="animation-delay: 2s;"></div>
		</div>
		<div class="absolute bottom-32 right-1/3 opacity-15 animate-gentle-wind">
			<div class="w-4 h-4 bg-indigo-300 rounded-full" style="animation-delay: 1.5s;"></div>
		</div>
	</div>
</section>
