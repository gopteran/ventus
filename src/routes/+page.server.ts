import { error } from '@sveltejs/kit';

/** @type {import('./$types').PageServerLoad} */
export async function load() {
	try {
		// Preload critical data for the homepage
		const stats = {
			totalServers: 156,
			activeUsers: 1247,
			dataProcessed: '2.4TB',
			uptime: '99.9%'
		};

		// This data will be available immediately on page load
		return {
			stats,
			meta: {
				title: 'Ventus - Gopteran Control Panel',
				description: 'Advanced Minecraft server orchestration and management platform'
			}
		};
	} catch (err) {
		console.error('Homepage server load error:', err);
		throw error(500, 'Failed to load homepage data');
	}
}
