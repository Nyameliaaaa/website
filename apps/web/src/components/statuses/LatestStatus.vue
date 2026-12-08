<template>
	<AsyncState :loading="loading" :error="error" :empty="false">
		<div
			v-if="data"
			class="flex flex-col rounded-lg border-2 border-dashed border-ctp-base bg-ctp-mantle px-4 py-2 md:flex-row md:items-center md:justify-between dark:bg-ctp-crust"
		>
			<p :class="leadText">{{ data.text }}</p>
			<p :class="[caption, 'text-right']">
				<time :datetime="data.createdAt">
					{{
						new Date(data.createdAt)
							.toLocaleDateString('en-us', {
								year: 'numeric',
								month: 'short',
								day: 'numeric',
							})
							.toLowerCase()
					}}
				</time>
				<span aria-hidden> • </span>
				<a href="/statuses" :class="link">see all statuses</a>
			</p>
		</div>
	</AsyncState>
</template>

<script setup lang="ts">
const props = defineProps<{
	limitItems?: boolean;
}>();

import AsyncState from '$components/ui/AsyncState.vue';
import { useWorker } from '$composables/useWorker';
import { caption, leadText, link } from '$lib/classes';
import type { GETStatusLatest } from '@website/contracts';
import { onMounted } from 'vue';

const { loading, error, data, useFetch } = useWorker<GETStatusLatest>('statuses/latest');

onMounted(() => useFetch());
</script>
