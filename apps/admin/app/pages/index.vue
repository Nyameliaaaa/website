<template>
	<div class="flex h-screen w-screen items-center justify-center bg-ctp-crust">
		<div class="min-w-86 rounded-md border-2 border-ctp-surface0 bg-ctp-mantle p-4">
			<div class="mb-6">
				<h1 class="text-2xl font-bold text-ctp-pink">nyamelia admin</h1>
				<p class="mt-2 font-medium">you are currently not signed in!</p>
			</div>

			<div
				class="my-6 rounded-md border-2 border-ctp-red bg-ctp-surface0 p-2 font-semibold text-ctp-maroon"
				v-if="error"
			>
				something went wrong!
			</div>

			<a
				class="rounded-md bg-ctp-crust p-2 font-semibold text-ctp-pink transition-colors duration-300 hover:bg-ctp-surface0"
				href="/auth/mastodon"
				>sign in with mastodon</a
			>
		</div>
	</div>
</template>

<script setup lang="ts">
definePageMeta({
	layout: false,
});

const route = useRoute();
const error = route.query.error;

if (route.query.redirect) {
	useCookie('post-login-redirect', { maxAge: 300 }).value = String(route.query.redirect);
}
</script>
