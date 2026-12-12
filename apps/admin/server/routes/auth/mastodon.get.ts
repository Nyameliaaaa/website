import { createError, sendRedirect } from 'nuxt/server';

export default defineOAuthMastodonEventHandler({
	config: {
		instance: process.env.NUXT_OAUTH_MASTODON_INSTANCE,
		clientName: `nyamelia admin [${import.meta.dev ? 'development' : 'by amelia winters'}]`,
	},
	async onSuccess(event, { user }) {
		if (String(user.id) !== process.env.MASTODON_ACCOUNT_ID) {
			await $fetch('https://services.nyamelia.workers.dev/internal/notify', {
				method: 'POST',
				body: {
					title: 'unauthorized admin login attempt',
					message: `mastodon user @${user.acct} (id ${user.id}) tried to log in`,
					priority: 'urgent',
					tags: ['rotating_light'],
				},
				headers: {
					'x-interop-key': process.env.INTEROP_KEY ?? '',
				},
			});

			return sendRedirect(event, '/?error=unauthorized');
		}

		await setUserSession(event, {
			user: {
				id: user.id,
				username: user.username,
				avatar: user.avatar,
			},
		});

		// @ts-expect-error
		const redirectCookie = getCookie(event, 'post-login-redirect');
		// @ts-expect-error
		deleteCookie(event, 'post-login-redirect');

		return sendRedirect(event, redirectCookie || '/app');
	},
	onError(event, error) {
		console.error('mastodon oauth error:', error);
		return sendRedirect(event, '/?error=oauth_failed');
	},
});
