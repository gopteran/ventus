import type { PageLoad } from './$types';

export const load: PageLoad = async ({ fetch }) => {
	try {
		// Fetch initial data on the server
		const [serversResponse, usersResponse] = await Promise.all([
			fetch('/api/servers'),
			fetch('/api/users?limit=5')
		]);
		
		const serversData = await serversResponse.json();
		const usersData = await usersResponse.json();
		
		return {
			servers: serversData.success ? serversData.data : null,
			recentUsers: usersData.success ? usersData.data.users : [],
			initialLoad: true
		};
	} catch (error) {
		console.error('Failed to load dashboard data:', error);
		return {
			servers: null,
			recentUsers: [],
			initialLoad: false,
			error: 'Failed to load dashboard data'
		};
	}
};
