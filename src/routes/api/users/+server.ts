import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

// Mock user database
const users = [
	{ id: '1', username: 'admin', email: 'admin@gopteran.com', role: 'admin', lastLogin: new Date() },
	{ id: '2', username: 'john_doe', email: 'john@gopteran.com', role: 'user', lastLogin: new Date(Date.now() - 3600000) },
	{ id: '3', username: 'jane_smith', email: 'jane@gopteran.com', role: 'viewer', lastLogin: new Date(Date.now() - 7200000) }
];

export const GET: RequestHandler = async ({ url }) => {
	const page = parseInt(url.searchParams.get('page') || '1');
	const limit = parseInt(url.searchParams.get('limit') || '10');
	const search = url.searchParams.get('search') || '';
	
	let filteredUsers = users;
	
	if (search) {
		filteredUsers = users.filter(user => 
			user.username.toLowerCase().includes(search.toLowerCase()) ||
			user.email.toLowerCase().includes(search.toLowerCase())
		);
	}
	
	const startIndex = (page - 1) * limit;
	const endIndex = startIndex + limit;
	const paginatedUsers = filteredUsers.slice(startIndex, endIndex);
	
	return json({
		success: true,
		data: {
			users: paginatedUsers,
			pagination: {
				page,
				limit,
				total: filteredUsers.length,
				pages: Math.ceil(filteredUsers.length / limit)
			}
		}
	});
};

export const POST: RequestHandler = async ({ request }) => {
	const body = await request.json();
	
	// Simulate user creation
	const newUser = {
		id: (users.length + 1).toString(),
		username: body.username,
		email: body.email,
		role: body.role || 'user',
		lastLogin: new Date()
	};
	
	users.push(newUser);
	
	return json({
		success: true,
		data: newUser,
		message: 'User created successfully'
	}, { status: 201 });
};


export const prerender = false