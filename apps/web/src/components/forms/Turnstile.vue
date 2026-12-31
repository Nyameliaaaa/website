<template>
	<div ref="el" :class="maxWidth ? 'w-full' : 'w-full md:w-1/2'"></div>
</template>

<script setup lang="ts">
import { useField } from 'vee-validate';
import { onBeforeUnmount, onMounted, ref } from 'vue';

const props = withDefaults(defineProps<{ name?: string; maxWidth?: boolean }>(), {
	name: 'turnstileToken',
	maxWidth: false,
});
const { value } = useField<string>(() => props.name);

const el = ref<HTMLElement>();
let widgetId: string | undefined;
let interval: ReturnType<typeof setInterval> | undefined;

const render = () => {
	if (!window.turnstile || !el.value) return;
	clearInterval(interval);

	widgetId = window.turnstile.render(el.value, {
		sitekey: import.meta.env.PUBLIC_TURNSTILE_SITE_KEY,
		size: 'flexible',
		callback: (token: string) => (value.value = token),
		'expired-callback': () => (value.value = ''),
		'error-callback': () => (value.value = ''),
	});
};

onMounted(() => {
	interval = setInterval(render, 50);
});

onBeforeUnmount(() => {
	clearInterval(interval);
	if (widgetId) window.turnstile?.remove(widgetId);
});

defineExpose({
	reset: () => {
		value.value = '';
		if (widgetId) window.turnstile?.reset(widgetId);
	},
});
</script>
