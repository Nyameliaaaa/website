<template>
	<FieldLabel :name="name" :label="label" :description="description" :error="errorMessage" :required="required">
		<div class="flex flex-col rounded-lg bg-ctp-mantle">
			<component
				:is="isTextArea ? 'textarea' : 'input'"
				:value="value"
				@input="value = ($event.target as HTMLInputElement).value"
				:id="name"
				:type="isTextArea ? undefined : type"
				:class="[
					'formField',
					outlineMd,
					isTextArea
						? 'my-1 h-32 resize-none'
						: {
								'my-1': errorMessage || description,
								'mt-1': !(errorMessage && description),
							},
				]"
				:placeholder="placeholder"
				:aria-invalid="!!errorMessage"
				:aria-describedby="
					[description && `${name}-description`, closeToMaxLength && `${name}-char-count`].filter(Boolean).join(' ') ||
					undefined
				"
				:aria-errormessage="errorMessage && `${name}-error`"
				:maxlength="maxLength"
				@blur="handleBlur"
			/>
			<div v-if="maxLength" class="rounded-b-lg px-2 py-1">
				<p
					:aria-live="closeToMaxLength ? 'polite' : 'off'"
					:id="`${name}-char-count`"
					role="status"
					aria-atomic="true"
					:class="[
						'text-xs',
						{
							'text-ctp-subtext0': !closeToMaxLength,
							'text-ctp-peach': closeToMaxLength && !overMaxLength,
							'text-ctp-maroon': overMaxLength,
						},
					]"
				>
					{{ value?.length ?? 0 }}/{{ maxLength }} characters <span v-if="overMaxLength">- over limit!</span>
				</p>
			</div>
		</div>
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

const closeToMaxLength = computed(() => !!(props.maxLength && value.value.length >= props.maxLength * 0.7));
const overMaxLength = computed(() => !!(props.maxLength && value.value.length >= props.maxLength));
</script>
