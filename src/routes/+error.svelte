<script lang="ts">
	import { page } from '$app/stores';
	import { AlertTriangle, Home, ArrowLeft } from '@lucide/svelte';
</script>

<svelte:head>
	<title>Error - Ventus</title>
</svelte:head>

<div class="min-h-screen bg-gradient-to-br from-red-50 via-orange-50 to-yellow-50 flex items-center justify-center px-6">
	<div class="max-w-md w-full">
		<div class="text-center">
			<div class="mx-auto w-24 h-24 bg-red-100 rounded-full flex items-center justify-center mb-6">
				<AlertTriangle class="w-12 h-12 text-red-600" />
			</div>
			
			<h1 class="text-6xl font-bold text-gray-900 mb-4">
				{$page.status || 500}
			</h1>
			
			<h2 class="text-2xl font-semibold text-gray-700 mb-4">
				{#if $page.status === 404}
					Page Not Found
				{:else if $page.status === 500}
					Internal Server Error
				{:else}
					Something went wrong
				{/if}
			</h2>
			
			<p class="text-gray-600 mb-8">
				{#if $page.status === 404}
					The page you're looking for doesn't exist in the Gopteran ecosystem.
				{:else}
					We're experiencing some technical difficulties. Our team has been notified.
				{/if}
			</p>
			
			<div class="flex flex-col sm:flex-row gap-4 justify-center">
				<button 
					onclick={() => history.back()} 
					class="flex items-center justify-center gap-2 px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
				>
					<ArrowLeft class="w-4 h-4" />
					Go Back
				</button>
				
				<a 
					href="/" 
					class="flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
				>
					<Home class="w-4 h-4" />
					Go Home
				</a>
			</div>
		</div>
	</div>
</div>
