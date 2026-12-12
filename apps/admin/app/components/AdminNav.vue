<template>
	<nav class="hidden bg-ctp-mantle lg:flex lg:flex-col lg:gap-1 lg:py-4 lg:pr-4">
		<NuxtLink
			v-for="link in links"
			:key="link.to"
			:to="link.to"
			class="flex items-center gap-2 rounded px-3 py-2 text-sm font-medium transition-colors duration-300 hover:bg-ctp-surface0 hover:text-ctp-pink"
			active-class="bg-ctp-pink text-ctp-crust"
			exact-active-class="bg-ctp-pink text-ctp-crust"
		>
			<Icon :name="link.icon" />
			{{ link.label }}
		</NuxtLink>
	</nav>
</template>

<script setup lang="ts">
const links = [
	{ to: '/app/guestbook', label: 'guestbook', icon: 'mdi:comment-text-multiple-outline' },
	{ to: '/app/asks', label: 'asks', icon: 'mdi:message-question-outline' },
	{ to: '/app/messages', label: 'messages', icon: 'mdi:envelope' },
	{ to: '/app/statuses', label: 'statuses', icon: 'mdi:chat-outline' },
	{ to: '/app/settings', label: 'settings', icon: 'mdi:settings' },
];
</script>
