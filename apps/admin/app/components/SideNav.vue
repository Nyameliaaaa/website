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
const links = [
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
</script>
