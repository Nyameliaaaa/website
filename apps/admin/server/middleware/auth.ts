export default defineEventHandler(async event => {
	const path = event.path;

	if (!path.startsWith('/api/')) {
		return;
	}

	await requireUserSession(event);
});
