<script lang="ts">
	let props = $props();

	let year = new Date().getFullYear();
</script>

<footer>
	<div class=" py-4">
		<div class="container mx-auto flex items-center justify-between px-4">
			<div class="flex items-center space-x-2">
				<img src={props.logo} alt="Ventus Logo" class="h-8 w-8" />
				<span class="text-lg font-semibold">Ventus</span>
			</div>
			<div class="text-sm">
				&copy; {#if year !== 2025}
					2025 -
				{/if}
				{year} Ventus. All rights reserved.
			</div>
		</div>
	</div>
</footer>
