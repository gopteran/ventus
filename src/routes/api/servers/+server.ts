import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

// Mock database - in a real app, this would be a proper database
let servers = [
	{ id: '1', name: 'Web Server 01', status: 'online', cpu: 45.2, memory: 67.8, uptime: 15432, location: 'US-East' },
	{ id: '2', name: 'Database Server', status: 'online', cpu: 23.1, memory: 82.5, uptime: 25641, location: 'US-West' },
	{ id: '3', name: 'API Gateway', status: 'online', cpu: 12.7, memory: 34.2, uptime: 8732, location: 'EU-Central' },
	{ id: '4', name: 'Load Balancer', status: 'maintenance', cpu: 0, memory: 15.3, uptime: 0, location: 'Asia-Pacific' }
];

export const GET: RequestHandler = async () => {
	// Simulate some processing time
	await new Promise(resolve => setTimeout(resolve, 100));
	
	// Add some random fluctuation to simulate real-time data
	const liveServers = servers.map(server => ({
		...server,
		cpu: server.status === 'online' ? Math.max(0, Math.min(100, server.cpu + (Math.random() - 0.5) * 10)) : 0,
		memory: server.status === 'online' ? Math.max(0, Math.min(100, server.memory + (Math.random() - 0.5) * 5)) : server.memory,
		uptime: server.status === 'online' ? server.uptime + 1 : server.uptime
	}));
	
	// Update the mock database
	servers = liveServers;
	
	return json({
		success: true,
		data: {
			servers: liveServers,
			activeUsers: Math.floor(Math.random() * 50) + 20,
			totalRequests: Math.floor(Math.random() * 10000) + 50000,
			uptime: 99.94,
			lastUpdate: new Date().toISOString()
		}
	});
};

export const POST: RequestHandler = async ({ request }) => {
	const body = await request.json();
	
	if (body.action === 'restart_server') {
		const serverId = body.serverId;
		const serverIndex = servers.findIndex(s => s.id === serverId);
		
		if (serverIndex !== -1) {
			servers[serverIndex] = {
				...servers[serverIndex],
				status: 'maintenance',
				cpu: 0,
				uptime: 0
			};
			
			// Simulate restart time
			setTimeout(() => {
				servers[serverIndex] = {
					...servers[serverIndex],
					status: 'online',
					uptime: 1
				};
			}, 3000);
			
			return json({
				success: true,
				message: `Server ${servers[serverIndex].name} is restarting`
			});
		}
	}
	
	return json({
		success: false,
		message: 'Invalid action or server not found'
	}, { status: 400 });
};


export const prerender = false