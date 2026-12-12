<template>
	<nav class="hidden h-full bg-ctp-mantle lg:flex lg:flex-col lg:gap-1 lg:px-4 lg:py-4">
		<NuxtLink to="/app" class="text-2xl font-bold text-ctp-pink"> nyamelia admin </NuxtLink>

		<hr class="my-2 border border-ctp-surface0" />

		<NuxtLink
			v-for="link in navLinks"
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
			type="button"
			class="flex cursor-pointer items-center gap-2 rounded px-3 py-2 font-medium transition-colors duration-300 hover:bg-ctp-surface0 hover:text-ctp-red"
			@click="emit('logout')"
		>
			<Icon name="mdi:logout" size="20" />
			log out
		</button>
	</nav>

	<TransitionRoot :show="open" as="template">
		<Dialog class="relative z-50 lg:hidden" @close="close">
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
					<div class="flex items-center justify-between">
						<NuxtLink to="/app" class="text-xl font-bold text-ctp-pink" @click="close"> nyamelia admin </NuxtLink>
						<button
							type="button"
							aria-label="close navigation menu"
							class="cursor-pointer rounded p-1 transition-colors hover:bg-ctp-surface0"
							@click="close"
						>
							<Icon name="mdi:close" size="24" />
						</button>
					</div>

					<hr class="my-2 border border-ctp-surface0" />

					<NuxtLink
						v-for="link in navLinks"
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
						v-for="link in externalLinks"
						:key="link.href"
						:href="link.href"
						rel="noopener noreferrer"
						target="_blank"
						class="flex cursor-pointer items-center gap-2 rounded px-3 py-2 font-medium transition-colors duration-300 hover:bg-ctp-surface0 hover:text-ctp-pink"
						@click="close"
					>
						<Icon :name="link.icon" />
						{{ link.label }}
					</a>

					<hr class="my-2 border border-ctp-surface0" />

					<button
						type="button"
						class="flex cursor-pointer items-center gap-2 rounded px-3 py-2 font-medium transition-colors duration-300 hover:bg-ctp-surface0 hover:text-ctp-red"
						@click="handleLogout"
					>
						<Icon name="mdi:logout" size="20" />
						log out
					</button>
				</DialogPanel>
			</TransitionChild>
		</Dialog>
	</TransitionRoot>
</template>

<script setup lang="ts">
import { Dialog, DialogPanel, TransitionRoot, TransitionChild } from '@headlessui/vue';

interface ExternalLink {
	href: string;
	label: string;
	icon: string;
}

defineProps<{
	externalLinks: ExternalLink[];
}>();

const emit = defineEmits<{
	logout: [];
}>();

const open = defineModel<boolean>('open', { default: false });

const navLinks = [
	{ to: '/app/guestbook', label: 'guestbook', icon: 'mdi:comment-text-multiple-outline' },
	{ to: '/app/asks', label: 'asks', icon: 'mdi:message-question-outline' },
	{ to: '/app/messages', label: 'messages', icon: 'mdi:envelope-outline' },
	{ to: '/app/statuses', label: 'statuses', icon: 'mdi:chat-outline' },
	{ to: '/app/settings', label: 'settings', icon: 'mdi:settings-outline' },
];

const close = () => {
	open.value = false;
};

const handleLogout = () => {
	close();
	emit('logout');
};
</script>
