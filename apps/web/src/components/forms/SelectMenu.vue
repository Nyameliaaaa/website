<template>
	<FieldLabel :name="name" :label="label" :description="description" :error="errorMessage" :required="required">
		<Listbox v-model="value" @update:model-value="handleChange" v-slot="{ open }">
			<div class="relative mt-1">
				<ListboxButton
					:id="name"
					:class="['formField relative cursor-pointer py-2 pr-10 pl-3 text-left', outlineLg]"
					:aria-invalid="!!errorMessage"
					:aria-describedby="`${name}-description`"
				>
					<span class="block truncate text-ctp-text"
						><slot name="selected" :value="value">{{ value }}</slot></span
					>

					<span class="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2">
						<Icon
							icon="mdi:chevron-down"
							:class="[
								'text-ctp-text motion-safe:transition-all motion-safe:duration-300',
								open ? 'rotate-180' : 'rotate-0',
							]"
							size="28"
						/>
					</span>
				</ListboxButton>

				<Transition
					enter-active-class="transition-opacity motion-safe:duration-300"
					enter-from-class="opacity-0"
					enter-to-class="opacity-100"
					leave-active-class="transition-opacity motion-safe:duration-300"
					leave-from-class="opacity-100"
					leave-to-class="opacity-0"
				>
					<ListboxOptions
						class="absolute z-10 mt-1 max-h-60 w-full overflow-auto rounded-lg border-2 border-ctp-surface0 bg-ctp-mantle py-1 text-base shadow-md ring-1 ring-black/5 focus:outline-none"
					>
						<ListboxOption
							v-for="item in options"
							:key="item.label"
							:value="item.value"
							v-slot="{ selected }"
							as="template"
						>
							<li
								:class="[
									'relative py-2 pr-10 pl-3 select-none motion-safe:transition-all motion-safe:duration-300',
									{
										'bg-ctp-base text-ctp-pink': selected,
										'cursor-pointer text-ctp-text hover:bg-ctp-crust': !selected,
									},
								]"
							>
								<span :class="[selected ? 'font-medium' : 'font-normal', 'block truncate']">
									<slot name="option" :option="item" :selected="selected">
										{{ item.label }}
									</slot>
								</span>
							</li>
						</ListboxOption>
					</ListboxOptions>
				</Transition>
			</div>
		</Listbox>
	</FieldLabel>
</template>

<script setup lang="ts">
import FieldLabel from '$components/forms/FieldLabel.vue';
import { outlineLg } from '$lib/classes';
import { Listbox, ListboxButton, ListboxOption, ListboxOptions } from '@headlessui/vue';
import { Icon } from '@iconify/vue';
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
