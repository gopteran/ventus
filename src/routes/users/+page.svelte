<script lang="ts">
	import { enhance } from '$app/forms';
	import { page } from '$app/stores';
	import { addNotification } from '$lib/stores/index.js';
	import { Users, Plus, Trash2, Search, UserPlus } from '@lucide/svelte';
	import LoadingSpinner from '$lib/components/LoadingSpinner.svelte';
	import type { PageData, ActionData } from './$types';

	// Svelte 5 props
	let { data, form }: { data: PageData; form: ActionData } = $props();

	let loading = $state(false);
	let searchQuery = $state('');
	let showCreateForm = $state(false);

	// React to form submission results
	$effect(() => {
		if (form?.success) {
			addNotification('success', form.message || 'Action completed successfully');
			showCreateForm = false;
		}
	});

	$effect(() => {
		if (form?.errors) {
			const errorMessages = Object.values(form.errors);
			errorMessages.forEach(error => {
				if (typeof error === 'string') {
					addNotification('error', error);
				}
			});
		}
	});

	function toggleCreateForm() {
		showCreateForm = !showCreateForm;
	}

	// Filter users based on search
	const filteredUsers = $derived(data.users.filter(user => 
		user.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
		user.email.toLowerCase().includes(searchQuery.toLowerCase())
	));

	function getRoleColor(role: string) {
		switch (role) {
			case 'admin': return 'bg-red-100 text-red-800';
			case 'user': return 'bg-blue-100 text-blue-800';
			case 'viewer': return 'bg-gray-100 text-gray-800';
			default: return 'bg-gray-100 text-gray-800';
		}
	}
</script>

<svelte:head>
	<title>User Management - Ventus</title>
</svelte:head>

<div class="min-h-screen bg-gray-50">
	<!-- Header -->
	<div class="bg-white shadow-sm border-b">
		<div class="mx-auto max-w-7xl px-6 lg:px-8 py-6">
			<div class="flex items-center justify-between">
				<div>
					<h1 class="text-3xl font-bold text-gray-900 flex items-center gap-3">
						<Users class="h-8 w-8 text-blue-600" />
						User Management
					</h1>
					<p class="text-gray-600 mt-1">Manage user accounts in the Gopteran ecosystem</p>
				</div>
				<button 
					class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors flex items-center gap-2"
					onclick={toggleCreateForm}
				>
					<Plus class="h-4 w-4" />
					Add User
				</button>
			</div>
		</div>
	</div>

	<div class="mx-auto max-w-7xl px-6 lg:px-8 py-8">
		<!-- Search Bar -->
		<div class="mb-6">
			<div class="relative max-w-md">
				<Search class="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
				<input 
					bind:value={searchQuery}
					type="text" 
					placeholder="Search users..." 
					class="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
				/>
			</div>
		</div>

		<!-- Create User Form -->
		{#if showCreateForm}
			<div class="bg-white rounded-xl shadow-sm border p-6 mb-6">
				<h2 class="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
					<UserPlus class="h-5 w-5" />
					Create New User
				</h2>
				
				<form 
					method="POST" 
					action="?/createUser"
					use:enhance={() => {
						loading = true;
						return async ({ update }) => {
							loading = false;
							await update();
						};
					}}
					class="grid grid-cols-1 md:grid-cols-3 gap-4"
				>
					<div>
						<label for="username" class="block text-sm font-medium text-gray-700 mb-1">
							Username
						</label>
						<input 
							id="username"
							name="username" 
							type="text" 
							value={form?.username ?? ''}
							required
							class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
							class:border-red-300={form?.errors?.username}
						/>
						{#if form?.errors?.username}
							<p class="text-red-600 text-sm mt-1">{form.errors.username}</p>
						{/if}
					</div>

					<div>
						<label for="email" class="block text-sm font-medium text-gray-700 mb-1">
							Email
						</label>
						<input 
							id="email"
							name="email" 
							type="email" 
							value={form?.email ?? ''}
							required
							class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
							class:border-red-300={form?.errors?.email}
						/>
						{#if form?.errors?.email}
							<p class="text-red-600 text-sm mt-1">{form.errors.email}</p>
						{/if}
					</div>

					<div>
						<label for="role" class="block text-sm font-medium text-gray-700 mb-1">
							Role
						</label>
						<select 
							id="role"
							name="role" 
							value={form?.role ?? 'user'}
							class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
						>
							<option value="user">User</option>
							<option value="admin">Admin</option>
							<option value="viewer">Viewer</option>
						</select>
					</div>

					<div class="md:col-span-3 flex gap-2">
						<button 
							type="submit" 
							disabled={loading}
							class="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white px-4 py-2 rounded-md transition-colors flex items-center gap-2"
						>
							{#if loading}
								<LoadingSpinner size="sm" />
							{:else}
								<Plus class="h-4 w-4" />
							{/if}
							Create User
						</button>
						<button 
							type="button" 
							onclick={toggleCreateForm}
							class="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-md transition-colors"
						>
							Cancel
						</button>
					</div>
				</form>
			</div>
		{/if}

		<!-- Users List -->
		<div class="bg-white rounded-xl shadow-sm border overflow-hidden">
			<div class="px-6 py-4 border-b bg-gray-50">
				<h2 class="text-lg font-semibold text-gray-900">
					Users ({filteredUsers.length})
				</h2>
			</div>
			
			{#if filteredUsers.length === 0}
				<div class="text-center py-12">
					<Users class="mx-auto h-12 w-12 text-gray-400" />
					<h3 class="mt-2 text-sm font-medium text-gray-900">No users found</h3>
					<p class="mt-1 text-sm text-gray-500">
						{searchQuery ? 'Try adjusting your search criteria.' : 'Get started by creating a new user.'}
					</p>
				</div>
			{:else}
				<div class="divide-y divide-gray-200">
					{#each filteredUsers as user (user.id)}
						<div class="px-6 py-4 hover:bg-gray-50 transition-colors">
							<div class="flex items-center justify-between">
								<div class="flex items-center space-x-4">
									<div class="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
										<span class="text-white font-medium">
											{user.username.charAt(0).toUpperCase()}
										</span>
									</div>
									<div>
										<div class="flex items-center gap-2">
											<h3 class="text-lg font-medium text-gray-900">{user.username}</h3>
											<span class={`px-2 py-1 text-xs font-medium rounded-full ${getRoleColor(user.role)}`}>
												{user.role}
											</span>
										</div>
										<p class="text-sm text-gray-500">{user.email}</p>
										<p class="text-xs text-gray-400">
											Last login: {new Date(user.lastLogin).toLocaleString()}
										</p>
									</div>
								</div>

								<form 
									method="POST" 
									action="?/deleteUser"
									use:enhance={() => {
										return async ({ update }) => {
											await update();
										};
									}}
									class="inline"
								>
									<input type="hidden" name="userId" value={user.id} />
									<button 
										type="submit" 
										class="p-2 text-red-600 hover:bg-red-50 rounded-md transition-colors"
										onclick={() => confirm('Are you sure you want to delete this user?')}
									>
										<Trash2 class="h-4 w-4" />
									</button>
								</form>
							</div>
						</div>
					{/each}
				</div>
			{/if}
		</div>
	</div>
</div>
