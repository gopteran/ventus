import type { PageLoad } from './$types';

export const prerender = true;

export const load: PageLoad = async () => {
	// This page can be prerendered since it's static content
	return {
		meta: {
			title: 'Ventus - Gopteran Frontend Interface',
			description: 'The sleek, modern frontend interface for the Gopteran ecosystem.',
			keywords: 'gopteran, ventus, infrastructure, monitoring, sveltekit'
		},
		stats: {
			totalServers: 12,
			activeUsers: 248,
			dataProcessed: '2.4TB',
			uptime: '99.9%'
		}
	};
};
