<template>
	<form novalidate @submit.prevent="form.submit">
		<div class="flex flex-col gap-2">
			<slot />

			<Turnstile :ref="el => (form.turnstileRef.value = el as any)" />
			<SubmitButton />
		</div>
		<slot name="after" />
	</form>
</template>

<script setup lang="ts">
import SubmitButton from '$components/forms/SubmitButton.vue';
import Turnstile from '$components/forms/Turnstile.vue';
import { useFormState } from '$composables/useFormMutation';

const form = useFormState();
</script>
