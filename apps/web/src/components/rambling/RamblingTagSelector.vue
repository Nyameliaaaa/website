<template>
	<Listbox v-model="props.current" @update:model-value="navigate" v-slot="{ open }">
		<div class="relative">
			<ListboxButton
				id="tag-select"
				:class="['formField relative cursor-pointer py-2 pr-10 pl-3 text-left', outlineMd]"
			>
				<span class="block truncate text-ctp-text">{{ tags.find(x => x.value === props.current)?.label }}</span>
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
					<ListboxOption v-for="item in tags" :key="item.label" :value="item.value" v-slot="{ selected }" as="template">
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
								{{ item.label }}
							</span>
						</li>
					</ListboxOption>
				</ListboxOptions>
			</Transition>
		</div>
	</Listbox>
</template>

<script setup lang="ts">
import { outlineMd } from '$lib/classes';
import { Listbox, ListboxButton, ListboxOption, ListboxOptions } from '@headlessui/vue';
import { Icon } from '@iconify/vue';
import { navigate } from 'astro:transitions/client';
import { ref } from 'vue';

const props = defineProps<{
	current?: string;
	tags: { label: string; value: string }[];
}>();
</script>
