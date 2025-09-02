import type { HandleServerError } from '@sveltejs/kit';

export const handleError: HandleServerError = ({ error: err, event, status, message }) => {
	// Log error for monitoring
	console.error('Server error:', {
		error: err,
		url: event.url.pathname,
		status,
		message,
		timestamp: new Date().toISOString()
	});
	
	// Don't expose sensitive error details in production
	const isDev = process.env.NODE_ENV === 'development';
	
	return {
		message: isDev ? message : 'An unexpected error occurred',
		code: status || 500,
		// Include stack trace only in development
		...(isDev && err instanceof Error && { stack: err.stack })
	};
};
