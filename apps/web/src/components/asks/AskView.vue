<template>
	<AsyncState :loading="loading" :error="error" :empty="data?.data.length === 0">
		<Paginator v-if="data" :items="data.data">
			<template #default="{ item }">
				<Ask :item="item" />
			</template>
		</Paginator>
	</AsyncState>
</template>

<script setup lang="ts">
import Ask from '$components/asks/Ask.vue';
import AsyncState from '$components/ui/AsyncState.vue';
import Paginator from '$components/ui/Paginator.vue';
import { useWorker } from '$composables/useWorker';
import type { GETAsk } from '@website/contracts';
import { onMounted } from 'vue';

const { loading, error, data, useFetch } = useWorker<GETAsk>('asks');

onMounted(() => useFetch());
</script>
