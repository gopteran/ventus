import { writable, derived } from 'svelte/store';
import { browser } from '$app/environment';
import type { SystemStatus, User, Notification, ConnectionStatus } from '../types/index.js';

// System status store
export const systemStatus = writable<SystemStatus>({
	servers: [],
	uptime: 0,
	activeUsers: 0,
	lastUpdate: new Date(),
	isConnected: false
});

// User authentication store
export const user = writable<User | null>(null);

// Notifications store
export const notifications = writable<Notification[]>([]);

// Real-time connection store
export const wsConnection = writable<WebSocket | null>(null);

// Derived store for connection status
export const connectionStatus = derived(
	[systemStatus, wsConnection],
	([$systemStatus, $wsConnection]): ConnectionStatus => ({
		isConnected: $systemStatus.isConnected && $wsConnection !== null,
		lastSeen: $systemStatus.lastUpdate
	})
);

// Theme store
export const theme = writable('light');

// Add notification helper
export function addNotification(type: 'success' | 'error' | 'warning' | 'info', message: string) {
	const id = Date.now().toString();
	notifications.update(items => [...items, {
		id,
		type,
		message,
		timestamp: new Date()
	}]);
	
	// Auto-remove after 5 seconds
	setTimeout(() => {
		notifications.update(items => items.filter(item => item.id !== id));
	}, 5000);
}

// WebSocket connection management
export function initializeWebSocket() {
	if (!browser) return;
	
	const ws = new WebSocket('ws://localhost:3001/ws');
	
	ws.onopen = () => {
		console.log('WebSocket connected');
		wsConnection.set(ws);
		systemStatus.update(status => ({ ...status, isConnected: true }));
		addNotification('success', 'Connected to Gopteran ecosystem');
	};
	
	ws.onmessage = (event) => {
		const data = JSON.parse(event.data);
		
		switch (data.type) {
			case 'system_update':
				systemStatus.update(status => ({
					...status,
					...data.payload,
					lastUpdate: new Date()
				}));
				break;
			case 'user_joined':
				addNotification('info', `User ${data.payload.username} joined`);
				break;
			case 'server_alert':
				addNotification('warning', `Server alert: ${data.payload.message}`);
				break;
		}
	};
	
	ws.onclose = () => {
		console.log('WebSocket disconnected');
		wsConnection.set(null);
		systemStatus.update(status => ({ ...status, isConnected: false }));
		addNotification('error', 'Disconnected from Gopteran ecosystem');
		
		// Attempt to reconnect after 3 seconds
		setTimeout(initializeWebSocket, 3000);
	};
	
	ws.onerror = (error) => {
		console.error('WebSocket error:', error);
		addNotification('error', 'Connection error occurred');
	};
}

// Mock data generators for development
export function generateMockData() {
	const mockServers: SystemStatus['servers'] = [
		{ id: '1', name: 'Web Server 01', status: 'online', cpu: Math.random() * 100, memory: Math.random() * 100 },
		{ id: '2', name: 'Database Server', status: 'online', cpu: Math.random() * 100, memory: Math.random() * 100 },
		{ id: '3', name: 'API Gateway', status: Math.random() > 0.1 ? 'online' : 'offline', cpu: Math.random() * 100, memory: Math.random() * 100 }
	];
	
	systemStatus.update(status => ({
		...status,
		servers: mockServers,
		uptime: status.uptime + 1,
		activeUsers: Math.floor(Math.random() * 50) + 10,
		lastUpdate: new Date()
	}));
}
