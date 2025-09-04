<script lang="ts">
  import * as NavigationMenu from "$lib/components/ui/navigation-menu/index.js";
  import { cn } from "$lib/utils.js";
  import { navigationMenuTriggerStyle } from "$lib/components/ui/navigation-menu/navigation-menu-trigger.svelte";
  import type { HTMLAttributes } from "svelte/elements";

  export let logo: string;

  type NavItem = {
    title: string;
    href: string;
    description?: string;
    disabled?: boolean;
    external?: boolean;
  };

  const navItems: NavItem[] = [
    { title: "Dashboard", href: "/dashboard", description: "Overview of system status" },
    { title: "Users", href: "/users", description: "Manage user accounts" },
    { title: "Activity", href: "/activity", description: "View recent activity logs" },
    { title: "Servers", href: "/servers", description: "Manage server connections" },
    { title: "Alerts", href: "/alerts", description: "View and manage alerts" },
    { title: "Documentation", href: "https://gopteran.github.io/ventus/", description: "Read the docs", external: true }
  ];

  type ListItemProps = HTMLAttributes<HTMLAnchorElement> & {
    title: string;
    href: string;
    content?: string;
    external?: boolean;
  };
</script>

{#snippet ListItem({ title, content, href, class: className, external, ...restProps }: ListItemProps)}
  <li>
    <NavigationMenu.Link>
      {#snippet child()}
        <a
          {href}
          target={external ? "_blank" : "_self"}
          class={cn(
            "hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors",
            className
          )}
          {...restProps}
        >
          <div class="text-sm font-medium leading-none">{title}</div>
          {#if content}
            <p class="text-muted-foreground line-clamp-2 text-sm leading-snug">
              {content}
            </p>
          {/if}
        </a>
      {/snippet}
    </NavigationMenu.Link>
  </li>
{/snippet}

<!-- Navbar wrapper -->
<div class="max-w-7xl mx-auto flex items-center py-4 px-6">
  <!-- Logo + Title -->
  <div class="flex items-center space-x-3 w-[50%]">
    <img src={logo} alt="Ventus Logo" class="h-32 w-32" />
    <h1 class="text-xl font-bold text-gray-900">Ventus</h1>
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
            <a href="/docs" class={navigationMenuTriggerStyle()}>Docs</a>
          {/snippet}
        </NavigationMenu.Link>
      </NavigationMenu.Item>
    </NavigationMenu.List>
  </NavigationMenu.Root>
</div>
