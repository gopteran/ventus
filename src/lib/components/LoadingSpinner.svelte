<script lang="ts">
	// Svelte 5 props with defaults
	let {
		size = 'md',
		text = 'Loading...',
		overlay = false
	}: {
		size?: 'sm' | 'md' | 'lg';
		text?: string;
		overlay?: boolean;
	} = $props();

	const sizeClasses = {
		sm: 'w-4 h-4',
		md: 'w-8 h-8',
		lg: 'w-12 h-12'
	};
</script>

<div class={`${overlay ? 'fixed inset-0 bg-black/50 flex items-center justify-center z-50' : 'flex items-center justify-center'}`}>
	<div class="text-center">
		<div class={`${sizeClasses[size]} border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-3`}></div>
		<p class="text-gray-600 text-sm">{text}</p>
	</div>
</div>
