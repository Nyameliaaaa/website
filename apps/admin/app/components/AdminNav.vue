<template>
	<nav class="hidden lg:flex lg:flex-col lg:gap-1 lg:py-4 lg:pr-4">
		<NuxtLink
			v-for="link in links"
			:key="link.to"
			:to="link.to"
			class="flex items-center gap-2 rounded px-3 py-2 text-sm font-medium transition-colors"
			active-class="bg-ctp-surface0 text-ctp-pink"
			exact-active-class="bg-ctp-surface0 text-ctp-pink"
		>
			<Icon :name="link.icon" />
			{{ link.label }}
		</NuxtLink>
	</nav>
</template>

<script setup lang="ts">
const links = [
	{ to: '/guestbook', label: 'guestbook', icon: 'uil:comment-alt-notes' },
	{ to: '/asks', label: 'asks', icon: 'uil:question-circle' },
	{ to: '/messages', label: 'messages', icon: 'uil:envelope' },
	{ to: '/statuses', label: 'statuses', icon: 'uil:chat-bubble-user' },
	{ to: '/settings', label: 'settings', icon: 'uil:setting' },
];
</script>
