<template>
	<div class="flex flex-row items-center gap-2">
		<button
			type="submit"
			:class="[
				'accentedOutline rounded-md border-2 px-5 py-1 font-medium motion-safe:transition-all motion-safe:duration-300',
				{
					'cursor-pointer border-ctp-pink bg-ctp-mantle text-ctp-pink hover:bg-ctp-surface0':
						!isSubmitting && meta.valid,
					'cursor-not-allowed! border-ctp-surface0 bg-ctp-crust': isSubmitting || !meta.valid,
				},
			]"
			:disabled="isSubmitting || !meta.valid"
			id="submit"
			aria-describedby="submit-desc"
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
			<p v-if="statusMessage" :class="formFieldDesc" id="submit-desc" aria-live="polite">
				<span :class="statusMessage.error ? 'text-ctp-maroon' : 'text-ctp-green'">
					{{ statusMessage.text }}
				</span>
			</p>
		</Transition>
	</div>
</template>

<script setup lang="ts">
import { formFieldDesc } from '$lib/classes';
import { Icon } from '@iconify/vue';
import { useFormContext } from 'vee-validate';
import { computed } from 'vue';

const props = defineProps<{
	loadingText: string;
	idleIcon: string;
	idleText: string;
	successText: string;
	status: 'idle' | 'success' | 'error';
	errorText?: string;
}>();

const { isSubmitting, errors, submitCount, meta } = useFormContext();

const statusMessage = computed(() => {
	const isMissingTurnstile =
		submitCount.value > 0 && Object.keys(errors.value).length === 1 && errors.value.turnstileToken;
	const hasErrors = submitCount.value > 0 && Object.keys(errors.value).length;

	if (props.status === 'success') {
		return { text: props.successText, error: false };
	}

	if (props.status === 'error') {
		return { text: props.errorText || 'something went wrong!', error: true };
	}

	if (isMissingTurnstile) {
		return { text: "something's fishy about this, are you a fishmonger?", error: true };
	}

	if (hasErrors) {
		return { text: 'check the fields and try again!', error: true };
	}

	return null;
});

const canSubmit = computed(() => !isSubmitting.value && meta.value.valid);
const isDisabled = computed(() => isSubmitting.value || !meta.value.valid);
</script>
