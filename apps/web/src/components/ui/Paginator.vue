<template>
	<div>
		<div v-for="(item, i) in paginated" :key="i">
			<slot :item="item" />
		</div>

		<div v-if="totalPages > 1" class="mt-2 flex justify-center">
			<div
				class="flex w-fit flex-row items-center divide-x-2 divide-ctp-mantle overflow-hidden rounded-lg border-2 border-ctp-crust"
			>
				<button
					:class="[
						'h-full p-2 text-ctp-subtext0',
						{
							'cursor-pointer bg-ctp-base transition-all duration-300 hover:bg-ctp-surface0 hover:text-ctp-subtext1':
								currentPage !== 1,
							[outline]: currentPage !== 1,

							'cursor-not-allowed bg-ctp-crust': currentPage === 1,
						},
					]"
					:disabled="currentPage === 1"
					@click="currentPage--"
				>
					<Icon icon="mdi:chevron-left" size="24" />
				</button>
				<span class="bg-ctp-mantle p-2 font-semibold text-ctp-subtext0">{{ currentPage }} / {{ totalPages }}</span>
				<span class="bg-ctp-mantle p-2 text-ctp-subtext1">{{ startItems }}–{{ endItems }} of {{ items.length }}</span>
				<button
					:class="[
						'h-full p-2 text-ctp-subtext0',
						{
							'cursor-pointer bg-ctp-base transition-all duration-300 hover:bg-ctp-surface0 hover:text-ctp-subtext1':
								currentPage !== totalPages,
							[outline]: currentPage !== totalPages,
							'cursor-not-allowed bg-ctp-crust': currentPage === totalPages,
						},
					]"
					:disabled="currentPage === totalPages"
					@click="currentPage++"
				>
					<Icon icon="mdi:chevron-right" size="24" />
				</button>
			</div>
		</div>
	</div>
</template>

<script setup lang="ts" generic="T">
import { ref, computed } from 'vue';
import { Icon } from '@iconify/vue';
const outline = 'focus-visible:outline-none focus-visible:bg-ctp-surface0';

const props = defineProps<{
	items: T[];
	perPage?: number;
}>();

const currentPage = ref(1);
const amount = props.perPage ?? 8;

const totalPages = computed(() => Math.ceil(props.items.length / amount));

const paginated = computed(() => {
	const start = (currentPage.value - 1) * amount;
	return props.items.slice(start, start + amount);
});

const startItems = computed(() => amount * (currentPage.value - 1) + 1);
const endItems = computed(() =>
	props.items.length > amount * currentPage.value ? amount * currentPage.value : props.items.length
);
</script>
