import { fail } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ fetch }) => {
	try {
		const response = await fetch('/api/users?limit=10');
		const data = await response.json();
		
		return {
			users: data.success ? data.data.users : [],
			initialLoad: true
		};
	} catch {
		return {
			users: [],
			initialLoad: false,
			error: 'Failed to load users'
		};
	}
};

export const actions: Actions = {
	createUser: async ({ request, fetch }) => {
		const data = await request.formData();
		
		const username = data.get('username');
		const email = data.get('email');
		const role = data.get('role');
		
		// Validation
		if (!username || typeof username !== 'string' || username.length < 3) {
			return fail(400, {
				username,
				email,
				role,
				errors: { username: 'Username must be at least 3 characters long' }
			});
		}
		
		if (!email || typeof email !== 'string' || !email.includes('@')) {
			return fail(400, {
				username,
				email,
				role,
				errors: { email: 'Please enter a valid email address' }
			});
		}
		
		try {
			const response = await fetch('/api/users', {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json'
				},
				body: JSON.stringify({
					username: username.toString().trim(),
					email: email.toString().trim(),
					role: role?.toString() || 'user'
				})
			});
			
			const result = await response.json();
			
			if (!result.success) {
				return fail(500, {
					username,
					email,
					role,
					errors: { general: 'Failed to create user' }
				});
			}
			
			return {
				success: true,
				message: 'User created successfully!'
			};
		} catch {
			return fail(500, {
				username,
				email,
				role,
				errors: { general: 'Server error occurred' }
			});
		}
	},
	
	deleteUser: async ({ request }) => {
		const data = await request.formData();
		const userId = data.get('userId');
		
		if (!userId) {
			return fail(400, { errors: { general: 'User ID is required' } });
		}
		
		// In a real app, you'd call DELETE /api/users/{id}
		return {
			success: true,
			message: `User ${userId} deleted successfully!`
		};
	}
};

// This page uses server-side rendering but not prerendering
export const prerender = false;
