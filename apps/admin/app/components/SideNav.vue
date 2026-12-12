<template>
	<nav class="hidden h-full bg-ctp-mantle lg:flex lg:flex-col lg:gap-1 lg:px-4 lg:py-4">
		<a
			v-for="link in links"
			:key="link.href"
			:href="link.href"
			rel="noopener noreferrer"
			target="_blank"
			class="flex cursor-pointer items-center gap-2 rounded px-3 py-2 font-medium transition-colors duration-300 hover:bg-ctp-surface0 hover:text-ctp-pink"
		>
			<Icon :name="link.icon" />
			{{ link.label }}
		</a>
	</nav>
</template>

<script setup lang="ts">
interface ExternalLink {
	href: string;
	label: string;
	icon: string;
}

defineProps<{
	links: ExternalLink[];
}>();
</script>
