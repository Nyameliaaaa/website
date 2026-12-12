<template>
	<div class="flex h-dvh flex-col overflow-hidden xl:h-screen">
		<div class="top-0 z-10 bg-ctp-mantle max-xl:sticky xl:hidden">
			<header class="grid grid-cols-1 px-2 md:px-0 lg:grid-cols-[1fr_min(calc(100%-1rem),72rem)_1fr]">
				<nav class="flex flex-row items-center justify-between px-2 py-4 lg:col-start-2">
					<div class="flex items-center gap-3">
						<button
							type="button"
							aria-label="open navigation menu"
							class="flex cursor-pointer items-center justify-center rounded p-1 transition-colors hover:bg-ctp-surface0 lg:hidden"
							@click="navOpen = true"
						>
							<Icon name="mdi:menu" size="24" />
						</button>
						<NuxtLink to="/app" class="text-2xl font-bold text-ctp-pink"> nyamelia admin </NuxtLink>
					</div>

					<button
						type="button"
						class="flex cursor-pointer items-center gap-2 font-semibold transition-colors duration-300 hover:text-ctp-red"
						@click="logout"
					>
						<Icon name="mdi:logout" size="20" />
						log out
					</button>
				</nav>
			</header>
		</div>

		<div class="min-h-0 flex-1 bg-ctp-base">
			<div
				class="grid h-full min-h-0 grid-cols-1 grid-rows-[1fr] items-stretch px-2 md:px-0 lg:grid-cols-[1fr_min(calc(100%-1rem),72rem)_1fr]"
			>
				<MainNav v-model:open="navOpen" :external-links="externalLinks" @logout="logout" />

				<main class="min-h-0 overflow-y-auto p-4 xl:overflow-y-scroll">
					<slot />
				</main>

				<SideNav :links="externalLinks" />
			</div>
		</div>
	</div>
</template>

<script setup lang="ts">
const { clear } = useUserSession();
const navOpen = ref(false);

const externalLinks = [
	{
		href: 'https://dash.cloudflare.com/e30baf5265443619c272a798e4c4240e/workers/d1/databases/58e824e7-896f-4f92-b910-9cfedf7c364b/console',
		label: 'd1 access',
		icon: 'mdi:database-outline',
	},
	{
		href: 'https://nyamelia.is-immensely.gay',
		label: 'website',
		icon: 'mdi:web',
	},
];

const logout = async () => {
	await clear();
	await navigateTo('/');
};
</script>
