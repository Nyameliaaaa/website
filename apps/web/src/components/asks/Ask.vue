<template>
	<div class="mb-2 w-full rounded-lg border-2 border-ctp-pink bg-ctp-base p-3">
		<div class="mb-2">
			<p :class="[leadText, 'wrap-break-word']">{{ item.message }}</p>

			<div class="mt-1 rounded-lg bg-ctp-mantle p-2">
				<div class="flex flex-row items-center gap-2">
					<Icon icon="mdi:reply" :class="[caption, 'text-lg']" />
					<p :class="caption">amelia's answer</p>
				</div>
				<p :class="[leadText, 'wrap-break-word']">{{ item.answer }}</p>
			</div>
		</div>

		<div class="flex flex-row items-center justify-between">
			<p :class="caption">{{ item.name || 'anonymous' }}</p>
			<time :class="caption" :datetime="item.createdAt">
				{{
					new Date(item.createdAt)
						.toLocaleDateString('en-us', {
							year: 'numeric',
							month: 'short',
							day: 'numeric',
						})
						.toLowerCase()
				}}
			</time>
		</div>
	</div>
</template>

<script setup lang="ts">
import { caption, leadText } from '$lib/classes';
import type { GETAskID } from '@website/contracts';

defineProps<{ item: GETAskID }>();
</script>
