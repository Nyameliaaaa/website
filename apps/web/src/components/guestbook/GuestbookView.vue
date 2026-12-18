<template>
	<AsyncState :loading="loading" :error="error" :empty="data?.data.length === 0">
		<Paginator v-if="data" :items="data.data" :amount="10">
			<template #default="{ item }">
				<GuestbookNote :note="item" :clamp="limitItems" />
			</template>
		</Paginator>
	</AsyncState>
</template>

<script setup lang="ts">
const props = defineProps<{
	limitItems?: boolean;
}>();

import GuestbookNote from '$components/guestbook/GuestbookNote.vue';
import AsyncState from '$components/ui/AsyncState.vue';
import Paginator from '$components/ui/Paginator.vue';
import { useWorker } from '$composables/useWorker';
import type { GETGuestbook } from '@website/contracts';
import { onMounted } from 'vue';

const { loading, error, data, useFetch } = useWorker<GETGuestbook>('guestbook');
const handler = (data: GETGuestbook) => (props.limitItems ? { ...data, data: data.data.slice(0, 5) } : data);

onMounted(() => useFetch({ handler }));
</script>
