<template>
	<nav class="hidden h-full bg-ctp-mantle lg:flex lg:flex-col lg:gap-1 lg:px-4 lg:py-4">
		<a href="/app"><span class="text-2xl font-bold text-ctp-pink">nyamelia admin</span></a>

		<hr class="my-2 border border-ctp-surface0" />

		<NuxtLink
			v-for="link in links"
			:key="link.to"
			:to="link.to"
			class="flex items-center gap-2 rounded px-3 py-2 font-medium transition-colors duration-300 hover:bg-ctp-surface0 hover:text-ctp-pink"
			active-class="bg-ctp-pink text-ctp-crust"
			exact-active-class="bg-ctp-pink text-ctp-crust"
		>
			<Icon :name="link.icon" />
			{{ link.label }}
		</NuxtLink>
		<hr class="my-2 border border-ctp-surface0" />
		<button
			class="flex items-center gap-2 rounded px-3 py-2 font-medium transition-colors duration-300 hover:bg-ctp-surface0 hover:text-ctp-red"
			@click="logout"
		>
			<Icon name="mdi:logout" size="20" />
			log out
		</button>
	</nav>

	<TransitionRoot :show="open" as="template">
		<Dialog class="relative z-50 lg:hidden" @close="open = false">
			<TransitionChild
				as="template"
				enter="transition-opacity ease-linear duration-200"
				enter-from="opacity-0"
				enter-to="opacity-100"
				leave="transition-opacity ease-linear duration-200"
				leave-from="opacity-100"
				leave-to="opacity-0"
			>
				<div class="fixed inset-0 bg-ctp-crust/70" />
			</TransitionChild>

			<TransitionChild
				as="template"
				enter="transition ease-in-out duration-200 transform"
				enter-from="-translate-x-full"
				enter-to="translate-x-0"
				leave="transition ease-in-out duration-200 transform"
				leave-from="translate-x-0"
				leave-to="-translate-x-full"
			>
				<DialogPanel class="fixed inset-y-0 left-0 flex w-64 flex-col gap-1 bg-ctp-mantle p-4">
					<button class="mb-2 self-end p-1" @click="close">
						<Icon name="mdi:close" size="24" />
					</button>

					<hr class="my-2 border border-ctp-surface0" />

					<NuxtLink
						v-for="link in links"
						:key="link.to"
						:to="link.to"
						class="flex items-center gap-2 rounded px-3 py-2 font-medium transition-colors duration-300 hover:bg-ctp-surface0 hover:text-ctp-pink"
						active-class="bg-ctp-pink text-ctp-crust"
						exact-active-class="bg-ctp-pink text-ctp-crust"
						@click="close"
					>
						<Icon :name="link.icon" />
						{{ link.label }}
					</NuxtLink>

					<hr class="my-2 border border-ctp-surface0" />

					<a
						v-for="link in mobile"
						:key="link.href"
						:href="link.href"
						rel="noopener noreferrer"
						target="_blank"
						class="flex cursor-pointer items-center gap-2 rounded px-3 py-2 font-medium transition-colors duration-300 hover:bg-ctp-surface0 hover:text-ctp-pink"
					>
						<Icon :name="link.icon" />
						{{ link.label }}
					</a>
				</DialogPanel>
			</TransitionChild>
		</Dialog>
	</TransitionRoot>
</template>

<script setup lang="ts">
import { Dialog, DialogPanel, TransitionRoot, TransitionChild } from '@headlessui/vue';

const open = defineModel<boolean>('open', { default: false });

const links = [
	{ to: '/app/guestbook', label: 'guestbook', icon: 'mdi:comment-text-multiple-outline' },
	{ to: '/app/asks', label: 'asks', icon: 'mdi:message-question-outline' },
	{ to: '/app/messages', label: 'messages', icon: 'mdi:envelope-outline' },
	{ to: '/app/statuses', label: 'statuses', icon: 'mdi:chat-outline' },
	{ to: '/app/settings', label: 'settings', icon: 'mdi:settings-outline' },
];

const mobile = [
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

const close = () => {
	open.value = false;
};

const { clear } = useUserSession();

const logout = async () => {
	await clear();
	await navigateTo('/');
};
</script>
