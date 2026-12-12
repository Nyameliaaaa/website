<template>
	<div>
		<div class="bg-ctp-mantle">
			<header class="grid grid-cols-1 px-2 md:px-0 lg:grid-cols-[1fr_min(calc(100%-1rem),72rem)_1fr]">
				<div></div>
				<nav class="flex flex-row justify-between px-2 py-4">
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
			<div class="grid grid-cols-1 px-2 md:px-0 lg:grid-cols-[1fr_min(calc(100%-1rem),72rem)_1fr]">
				<AdminNav />
				<div class="lg:col-start-2">
					<slot />
				</div>
				<slot name="right" />
			</div>

			<footer class="mt-2 grid grid-cols-1 px-2 md:px-0 lg:grid-cols-[1fr_min(calc(100%-1rem),72rem)_1fr]">
				<div></div>
				<nav class="dividie-ctp-surface0 flex flex-row justify-around border-t-2 border-ctp-surface0 px-2 py-4">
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
