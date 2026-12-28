<template>
	<div
		ref="gridEl"
		:class="[
			'grid gap-4',
			'grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5',
			'[--cols:2] sm:[--cols:3] md:[--cols:4] lg:[--cols:5]',
		]"
		role="region"
		@click.self="activeItem = null"
	>
		<a
			v-for="(item, index) in visibleData"
			:href="item.url"
			target="_blank"
			rel="noopener noreferrer"
			:class="[
				'group relative block overflow-hidden rounded-lg border-2 border-transparent text-ctp-text transition hover:border-ctp-pink focus:ring-2 focus:ring-ctp-pink focus:ring-offset-ctp-base focus:outline-none motion-safe:duration-300',
				aspectRatio,
				activeItem === `${index}/${item.url}` ? 'is-active' : '',
			]"
			:aria-label="item.cardItem?.aria ?? ''"
			@click="handleClick($event, item.url, index)"
			:key="`${index}/${item.url}`"
		>
			<FallbackImage
				:images="item.imageSet"
				:alt="item.cardItem?.alt ?? ''"
				class="h-full w-full bg-ctp-crust object-cover transition group-hover:opacity-90 group-hover:blur-sm group-[.is-active]:opacity-90 motion-safe:duration-300"
			/>
			<div
				class="pointer-events-none absolute inset-0 flex flex-col items-center justify-center bg-ctp-mantle/60 p-4 text-center opacity-0 transition-opacity group-hover:opacity-100 group-[.is-active]:opacity-100 motion-safe:duration-300"
			>
				<p class="w-full text-xl font-bold text-ctp-text">{{ item.name }}</p>
				<p class="w-full text-base text-ctp-text">{{ item.secondaryText }}</p>
				<template v-if="item.tertiaryText">
					<p class="text-sm text-ctp-subtext1">{{ item.tertiaryText }}</p>
				</template>
			</div>
		</a>
	</div>
</template>

<script setup lang="ts">
import FallbackImage from '$components/ui/FallbackImage.vue';
import type { MediaGridItem } from '$types/media';
import { computed, onMounted, onUnmounted, ref } from 'vue';

const props = withDefaults(
	defineProps<{
		data: MediaGridItem[];
		aspectRatio?: string;
		clipData?: boolean;
	}>(),
	{ aspectRatio: 'aspect-square', clipData: true }
);

const gridEl = ref<HTMLElement | null>(null);
const cols = ref(2);

const activeItem = ref<string | null>(null);
let timeout: ReturnType<typeof setTimeout>;

const visibleData = computed(() => {
	if (props.clipData) {
		const fullRows = Math.floor(props.data.length / cols.value) * cols.value;
		return props.data.slice(0, fullRows || props.data.length);
	} else {
		return props.data;
	}
});

const handleClick = (e: MouseEvent, url: string, index: number) => {
	if (activeItem.value !== `${index}/${url}`) {
		e.preventDefault();
		clearTimeout(timeout);

		activeItem.value = `${index}/${url}`;

		timeout = setTimeout(() => {
			activeItem.value = null;
		}, 3000);
	} else {
		activeItem.value = null;
	}
};

const readCols = () => {
	if (!gridEl.value) return;

	cols.value = Number(getComputedStyle(gridEl.value).getPropertyValue('--cols'));
};

onMounted(() => {
	readCols();
	window.addEventListener('resize', readCols);
});

onUnmounted(() => {
	clearTimeout(timeout);
	window.removeEventListener('resize', readCols);
});
</script>
