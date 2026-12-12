<template>
	<div class="flex h-dvh flex-col xl:h-screen">
		<div class="top-0 z-10 bg-ctp-mantle max-xl:sticky xl:bg-ctp-crust">
			<header class="grid grid-cols-1 px-2 md:px-0 lg:grid-cols-[1fr_min(calc(100%-1rem),72rem)_1fr]">
				<nav class="flex flex-row items-center justify-between px-2 py-4 lg:col-start-2">
					<div class="flex place-items-center items-center gap-3">
						<button class="flex items-center justify-center p-1 lg:hidden" @click="navOpen = true">
							<Icon name="mdi:menu" size="24" />
						</button>
						<a href="/app"><span class="text-2xl font-bold text-ctp-pink">nyamelia admin</span></a>
					</div>
					<button
						class="flex cursor-pointer items-center gap-2 font-semibold transition-colors duration-300 hover:text-ctp-red"
						@click="logout"
					>
						<Icon name="mdi:logout" size="20" />
						log out
					</button>
				</nav>
			</header>
		</div>
		<div class="h-full bg-ctp-base">
			<div
				class="grid h-full grid-cols-1 grid-rows-[1fr] items-stretch px-2 md:px-0 lg:grid-cols-[1fr_min(calc(100%-1rem),72rem)_1fr]"
			>
				<AdminNav v-model:open="navOpen" />

				<main class="h-full p-4 pb-24 xl:overflow-y-scroll">
					<slot />
				</main>

				<SideNav />
			</div>
		</div>
	</div>
</template>

<script setup lang="ts">
const { clear } = useUserSession();
const navOpen = ref(false);

const logout = async () => {
	await clear();
	await navigateTo('/');
};

const openModal = () => {
	navOpen.value = true;
};
</script>
