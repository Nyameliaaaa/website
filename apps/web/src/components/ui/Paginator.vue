<template>
	<div>
		<Transition v-bind="transitionProps" tag="div">
			<ul :key="currentPage">
				<li v-for="(item, i) in itemsInPage" :key="keyOf(item, i)">
					<slot :item="item" />
				</li>
			</ul>
		</Transition>

		<div v-if="totalPages > 1" class="mt-4 mb-2 flex items-center justify-between">
			<button
				aria-label="previous page"
				:class="buttonClass"
				:disabled="isFirstPage"
				@click="currentPage--"
				type="button"
			>
				<Icon icon="mdi:arrow-left" size="24" />
			</button>

			<div class="flex flex-row gap-6">
				<span class="font-semibold text-ctp-subtext0">{{ currentPage }} / {{ totalPages }}</span>
				<span class="text-ctp-subtext1">{{ startItems }}–{{ endItems }} of {{ items.length }}</span>
			</div>

			<button aria-label="next page" :class="buttonClass" :disabled="isLastPage" @click="currentPage++" type="button">
				<Icon icon="mdi:arrow-right" size="24" />
			</button>
		</div>
	</div>
</template>

<script setup lang="ts" generic="T extends Record<string, unknown>">
import { ref, computed, watch, Transition } from 'vue';
import { Icon } from '@iconify/vue';

const props = withDefaults(
	defineProps<{
		items: T[];
		amount?: number;
	}>(),
	{ amount: 8 }
);

const buttonClass = [
	'rounded-md border-2 p-2 motion-safe:transition-all motion-safe:duration-300',
	'enabled:cursor-pointer enabled:border-ctp-surface1 enabled:bg-ctp-mantle',
	'enabled:hover:border-ctp-pink enabled:hover:bg-ctp-surface0 enabled:hover:text-ctp-pink',
	'disabled:cursor-not-allowed disabled:border-ctp-surface0 disabled:bg-ctp-crust',
];

const transitionProps = {
	mode: 'out-in',
	enterActiveClass: 'transition-opacity motion-safe:duration-200',
	enterFromClass: 'opacity-0',
	enterToClass: 'opacity-100',
	leaveActiveClass: 'transition-opacity motion-safe:duration-200',
	leaveFromClass: 'opacity-100',
	leaveToClass: 'opacity-0',
};

const currentPage = ref(1);
const pageIndex = computed(() => currentPage.value - 1);

const totalItems = computed(() => props.items.length);
const totalPages = computed(() => Math.ceil(totalItems.value / props.amount));

const itemsInPage = computed(() => {
	const start = pageIndex.value * props.amount;
	return props.items.slice(start, start + props.amount);
});

const startItems = computed(() => props.amount * pageIndex.value + 1);
const endItems = computed(() => Math.min(props.amount * currentPage.value, totalItems.value));

const isFirstPage = computed(() => currentPage.value === 1);
const isLastPage = computed(() => currentPage.value === totalPages.value);

const keyOf = (item: T, i: number) => ('id' in item ? String(item.id) : pageIndex.value * props.amount + i);

watch(totalPages, total => {
	currentPage.value = Math.min(currentPage.value, Math.max(total, 1));
});
</script>
