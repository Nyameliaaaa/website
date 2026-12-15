<template>
	<form @submit.prevent="submit" novalidate>
		<div class="mb-4 flex flex-col gap-3">
			<Field label="name" name="name" placeholder="your name" />

			<div class="w-full">
				<Field
					label="question"
					description="keep it nice :P i may not answer ur question otherwise"
					name="message"
					placeholder="what do u wanna ask :p"
					is-text-area
					required
				/>
			</div>
		</div>

		<Turnstile ref="turnstileRef" name="turnstileToken" />

		<SubmitButton
			:mutation-status="mutationStatus"
			action-text="ask :3"
			loading-text="asking :3"
			done-text="asked! sending u back in a bit ^^"
			:error-text="errorText"
		/>
	</form>
</template>

<script setup lang="ts">
import Field from '$components/forms/Field.vue';
import SubmitButton from '$components/forms/SubmitButton.vue';
import Turnstile from '$components/forms/Turnstile.vue';
import { useFormSubmit } from '$composables/useFormSubmit';
import { useMutation } from '$composables/useMutation';
import { toTypedSchema } from '@vee-validate/zod';
import { askSchema, withTurnstile, type WithTurnstileReturn } from '@website/contracts';
import { navigate } from 'astro:transitions/client';
import { useForm } from 'vee-validate';
import { ref } from 'vue';

const { mutate, mutationError } = useMutation<WithTurnstileReturn<typeof askSchema>>('asks');

const { handleSubmit, values } = useForm({
	validationSchema: toTypedSchema(withTurnstile(askSchema)),
	initialValues: {
		payload: {
			name: '',
			message: '',
		},
	},
});

const turnstileRef = ref<InstanceType<typeof Turnstile>>();

const {
	status: mutationStatus,
	execute,
	errorText,
} = useFormSubmit<WithTurnstileReturn<typeof askSchema>>(values => mutate(values), {
	onSuccess: () => {
		setTimeout(() => {
			navigate('/asks');
		}, 3000);
	},
	onError: () => turnstileRef.value?.reset(),
	getErrorText: () => {
		if (mutationError.value === 'TURNSTILE_FAILED') {
			return "something's fishy about this, are you a fishmonger?";
		} else if (mutationError.value === 'DISABLED_FORM') {
			return 'interesting question, how about no?';
		}
	},
});

const submit = handleSubmit(async values => {
	await execute(values);
});
</script>
