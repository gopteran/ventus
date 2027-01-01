<script lang="ts">
	import * as NavigationMenu from '$lib/components/ui/navigation-menu/index.js';
	import { cn } from '$lib/utils.js';
	import { navigationMenuTriggerStyle } from '$lib/components/ui/navigation-menu/navigation-menu-trigger.svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { resolve } from '$app/paths';
	import LightSwitch from '$lib/components/LightSwitch.svelte';

	let props = $props();

	type NavItem = {
		title: string;
		href: string;
		description?: string;
		disabled?: boolean;
		external?: boolean;
	};

	const navItems: NavItem[] = [
		{ title: 'Dashboard', href: '/dashboard', description: 'Overview of system status' },
		{ title: 'Users', href: '/users', description: 'Manage user accounts' },
		{ title: 'Activity', href: '/activity', description: 'View recent activity logs' },
		{ title: 'Servers', href: '/servers', description: 'Manage server connections' },
		{ title: 'Alerts', href: '/alerts', description: 'View and manage alerts' },
		{
			title: 'Documentation',
			href: 'https://gopteran.github.io/ventus/',
			description: 'Read the docs',
			external: true
		}
	];

	type ListItemProps = HTMLAttributes<HTMLAnchorElement> & {
		title: string;
		href: string;
		content?: string;
		external?: boolean;
	};
</script>

{#snippet ListItem({
	title,
	content,
	href,
	class: className,
	external,
	...restProps
}: ListItemProps)}
	<li>
		<NavigationMenu.Link>
			{#snippet child()}
				<!-- eslint-disable svelte/no-navigation-without-resolve -- external links are absolute URLs; internal ones go through resolve() -->
				<a
					href={external ? href : resolve(href as '/')}
					target={external ? '_blank' : '_self'}
					class={cn(
						'block space-y-1 rounded-md p-3 leading-none no-underline transition-colors outline-none select-none hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground',
						className
					)}
					{...restProps}
				>
					<div class="text-sm leading-none font-medium">{title}</div>
					{#if content}
						<p class="line-clamp-2 text-sm leading-snug text-muted-foreground">
							{content}
						</p>
					{/if}
				</a>
				<!-- eslint-enable svelte/no-navigation-without-resolve -->
			{/snippet}
		</NavigationMenu.Link>
	</li>
{/snippet}

<!-- Navbar wrapper -->
<div class="mx-auto flex max-w-7xl items-center px-6 py-4">
	<!-- Logo + Title -->
	<div class="flex w-[50%] items-center space-x-3">
		<img src={props.logo} alt="Ventus Logo" class="h-32 w-32" />
		<h1 class="text-xl font-bold">Ventus</h1>
	</div>

	<!-- Nav menu -->
	<NavigationMenu.Root>
		<NavigationMenu.List>
			<NavigationMenu.Item>
				<NavigationMenu.Trigger>Main</NavigationMenu.Trigger>
				<NavigationMenu.Content>
					<ul class="grid w-[400px] gap-2 p-2 md:w-[500px] md:grid-cols-2">
						{#each navItems as item, i (i)}
							{@render ListItem({
								href: item.href,
								title: item.title,
								content: item.description,
								external: item.external
							})}
						{/each}
					</ul>
				</NavigationMenu.Content>
			</NavigationMenu.Item>

			<NavigationMenu.Item>
				<NavigationMenu.Link>
					{#snippet child()}
						<a href={resolve('/docs' as '/')} class={navigationMenuTriggerStyle()}>Docs</a>
					{/snippet}
				</NavigationMenu.Link>
			</NavigationMenu.Item>
		</NavigationMenu.List>
	</NavigationMenu.Root>
	<LightSwitch />
</div>
