<template>
	<div
		class="bg-ctp-base mb-2 w-full rounded-lg border-2 p-3"
		:style="{ borderColor: `var(--catppuccin-color-${note.borderColor})` }"
	>
		<div class="flex flex-row items-center justify-between">
			<p :class="caption">{{ note.name }}</p>
			<a
				v-if="note.url"
				target="_blank"
				rel="noopener noreferrer"
				:class="outlineLg"
				:href="note.url"
				:aria-label="`${note.name}'s website'`"
				:title="`${note.name}'s website'`"
			>
				<Icon
					icon="mdi:link-variant"
					class="hover:text-ctp-text! text-lg transition-colors duration-300"
					:style="{ color: `var(--catppuccin-color-${note.borderColor})` }"
				/>
			</a>
		</div>

		<div class="mt-0.5 mb-2">
			<p :class="[leadText, 'wrap-break-word']">
				{{ clamp && note.message.length > 250 ? `${note.message.slice(0, 250)}...` : note.message }}
			</p>

			<div v-if="note.ameliaReply" class="bg-ctp-mantle mt-1 rounded-lg p-2">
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
			<a
				v-if="note.id"
				:class="outlineLg"
				:href="`/guestbook/report?id=${note.id}`"
				aria-label="report this note"
				title="report this note"
			>
				<Icon
					icon="mdi:flag"
					class="hover:text-ctp-text! text-lg transition-colors duration-300"
					:style="{ color: `var(--catppuccin-color-${note.borderColor})` }"
				/>
			</a>
		</div>
	</div>
</template>

<script setup lang="ts">
import { caption, leadText, outlineLg } from '$lib/classes';
import { Icon } from '@iconify/vue';
import type { GETGuestbookID } from '@website/contracts';

defineProps<{
	note: GETGuestbookID;
	clamp?: boolean;
}>();
</script>
