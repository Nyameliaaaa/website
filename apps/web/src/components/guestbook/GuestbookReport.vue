<template>
	<AsyncState :loading="loading" :error="error" :empty="false">
		<template #error><GuestbookNote :note="failedFetchNote" /></template>

		<GuestbookNote v-if="data" :note="data" :no-report="true" />
	</AsyncState>

	<hr class="my-2 border border-dashed border-ctp-crust" />

	<form novalidate @submit.prevent="submit">
		<div class="mb-4 w-full">
			<Field
				label="reason"
				id="message"
				name="message"
				placeholder="what's wrong w this note"
				is-text-area
				:required="guestbookReportInfo.message.required"
				:max-length="guestbookReportInfo.message.maxLength"
			/>
		</div>

		<Turnstile ref="turnstileRef" name="turnstileToken" />

		<SubmitButton
			:status="status"
			idle-text="report"
			idle-icon="report"
			loading-text="reporting :3"
			successText="reported! sending u back in a bit ^^"
			:error-text="errorText"
		/>
	</form>
</template>

<script setup lang="ts">
import Field from '$components/forms/Field.vue';
import SubmitButton from '$components/forms/SubmitButton.vue';
import Turnstile from '$components/forms/Turnstile.vue';
import GuestbookNote from '$components/guestbook/GuestbookNote.vue';
import AsyncState from '$components/ui/AsyncState.vue';
import { useWorker } from '$composables/useWorker';
import { useFormMutation } from '@/composables/useFormMutation';
import { guestbookReportInfo, postGuestbookReportSchema, type GETGuestbookID } from '@website/contracts';
import { navigate } from 'astro:transitions/client';
import { onMounted } from 'vue';

const id = new URLSearchParams(window.location.search).get('id');
const { loading, error, data, useFetch } = useWorker<GETGuestbookID>(`guestbook/${id}`);
const failedFetchNote: GETGuestbookID = {
	id: 0,
	name: 'the guestbook',
	message: "couldn't find this one, might've been eaten",
	borderColor: 'pink',
	createdAt: new Date().toISOString(),
	url: null,
	ameliaReply: null,
};

const { submit, status, errorText, turnstileRef } = useFormMutation(
	postGuestbookReportSchema,
	`guestbook/${id}/report`,
	{ message: '' },
	{
		onSuccess: () => {
			setTimeout(() => navigate('/guestbook'), 3000);
		},
		getErrorText: code => {
			if (code === 'TURNSTILE_FAILED') return "something's fishy about this, are you a fishmonger?";
			if (code === 'DISABLED_FORM') return 'you may not report notes at this time due to Reasons(TM)';
			if (code === 'ENTRY_NOT_FOUND' || code === 'INVALID_ID') return 'you may not report nothing. literally 1984';
		},
	}
);

onMounted(() => useFetch());
</script>
