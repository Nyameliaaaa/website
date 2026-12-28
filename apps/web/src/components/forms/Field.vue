<template>
	<FieldLabel
		:name="name"
		:label="label"
		:description="description"
		:error="errorMessage"
		:required="required"
		:charCount="charCount"
	>
		<component
			:is="isTextArea ? 'textarea' : 'input'"
			:value="value"
			@input="value = ($event.target as HTMLInputElement).value"
			:id="name"
			:type="isTextArea ? undefined : type"
			:class="['formField', outlineMd, isTextArea ? 'h-32 resize-none' : '']"
			:placeholder="placeholder"
			:aria-invalid="!!errorMessage"
			:aria-describedby="
				[
					description && `${name}-description`,
					errorMessage && `${name}-error`,
					nearLimit && `${name}-char-count`,
				]
					.filter(Boolean)
					.join(' ') || undefined
			"
			:aria-errormessage="errorMessage && `${name}-error`"
			:maxlength="maxLength"
			:aria-required="required"
			@blur="handleBlur"
		/>
	</FieldLabel>
</template>

<script setup lang="ts">
import FieldLabel from '$components/forms/FieldLabel.vue';
import { outlineMd } from '$lib/classes';
import { useField } from 'vee-validate';
import { computed, type InputTypeHTMLAttribute } from 'vue';

const props = withDefaults(
	defineProps<{
		name: string;
		label: string;
		description?: string;
		placeholder?: string;
		type?: InputTypeHTMLAttribute;
		isTextArea?: boolean;
		required?: boolean;
		isPayload?: boolean;
		maxLength?: number;
	}>(),
	{
		type: 'text',
		isTextArea: false,
		isPayload: true,
	}
);

const { value, errorMessage, handleBlur } = useField<string>(() =>
	props.isPayload ? `payload.${props.name}` : props.name
);

const length = computed(() => value.value?.length ?? 0);
const nearLimit = computed(() => !!(props.maxLength && length.value >= props.maxLength * 0.7));
const atLimit = computed(() => !!(props.maxLength && length.value >= props.maxLength));
const charCount = computed(() =>
	props.maxLength
		? {
				max: props.maxLength,
				current: length.value,
				atLimit: atLimit.value,
				nearLimit: nearLimit.value,
			}
		: undefined
);
</script>
