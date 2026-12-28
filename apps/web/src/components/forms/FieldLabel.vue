<template>
	<div class="w-full">
		<label :class="formFieldLabel" :for="name">
			{{ label }}
			<span v-if="required" :class="formFieldRequired">*</span>
			<span v-else :class="formFieldOptional">(optional)</span>
		</label>

		<p :id="`${name}-description`" :class="formFieldDesc">
			<span v-if="description">
				{{ description }}
			</span>
		</p>

		<div class="mt-2 mb-1">
			<div class="flex flex-col rounded-lg bg-ctp-mantle">
				<slot />
				<div v-if="charCount || error" class="flex flex-row gap-2 rounded-b-lg px-2 py-1 text-xs">
					<p
						v-if="charCount"
						:aria-live="charCount.nearLimit ? 'polite' : 'off'"
						:id="`${name}-char-count`"
						role="status"
						aria-atomic="true"
						:class="[
							{
								'text-ctp-subtext0': !charCount.nearLimit,
								'text-ctp-peach': charCount.nearLimit && !charCount.atLimit,
								'text-ctp-maroon': charCount.atLimit,
							},
						]"
					>
						{{ charCount.current }}/{{ charCount.max }} characters
						<span v-if="charCount.atLimit">- that's enough !</span>
					</p>
					<span v-if="charCount && error" aria-hidden="true" class="text-ctp-subtext0"> • </span>
					<p v-if="error" :id="`${name}-error`" class="text-ctp-maroon">
						{{ error }}
					</p>
				</div>
			</div>
		</div>
	</div>
</template>

<script setup lang="ts">
import { formFieldDesc, formFieldLabel, formFieldOptional, formFieldRequired } from '$lib/classes';

const props = defineProps<{
	name: string;
	label: string;
	description?: string;
	required?: boolean;
	error?: string;
	charCount?: {
		current: number;
		max: number;
		atLimit: boolean;
		nearLimit: boolean;
	};
}>();
</script>
