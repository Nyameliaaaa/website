<template>
	<FieldLabel :name="name" :label="label" :description="description" :error="errorMessage" :required="required">
		<BaseSelect
			:id="name"
			:model-value="value"
			:options="options"
			:aria-invalid="!!errorMessage"
			:aria-describedby="errorMessage ? `${name}-description ${name}-error` : `${name}-description`"
			@update:model-value="handleChange"
		>
			<template #selected="slot" v-if="$slots.selected"><slot name="selected" v-bind="slot" /></template>
			<template #option="slot" v-if="$slots.option"><slot name="option" v-bind="slot" /></template>
		</BaseSelect>
	</FieldLabel>
</template>

<script setup lang="ts">
import BaseSelect from '$components/ui/BaseSelect.vue';
import FieldLabel from '$components/forms/FieldLabel.vue';
import { useField } from 'vee-validate';

const props = defineProps<{
	name: string;
	label: string;
	description?: string;
	required?: boolean;
	options: { label: string; value: string }[];
}>();

const { value, errorMessage, handleChange } = useField<string>(() => `payload.${props.name}`);
</script>
