import { createError, sendRedirect } from 'nuxt/server';

export default defineOAuthMastodonEventHandler({
	config: {
		instance: process.env.NUXT_OAUTH_MASTODON_INSTANCE,
		clientName: `nyamelia admin [${import.meta.dev ? 'development' : 'by amelia winters'}]`,
	},
	async onSuccess(event, { user }) {
		if (String(user.id) !== process.env.MASTODON_ACCOUNT_ID) {
			throw createError({
				statusCode: 403,
				statusMessage: 'you are not amelia',
			});
		}

		await setUserSession(event, {
			user: {
				id: user.id,
				username: user.username,
				avatar: user.avatar,
			},
		});

		return sendRedirect(event, '/app');
	},
	onError(event, error) {
		console.error('mastodon oauth error:', error);
		return sendRedirect(event, '/?error=mastodon');
	},
});
