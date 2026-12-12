// app/middleware/auth.ts
export default defineNuxtRouteMiddleware(to => {
	const { loggedIn } = useUserSession();

	if (to.path === '/') {
		if (loggedIn.value) {
			return navigateTo('/app');
		}

		return;
	}

	if (!loggedIn.value) {
		return navigateTo({ path: '/', query: { redirect: to.fullPath } });
	}
});
