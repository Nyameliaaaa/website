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
				<p>{{ length }}/500</p>
			</div>
		</div>

		<Turnstile ref="turnstileRef" name="turnstileToken" />

		<SubmitButton
			:mutation-status="mutationStatus"
			action-text="ask :3"
			loading-text="asking :3"
			done-text="asked! sending u back in a bit ^^"
		/>
	</form>
</template>

<script setup lang="ts">
import Field from '$components/ui/forms/Field.vue';
import SubmitButton from '$components/ui/forms/SubmitButton.vue';
import Turnstile from '$components/ui/forms/Turnstile.vue';
import { useFormSubmit } from '$composables/useFormSubmit';
import { useMutation } from '$composables/useMutation';
import { toTypedSchema } from '@vee-validate/zod';
import { askSchema, type POSTAsk } from '@website/contracts';
import { navigate } from 'astro:transitions/client';
import { useForm } from 'vee-validate';
import { computed, ref } from 'vue';

const { mutate } = useMutation<POSTAsk>('asks');

const { handleSubmit, values } = useForm({
	validationSchema: toTypedSchema(askSchema),
	initialValues: {
		name: '',
		message: '',
	},
});

const length = computed(() => values.message?.length);

const turnstileRef = ref<InstanceType<typeof Turnstile>>();

const { status: mutationStatus, execute } = useFormSubmit<POSTAsk>(values => mutate(values), {
	onSuccess: () => {
		setTimeout(() => {
			navigate('/asks');
		}, 3000);
	},
	onError: () => turnstileRef.value?.reset(),
});

const submit = handleSubmit(async values => {
	await execute(values);
});
</script>
