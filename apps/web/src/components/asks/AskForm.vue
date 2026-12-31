<template>
	<FormWithTurnstile>
		<div class="mb-2 flex flex-col gap-3">
			<Field label="name" name="name" placeholder="your name" v-bind="askInfo.name" />

			<Field
				label="question"
				description="keep it nice :P i may not answer ur question otherwise"
				name="message"
				placeholder="what do u wanna ask :p"
				is-text-area
				v-bind="askInfo.message"
			/>
		</div>
	</FormWithTurnstile>
</template>

<script setup lang="ts">
import Field from '$components/forms/Field.vue';
import FormWithTurnstile from '$components/forms/FormWithTurnstile.vue';
import { useFormMutation } from '$composables/useFormMutation';
import { askInfo, askSchema } from '@website/contracts';
import { navigate } from 'astro:transitions/client';

useFormMutation(
	askSchema,
	'asks',
	{ name: '', message: '' },
	{
		button: {
			idleText: 'ask :3',
			idleIcon: 'message-question',
			loadingText: 'asking :3',
		},
		successMessage: 'asked! sending u back in a bit ^^',
		errorMessages: { DISABLED_FORM: 'interesting question, how about no?' },
		onSuccess: () => {
			setTimeout(() => navigate('/asks'), 3000);
		},
	}
);
</script>
