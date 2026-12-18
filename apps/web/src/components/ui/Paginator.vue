<template>
	<div>
		<ul>
			<li v-for="(item, i) in itemsInPage" :key="`${'id' in item ? item.id : i}`">
				<slot :item="item" />
			</li>
		</ul>

		<div v-if="totalPages > 1" class="mt-4 mb-2 flex items-center justify-between">
			<button
				aria-label="previous page"
				:class="[
					'accentedOutline h-full rounded-md border-2 p-2 motion-safe:transition-all motion-safe:duration-300',
					{
						'cursor-pointer border-ctp-surface1 bg-ctp-mantle hover:border-ctp-pink hover:bg-ctp-surface0 hover:text-ctp-pink':
							!isFirstPage,
						'cursor-not-allowed border-ctp-surface0 bg-ctp-crust': isFirstPage,
					},
				]"
				:disabled="isFirstPage"
				@click="currentPage--"
			>
				<Icon icon="mdi:arrow-left" size="24" />
			</button>

			<flex class="flex flex-row gap-6">
				<span class="font-semibold text-ctp-subtext0">{{ currentPage }} / {{ totalPages }}</span>
				<span class="text-ctp-subtext1">{{ startItems }}–{{ endItems }} of {{ items.length }}</span>
			</flex>

			<button
				aria-label="next page"
				:class="[
					'accentedOutline h-full rounded-md border-2 p-2 motion-safe:transition-all motion-safe:duration-300',
					{
						'cursor-pointer border-ctp-surface1 bg-ctp-mantle hover:border-ctp-pink hover:bg-ctp-surface0 hover:text-ctp-pink':
							!isLastPage,
						'cursor-not-allowed border-ctp-surface0 bg-ctp-crust': isLastPage,
					},
				]"
				:disabled="isLastPage"
				@click="currentPage++"
			>
				<Icon icon="mdi:arrow-right" size="24" />
			</button>
		</div>
	</div>
</template>

<script setup lang="ts" generic="T extends Record<string, unknown>">
import { ref, computed } from 'vue';
import { Icon } from '@iconify/vue';

const props = withDefaults(
	defineProps<{
		items: T[];
		amount?: number;
	}>(),
	{ amount: 8 }
);

const currentPage = ref(1);
const totalPages = computed(() => Math.ceil(props.items.length / props.amount));

const itemsInPage = computed(() => {
	const start = (currentPage.value - 1) * props.amount;
	return props.items.slice(start, start + props.amount);
});

const startItems = computed(() => props.amount * (currentPage.value - 1) + 1);
const endItems = computed(() => Math.min(props.amount * currentPage.value, props.items.length));

const isFirstPage = computed(() => currentPage.value === 1);
const isLastPage = computed(() => currentPage.value === totalPages.value);
</script>
