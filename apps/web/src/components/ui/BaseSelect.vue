<template>
	<Listbox :model-value="modelValue" @update:model-value="emit('update:modelValue', $event)" v-slot="{ open }">
		<div class="relative">
			<ListboxButton v-bind="$attrs" class="relative cursor-pointer py-2 pr-10 pl-3 text-left" data-select-button>
				<span class="block truncate">
					<slot name="selected" :value="modelValue">
						{{ options.find(o => o.value === modelValue)?.label ?? modelValue }}
					</slot>
				</span>
				<span class="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2">
					<Icon
						icon="mdi:chevron-down"
						size="28"
						:class="['motion-safe:transition motion-safe:duration-300', { 'rotate-180': open }]"
					/>
				</span>
			</ListboxButton>

			<Transition
				enter-active-class="transition-opacity motion-safe:duration-300"
				enter-from-class="opacity-0"
				leave-active-class="transition-opacity motion-safe:duration-300"
				leave-to-class="opacity-0"
			>
				<ListboxOptions
					class="absolute z-10 mt-1 max-h-60 w-full overflow-auto rounded-lg border-2 border-ctp-surface0 bg-ctp-mantle py-1 shadow-md focus:outline-none"
				>
					<ListboxOption
						v-for="item in options"
						:key="item.value"
						:value="item.value"
						v-slot="{ selected, active }"
						as="template"
					>
						<li
							:class="[
								'cursor-pointer py-2 pr-10 pl-3 select-none',
								selected ? 'font-medium text-ctp-pink' : 'text-ctp-text',
								{ 'bg-ctp-crust': active },
							]"
						>
							<span class="block truncate">
								<slot name="option" :option="item" :selected="selected">{{ item.label }}</slot>
							</span>
						</li>
					</ListboxOption>
				</ListboxOptions>
			</Transition>
		</div>
	</Listbox>
</template>

<script setup lang="ts">
import { Listbox, ListboxButton, ListboxOption, ListboxOptions } from '@headlessui/vue';
import { Icon } from '@iconify/vue';

defineOptions({ inheritAttrs: false });
defineProps<{ modelValue?: string; options: { label: string; value: string }[] }>();
const emit = defineEmits<{ 'update:modelValue': [value: string] }>();
</script>
