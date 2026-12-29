<template>
	<div class="flex flex-col gap-2 md:flex-row md:items-center">
		<button
			type="submit"
			:class="[
				'rounded-md border-2 px-5 py-1 font-semibold motion-safe:transition-all motion-safe:duration-300',
				'max-md:flex max-md:w-full max-md:justify-center',
				isSubmitting
					? 'cursor-not-allowed! border-ctp-surface0 bg-ctp-crust'
					: 'cursor-pointer border-ctp-pink bg-ctp-mantle text-ctp-pink hover:bg-ctp-surface0',
			]"
			:disabled="isSubmitting"
			id="submit"
			:aria-describedby="errorMessage ? 'submit-desc' : undefined"
		>
			<div class="flex flex-row items-center gap-2">
				<Icon
					:icon="`mdi:${isSubmitting ? 'loading' : idleIcon}`"
					:class="{ 'animate-spin': isSubmitting }"
					size="20"
				/>
				<span>{{ isSubmitting ? loadingText : idleText }}</span>
			</div>
		</button>

		<Transition mode="out-in">
			<p v-if="errorMessage" class="text-sm font-medium text-ctp-maroon" id="submit-desc" aria-live="polite">
				{{ errorMessage }}
			</p>
		</Transition>
	</div>
</template>

<script setup lang="ts">
import { useSubmitState } from '$composables/useFormMutation';
import { Icon } from '@iconify/vue';
import { useFormContext } from 'vee-validate';
import { computed } from 'vue';

const { status, errorText, idleText, idleIcon, loadingText } = useSubmitState();
const { isSubmitting, errors, submitCount } = useFormContext();

const errorMessage = computed(() => {
	if (status.value === 'success') return null;
	if (status.value === 'error') return errorText.value;

	const fields = Object.keys(errors.value);
	if (!submitCount.value || !fields.length) return null;

	return fields.length === 1 && errors.value.turnstileToken
		? "something's fishy about this, are you a fishmonger?"
		: 'check the fields and try again!';
});
</script>
