<template>
	<AsyncState :loading="loading" :error="error" :empty="false">
		<GuestbookNote v-if="data" :note="data" />
	</AsyncState>

	<hr class="my-2 border border-dashed border-ctp-crust" />

	<Turnstile ref="turnstileRef" name="turnstileToken" />

	<form novalidate @submit.prevent="submit">
		<div class="mb-4 w-full">
			<Field label="message" id="message" name="message" placeholder="what's wrong w this note" is-text-area required />
		</div>

		<SubmitButton
			:mutation-status="mutationStatus"
			action-text="report"
			loading-text="reporting :3"
			done-text="reported! sending u back in a bit ^^"
			@submit="submit"
		/>
	</form>
</template>

<script setup lang="ts">
import GuestbookNote from '$components/guestbook/GuestbookNote.vue';
import AsyncState from '$components/ui/AsyncState.vue';
import Field from '$components/ui/forms/Field.vue';
import SubmitButton from '$components/ui/forms/SubmitButton.vue';
import Turnstile from '$components/ui/forms/Turnstile.vue';
import { useFormSubmit } from '$composables/useFormSubmit';
import { useMutation } from '$composables/useMutation';
import { useWorker } from '$composables/useWorker';
import { toTypedSchema } from '@vee-validate/zod';
import { postGuestbookReportSchema, type GETGuestbookID, type POSTGuestbookIDReport } from '@website/contracts';
import { navigate } from 'astro:transitions/client';
import { useForm } from 'vee-validate';
import { onMounted, ref } from 'vue';

const id = new URLSearchParams(window.location.search).get('id');
const { loading, error, data, useFetch } = useWorker<GETGuestbookID>(`guestbook/${id}`);

const { mutate } = useMutation<POSTGuestbookIDReport>(`guestbook/${id}/report`);

const { handleSubmit } = useForm({
	validationSchema: toTypedSchema(postGuestbookReportSchema),
	initialValues: {
		message: '',
	},
});

const turnstileRef = ref<InstanceType<typeof Turnstile>>();

const { status: mutationStatus, execute } = useFormSubmit<POSTGuestbookIDReport>(values => mutate(values), {
	onSuccess: () => {
		setTimeout(() => {
			navigate('/guestbook');
		}, 3000);
	},
});

const submit = handleSubmit(async values => {
	await execute(values);
});

onMounted(() => useFetch());
</script>
