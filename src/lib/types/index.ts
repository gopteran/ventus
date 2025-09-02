// Types for Ventus application
export interface Server {
	id: string;
	name: string;
	status: 'online' | 'offline' | 'maintenance';
	cpu: number;
	memory: number;
	uptime?: number;
	location?: string;
}

export interface SystemStatus {
	servers: Server[];
	uptime: number;
	activeUsers: number;
	lastUpdate: Date;
	isConnected: boolean;
}

export interface User {
	id: string;
	username: string;
	email: string;
	role: 'admin' | 'user' | 'viewer';
	avatar?: string;
	lastLogin: Date;
}

export interface Notification {
	id: string;
	type: 'success' | 'error' | 'warning' | 'info';
	message: string;
	timestamp: Date;
}

export interface ConnectionStatus {
	isConnected: boolean;
	lastSeen: Date;
}

export interface WebSocketMessage {
	type: 'system_update' | 'user_joined' | 'server_alert' | 'notification';
	payload: Record<string, unknown>;
	timestamp: Date;
}
