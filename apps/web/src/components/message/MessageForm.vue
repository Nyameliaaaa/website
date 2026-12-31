<template>
	<FormWithTurnstile :class="{ 'not-prose': !isMessagesPage }">
		<FieldRow>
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
		</FieldRow>

		<Field
			label="title"
			name="subject"
			placeholder="what is the general Vibe(TM)"
			:required="messageInfo.subject.required"
			:max-length="messageInfo.subject.maxLength"
		/>

		<Field
			label="message"
			name="message"
			placeholder="what do u wanna say"
			is-text-area
			:required="messageInfo.message.required"
			:max-length="messageInfo.message.maxLength"
		/>
	</FormWithTurnstile>
</template>

<script setup lang="ts">
import Field from '$components/forms/Field.vue';
import FieldRow from '$components/forms/FieldRow.vue';
import FormWithTurnstile from '$components/forms/FormWithTurnstile.vue';
import { useFormMutation } from '$composables/useFormMutation';
import { messageInfo, messageSchema } from '@website/contracts';
import { navigate } from 'astro:transitions/client';

const props = withDefaults(defineProps<{ isMessagesPage?: boolean }>(), { isMessagesPage: false });

const { reset } = useFormMutation(
	messageSchema,
	'message',
	{ name: '', email: '', subject: '', message: '' },
	{
		button: {
			idleText: 'send :3',
			idleIcon: 'message-arrow-right-outline',
			loadingText: 'sending :3',
		},
		successMessage: props.isMessagesPage ? 'sent! sending you back in a bit ^^' : 'sent!',
		errorMessages: { DISABLED_FORM: 'amelia may not be messaged at the moment' },
		onSuccess: () => {
			setTimeout(() => (props.isMessagesPage ? navigate('/') : reset()), 3000);
		},
	}
);
</script>
