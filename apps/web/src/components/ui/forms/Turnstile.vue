<!-- components/ui/forms/Turnstile.vue -->
<template>
	<div class="my-2 w-1/2">
		<div :id="elementId"></div>
	</div>
</template>

<script setup lang="ts">
import { useField } from 'vee-validate';
import { useTurnstile } from '$composables/useTurnstile';
import { watch } from 'vue';

const props = defineProps<{ name: string }>();

const elementId = `turnstile-${props.name}`;
const { value } = useField<string>(() => props.name);
const { token, reset } = useTurnstile(elementId);

watch(token, val => {
	value.value = val;
});

defineExpose({ reset });
</script>
