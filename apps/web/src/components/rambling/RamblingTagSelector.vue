<template>
	<BaseSelect id="tag-select" :model-value="current" :options="tags" @update:model-value="navigate" />
</template>

<script setup lang="ts">
import BaseSelect from '$components/ui/BaseSelect.vue';
import { navigate } from 'astro:transitions/client';

const props = defineProps<{
	current?: string;
	tags: { label: string; value: string }[];
}>();
</script>
