<template>
	<div>
		<div class="bg-ctp-mantle">
			<header class="mx-auto max-w-6xl px-2 py-4 md:px-0">
				<nav class="flex flex-row justify-between">
					<a href="/app"><span class="text-2xl font-bold text-ctp-pink">nyamelia admin</span></a>
					<button
						class="cursor-pointer font-semibold transition-colors duration-300 hover:text-ctp-red"
						@click="logout"
					>
						log out
					</button>
				</nav>
			</header>
		</div>
		<div class="bg-ctp-base">
			<div class="mx-auto max-w-6xl px-2 py-4 md:px-0">
				<slot />
			</div>

			<footer class="mx-auto max-w-6xl border-t-2 border-ctp-surface0 px-2 py-4 md:px-0">
				<nav class="dividie-ctp-surface0 flex flex-row justify-around">
					<a
						target="_blank"
						rel="noopener noreferrer"
						href="https://dash.cloudflare.com/e30baf5265443619c272a798e4c4240e/workers/d1/databases/58e824e7-896f-4f92-b910-9cfedf7c364b/console"
						class="p-1 transition-colors duration-200 hover:bg-ctp-surface0"
					>
						d1 access</a
					>

					<a
						target="_blank"
						rel="noopener noreferrer"
						href="https://nyamelia.is-immensely.gay"
						class="p-1 transition-colors duration-200 hover:bg-ctp-surface0"
						>website</a
					>
				</nav>
			</footer>
		</div>
	</div>
</template>

<script setup lang="ts">
const { clear } = useUserSession();

const logout = async () => {
	await clear();
	await navigateTo('/');
};
</script>
