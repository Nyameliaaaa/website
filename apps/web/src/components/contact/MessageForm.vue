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
import Field from '$components/ui/forms/Field.vue';
import SubmitButton from '$components/ui/forms/SubmitButton.vue';
import Turnstile from '$components/ui/forms/Turnstile.vue';
import { useFormSubmit } from '$composables/useFormSubmit';
import { useMutation } from '$composables/useMutation';
import { toTypedSchema } from '@vee-validate/zod';
import { messageSchema, type POSTMessage } from '@website/contracts';
import { useForm } from 'vee-validate';
import { ref } from 'vue';

const { mutate } = useMutation<POSTMessage>('message');

const { handleSubmit, resetForm } = useForm({
	validationSchema: toTypedSchema(messageSchema),
	initialValues: {
		name: '',
		email: '',
		subject: '',
		message: '',
	},
});

const turnstileRef = ref<InstanceType<typeof Turnstile>>();

const { status: mutationStatus, execute } = useFormSubmit<POSTMessage>(values => mutate(values), {
	onSuccess: () => {
		setTimeout(() => {
			resetForm();
		}, 3000);
		mutationStatus.value = 'idle';
	},
	onError: () => turnstileRef.value?.reset(),
});

const submit = handleSubmit(async values => {
	await execute(values);
});
</script>
