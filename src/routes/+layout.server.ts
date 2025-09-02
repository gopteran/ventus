import { error } from '@sveltejs/kit';

/** @type {import('./$types').LayoutServerLoad} */
export async function load({ url }) {
	try {
		// Simulate data loading that could fail
		const systemStatus = {
			uptime: '99.9%',
			lastUpdate: new Date().toISOString(),
			version: '1.0.0'
		};

		return {
			systemStatus,
			pathname: url.pathname
		};
	} catch (err) {
		console.error('Layout server load error:', err);
		throw error(500, 'Failed to load system status');
	}
}
