<template>
	<div
		class="mb-2 w-full rounded-lg border-2 bg-ctp-mantle p-3"
		:style="{ borderColor: `var(--catppuccin-color-${note.borderColor})` }"
	>
		<ReportForm v-if="reportable" :note="note" v-model:is-open="isOpen" />

		<div class="flex flex-row items-center justify-between">
			<p :class="caption">{{ note.name }}</p>
			<a
				v-if="note.url"
				target="_blank"
				rel="noopener noreferrer"
				class="rounded-md text-lg hover:text-ctp-text! motion-safe:transition-colors motion-safe:duration-300"
				:href="note.url"
				:aria-label="`${note.name}'s website`"
				:title="`${note.name}'s website`"
			>
				<Icon icon="mdi:link-variant" :style="{ color: `var(--catppuccin-color-${note.borderColor})` }" />
			</a>
		</div>

		<div class="mt-0.5 mb-2">
			<p :class="[leadText, 'wrap-break-word']">
				{{ note.message }}
			</p>

			<div v-if="note.ameliaReply" class="mt-1 rounded-lg bg-ctp-crust p-2">
				<div class="flex flex-row items-center gap-2">
					<Icon icon="mdi:reply" :class="[caption, 'text-lg']" />
					<p :class="caption">amelia replied</p>
				</div>
				<p :class="[leadText, 'wrap-break-word']">{{ note.ameliaReply }}</p>
			</div>
		</div>

		<div class="flex flex-row items-center justify-between">
			<time :class="caption" :datetime="note.createdAt">
				{{
					new Date(note.createdAt)
						.toLocaleDateString('en-us', {
							year: 'numeric',
							month: 'short',
							day: 'numeric',
						})
						.toLowerCase()
				}}
			</time>

			<button
				v-if="reportable"
				@click="isOpen = true"
				aria-label="report this note"
				title="report this note"
				class="rounded-full p-1 hover:bg-ctp-surface0 motion-safe:transition-colors motion-safe:duration-300"
			>
				<Icon icon="mdi:flag" :style="{ color: `var(--catppuccin-color-${note.borderColor})` }" />
			</button>
		</div>
	</div>
</template>

<script setup lang="ts">
import { caption, leadText } from '$lib/classes';
import { Icon } from '@iconify/vue';
import type { GETGuestbookID } from '@website/contracts';
import { computed, ref } from 'vue';
import ReportForm from '$components/guestbook/ReportForm.vue';

const { note, noReport } = defineProps<{
	note: GETGuestbookID;
	noReport?: boolean;
}>();

const isOpen = ref(false);
const reportable = computed(() => note.id && !noReport);
</script>
