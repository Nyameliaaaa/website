<template>
	<form @submit.prevent="submit" novalidate>
		<div class="mb-4 flex flex-col gap-3">
			<Field
				label="name"
				name="name"
				placeholder="your name"
				:required="askInfo.name.required"
				:max-length="askInfo.name.maxLength"
			/>

			<div class="w-full">
				<Field
					label="question"
					description="keep it nice :P i may not answer ur question otherwise"
					name="message"
					placeholder="what do u wanna ask :p"
					is-text-area
					:required="askInfo.message.required"
					:max-length="askInfo.message.maxLength"
				/>
			</div>
		</div>

		<Turnstile ref="turnstileRef" name="turnstileToken" />

		<SubmitButton
			:status="status"
			idle-text="ask :3"
			idle-icon="message-question"
			loading-text="asking :3"
			success-text="asked! sending u back in a bit ^^"
			:error-text="errorText"
		/>
	</form>
</template>

<script setup lang="ts">
import Field from '$components/forms/Field.vue';
import SubmitButton from '$components/forms/SubmitButton.vue';
import Turnstile from '$components/forms/Turnstile.vue';
import { useFormMutation } from '$composables/useFormMutation';
import { askInfo, askSchema } from '@website/contracts';
import { navigate } from 'astro:transitions/client';

const { submit, status, errorText, turnstileRef } = useFormMutation(
	askSchema,
	'asks',
	{ name: '', message: '' },
	{
		onSuccess: () => {
			setTimeout(() => navigate('/asks'), 3000);
		},
		getErrorText: code => {
			if (code === 'TURNSTILE_FAILED') return "something's fishy about this, are you a fishmonger?";
			if (code === 'DISABLED_FORM') return 'interesting question, how about no?';
		},
	}
);
</script>
