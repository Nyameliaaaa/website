<template>
	<AsyncState :loading="loading" :error="error" :empty="false">
		<template #error><GuestbookNote :note="failedFetchNote" /></template>

		<GuestbookNote v-if="data" :note="data" :no-report="true" />
	</AsyncState>

	<hr class="my-2 border border-dashed border-ctp-crust" />

	<FormWithTurnstile>
		<Field
			label="reason"
			name="message"
			placeholder="what's wrong w this note"
			is-text-area
			v-bind="guestbookReportInfo.message"
		/>
	</FormWithTurnstile>
</template>

<script setup lang="ts">
import Field from '$components/forms/Field.vue';
import FormWithTurnstile from '$components/forms/FormWithTurnstile.vue';
import GuestbookNote from '$components/guestbook/GuestbookNote.vue';
import AsyncState from '$components/ui/AsyncState.vue';
import { useFormMutation } from '$composables/useFormMutation';
import { useWorker } from '$composables/useWorker';
import { guestbookReportInfo, postGuestbookReportSchema, type GETGuestbookID } from '@website/contracts';
import { navigate } from 'astro:transitions/client';
import { onMounted } from 'vue';

const id = new URLSearchParams(window.location.search).get('id');
const { loading, error, data, useFetch } = useWorker<GETGuestbookID>(`guestbook/${id}`);

const notFound = 'you may not report nothing. literally 1984';
const failedFetchNote: GETGuestbookID = {
	id: 0,
	name: 'the guestbook',
	message: "couldn't find this one, might've been eaten",
	borderColor: 'pink',
	createdAt: new Date().toISOString(),
	url: null,
	ameliaReply: null,
};

useFormMutation(
	postGuestbookReportSchema,
	`guestbook/${id}/report`,
	{ message: '' },
	{
		button: {
			idleText: 'report',
			idleIcon: 'report',
			loadingText: 'reporting :3',
			successText: 'reported! sending u back in a bit ^^',
		},
		errorMessages: {
			DISABLED_FORM: 'you may not report notes at this time due to Reasons(TM)',
			ENTRY_NOT_FOUND: notFound,
			INVALID_ID: notFound,
		},
		onSuccess: () => {
			setTimeout(() => navigate('/guestbook'), 3000);
		},
	}
);

onMounted(() => useFetch());
</script>
