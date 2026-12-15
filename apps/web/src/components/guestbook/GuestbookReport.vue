<template>
	<AsyncState :loading="loading" :error="error" :empty="false">
		<GuestbookNote v-if="data" :note="data" />
	</AsyncState>

	<hr class="my-2 border border-dashed border-ctp-crust" />

	<form novalidate @submit.prevent="submit">
		<div class="mb-4 w-full">
			<Field label="message" id="message" name="message" placeholder="what's wrong w this note" is-text-area required />
		</div>

		<Turnstile ref="turnstileRef" name="turnstileToken" />

		<SubmitButton
			:mutation-status="mutationStatus"
			action-text="report"
			loading-text="reporting :3"
			done-text="reported! sending u back in a bit ^^"
			:error-text="errorText"
			@submit="submit"
		/>
	</form>
</template>

<script setup lang="ts">
import Field from '$components/forms/Field.vue';
import SubmitButton from '$components/forms/SubmitButton.vue';
import Turnstile from '$components/forms/Turnstile.vue';
import GuestbookNote from '$components/guestbook/GuestbookNote.vue';
import AsyncState from '$components/ui/AsyncState.vue';
import { useFormSubmit } from '$composables/useFormSubmit';
import { useMutation } from '$composables/useMutation';
import { useWorker } from '$composables/useWorker';
import { toTypedSchema } from '@vee-validate/zod';
import {
	postGuestbookReportSchema,
	withTurnstile,
	type GETGuestbookID,
	type WithTurnstileReturn,
} from '@website/contracts';
import { navigate } from 'astro:transitions/client';
import { useForm } from 'vee-validate';
import { onMounted, ref } from 'vue';

const id = new URLSearchParams(window.location.search).get('id');
const { loading, error, data, useFetch } = useWorker<GETGuestbookID>(`guestbook/${id}`);

const { mutate, mutationError } = useMutation<WithTurnstileReturn<typeof postGuestbookReportSchema>>(
	`guestbook/${id}/report`
);

const { handleSubmit } = useForm({
	validationSchema: toTypedSchema(withTurnstile(postGuestbookReportSchema)),
	initialValues: {
		payload: { message: '' },
	},
});

const turnstileRef = ref<InstanceType<typeof Turnstile>>();

const {
	status: mutationStatus,
	execute,
	errorText,
} = useFormSubmit<WithTurnstileReturn<typeof postGuestbookReportSchema>>(values => mutate(values), {
	onSuccess: () => {
		setTimeout(() => {
			navigate('/guestbook');
		}, 3000);
	},
	onError: () => turnstileRef.value?.reset(),
	getErrorText: () => {
		if (mutationError.value === 'TURNSTILE_FAILED') {
			return "something's fishy about this, are you a fishmonger?";
		} else if (mutationError.value === 'DISABLED_FORM') {
			return 'you may not report notes at this time due to Reasons(TM)';
		}
	},
});

const submit = handleSubmit(async values => {
	await execute(values);
});

onMounted(() => useFetch());
</script>
