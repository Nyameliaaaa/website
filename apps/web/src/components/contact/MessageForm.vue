<template>
	<form @submit.prevent="submit" novalidate>
		<div class="flex flex-col gap-2 lg:flex-row">
			<Field
				label="name"
				description="doesn't have to be your legal name"
				name="name"
				placeholder="your name"
				required
			/>

			<Field
				label="email"
				description="i need your email to respond"
				name="email"
				type="email"
				placeholder="hi@example.com"
				required
			/>
		</div>

		<div class="my-3 w-full">
			<Field name="subject" label="title" placeholder="what is the general Vibe(TM)" required />
		</div>

		<div class="my-3 w-full">
			<Field name="message" label="message" placeholder="what do u wanna say" is-text-area required />
		</div>

		<Turnstile ref="turnstileRef" name="turnstileToken" />

		<SubmitButton :mutation-status="mutationStatus" action-text="send :3" loading-text="sending :3" done-text="sent!" />
	</form>
</template>

<script setup lang="ts">
import Field from '$components/forms/Field.vue';
import SubmitButton from '$components/forms/SubmitButton.vue';
import Turnstile from '$components/forms/Turnstile.vue';
import { useFormSubmit } from '$composables/useFormSubmit';
import { useMutation } from '$composables/useMutation';
import { toTypedSchema } from '@vee-validate/zod';
import { messageSchema, withTurnstile, type WithTurnstileReturn } from '@website/contracts';
import { useForm } from 'vee-validate';
import { ref } from 'vue';

const { mutate, mutationError } = useMutation<WithTurnstileReturn<typeof messageSchema>>('message');

const { handleSubmit, resetForm } = useForm({
	validationSchema: toTypedSchema(withTurnstile(messageSchema)),
	initialValues: {
		payload: { name: '', email: '', subject: '', message: '' },
	},
});

const turnstileRef = ref<InstanceType<typeof Turnstile>>();

const { status: mutationStatus, execute } = useFormSubmit<WithTurnstileReturn<typeof messageSchema>>(
	values => mutate(values),
	{
		onSuccess: () => {
			setTimeout(() => {
				resetForm();
			}, 3000);
			turnstileRef.value?.reset();
			mutationStatus.value = 'idle';
		},
		onError: () => turnstileRef.value?.reset(),
		getErrorText: () => {
			if (mutationError.value === 'TURNSTILE_FAILED') {
				return "something's fishy about this, are you a fishmonger?";
			} else if (mutationError.value === 'DISABLED_FORM') {
				return 'amelia may not be messaged at the moment';
			}
		},
	}
);

const submit = handleSubmit(async values => {
	await execute(values);
});
</script>
