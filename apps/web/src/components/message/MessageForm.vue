<template>
	<form @submit.prevent="submit" :class="`flex flex-col gap-2 ${isMessagesPage ? '' : 'not-prose'}`" novalidate>
		<div class="flex flex-col gap-2 lg:flex-row">
			<Field
				label="name"
				description="doesn't have to be your legal name"
				name="name"
				placeholder="your name"
				:required="messageInfo.name.required"
				:max-length="messageInfo.name.maxLength"
			/>

			<Field
				label="email"
				description="i need your email to respond"
				name="email"
				type="email"
				placeholder="hi@example.com"
				:required="messageInfo.email.required"
			/>
		</div>

		<div class="w-full">
			<Field
				name="subject"
				label="title"
				placeholder="what is the general Vibe(TM)"
				:required="messageInfo.subject.required"
				:max-length="messageInfo.subject.maxLength"
			/>
		</div>

		<div class="w-full">
			<Field
				name="message"
				label="message"
				placeholder="what do u wanna say"
				is-text-area
				:required="messageInfo.message.required"
				:max-length="messageInfo.message.maxLength"
			/>
		</div>

		<Turnstile ref="turnstileRef" name="turnstileToken" />

		<SubmitButton
			:status="status"
			idle-text="send :3"
			idle-icon="message-arrow-right"
			loading-text="sending :3"
			:success-text="isMessagesPage ? 'sent! sending you back in a bit ^^' : `sent!`"
			:error-text="errorText"
		/>
	</form>
</template>

<script setup lang="ts">
import Field from '$components/forms/Field.vue';
import SubmitButton from '$components/forms/SubmitButton.vue';
import Turnstile from '$components/forms/Turnstile.vue';
import { useFormMutation } from '$composables/useFormMutation';
import { messageInfo, messageSchema } from '@website/contracts';
import { navigate } from 'astro:transitions/client';

const props = withDefaults(defineProps<{ isMessagesPage?: boolean }>(), { isMessagesPage: false });

const { submit, status, errorText, turnstileRef, resetForm, resetTurnstile } = useFormMutation(
	messageSchema,
	'message',
	{ name: '', email: '', subject: '', message: '' },
	{
		onSuccess: () => {
			if (props.isMessagesPage) {
				setTimeout(() => navigate('/'), 3000);
			} else {
				setTimeout(() => {
					resetForm();
					resetTurnstile();
					turnstileRef.value?.reset();
					status.value = 'idle';
				}, 3000);
			}
		},
		getErrorText: code => {
			if (code === 'TURNSTILE_FAILED') return "something's fishy about this, are you a fishmonger?";
			if (code === 'DISABLED_FORM') return 'amelia may not be messaged at the moment';
		},
	}
);
</script>
