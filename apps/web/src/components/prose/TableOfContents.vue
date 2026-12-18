<template>
	<div v-if="headings.length" class="w-full px-4 pt-4 xl:sticky xl:top-4">
		<div class="mx-auto w-full max-w-md rounded-lg border-2 border-ctp-pink bg-ctp-mantle">
			<Disclosure v-slot="{ open }">
				<DisclosureButton
					class="accentedOutline flex w-full cursor-pointer items-center justify-between bg-ctp-pink px-2 py-2 text-left font-medium text-ctp-crust"
				>
					<div class="flex items-center gap-2">
						<Icon icon="mdi:table-of-contents" class="text-ctp-crust" size="24" />
						<p class="font-semibold text-ctp-crust">table of contents</p>
					</div>

					<Icon
						icon="mdi:chevron-down"
						:class="[
							'text-ctp-crust motion-safe:transition-all motion-safe:duration-300',
							open ? 'rotate-180' : 'rotate-0',
						]"
						size="16"
						id="toc-chevron"
					/>
				</DisclosureButton>
				<Transition
					tag="div"
					enter-active-class="transition-opacity motion-safe:duration-300"
					enter-from-class="opacity-0"
					enter-to-class="opacity-100"
					leave-active-class="transition-opacity motion-safe:duration-300"
					leave-from-class="opacity-100"
					leave-to-class="opacity-0"
					mode="out-in"
				>
					<DisclosurePanel :class="['max-h-128 overflow-y-scroll bg-ctp-mantle px-4 py-2.5', outlineLg]">
						<ul>
							<li v-for="(heading, i) in headings" :key="i">
								<a
									:href="`#${heading.slug}`"
									:class="[body, link, 'mb-1.5']"
									:style="{
										marginLeft: `calc(1.25rem * ${hasH1 ? heading.depth - 1 : heading.depth - 2})`,
									}"
								>
									{{ heading.text.slice(0, -1) }}
								</a>
							</li>
						</ul>
					</DisclosurePanel>
				</Transition>
			</Disclosure>
		</div>
	</div>
</template>

<script setup lang="ts">
import { body, link, outlineLg } from '$lib/classes';
import { Disclosure, DisclosureButton, DisclosurePanel } from '@headlessui/vue';
import { Icon } from '@iconify/vue';
import type { MarkdownHeading } from 'astro';
import { Transition } from 'vue';

const props = defineProps<{ headings: MarkdownHeading[] }>();
const hasH1 = props.headings.filter(heading => heading.depth === 1).length > 0;
</script>
