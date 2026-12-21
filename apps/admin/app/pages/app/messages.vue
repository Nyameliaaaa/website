<template>
	<div class="mb-4 flex flex-wrap items-center justify-between gap-3">
		<div class="flex items-center gap-3">
			<h1 class="text-2xl font-bold text-ctp-pink">messages</h1>
			<span v-if="entries.length" class="font-mono text-xs text-ctp-subtext0">
				{{ filteredEntries.length }} / {{ entries.length }}
			</span>
		</div>

		<SwitchGroup as="div" class="flex items-center gap-2">
			<SwitchLabel class="cursor-pointer font-mono text-xs text-ctp-subtext1">
				unread only ({{ unreadCount }})
			</SwitchLabel>
			<Switch
				v-model="unreadOnly"
				:class="unreadOnly ? 'bg-ctp-pink' : 'bg-ctp-surface0'"
				class="relative inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full! transition-colors"
			>
				<span class="sr-only">filter unread entries</span>
				<span
					:class="unreadOnly ? 'translate-x-4.5' : 'translate-x-0.5'"
					class="inline-block h-4 w-4 transform rounded-full bg-ctp-crust transition-transform"
				/>
			</Switch>
		</SwitchGroup>
	</div>

	<p v-if="!data?.data?.length" class="rounded-md border border-ctp-surface0 p-4 text-sm text-ctp-subtext0">
		no messages yet!
	</p>

	<ul v-else class="flex flex-col gap-3">
		<li
			v-for="message in filteredEntries"
			:key="message.id"
			class="flex flex-col gap-2 rounded-md border border-ctp-surface0 p-4"
		>
			<div class="flex flex-wrap items-baseline justify-between gap-2">
				<div class="flex flex-wrap items-baseline gap-2">
					<span class="font-sans text-base font-semibold text-ctp-text">
						{{ message.name }}
					</span>
					<a :href="`mailto:${message.email}`" class="font-mono text-xs text-ctp-pink hover:underline">
						{{ message.email }}
					</a>
				</div>

				<div class="flex flex-row gap-4">
					<div class="flex items-center gap-3 font-mono text-xs text-ctp-subtext0">
						<span>#{{ message.id }}</span>
						<time :datetime="message.createdAt">
							{{ formatDate(message.createdAt) }}
						</time>
					</div>

					<span
						v-if="!message.read"
						class="rounded bg-ctp-pink/15 px-2 py-0.5 font-mono text-xs font-medium text-ctp-pink"
					>
						unread
					</span>
					<span v-else class="font-mono text-xs text-ctp-subtext0"> read </span>
				</div>
			</div>

			<div class="flex flex-col">
				<h3 class="font-sans text-lg font-semibold wrap-break-word whitespace-pre-wrap">
					{{ message.subject }}
				</h3>
				<p class="font-sans wrap-break-word whitespace-pre-wrap">
					{{ message.message }}
				</p>
			</div>

			<div class="flex flex-wrap items-center justify-end gap-2 border-t border-ctp-surface0 pt-2 text-xs font-medium">
				<a
					:href="mailtoHref(message)"
					target="_blank"
					rel="noopener noreferrer"
					class="rounded bg-ctp-mantle px-2.5 py-1 text-ctp-pink transition-colors hover:bg-ctp-surface0"
				>
					reply
				</a>

				<button
					v-if="confirmingId !== message.id"
					type="button"
					@click="confirmingId = message.id"
					class="cursor-pointer rounded bg-ctp-mantle px-2.5 py-1 text-ctp-subtext1 transition-colors hover:bg-ctp-surface0 hover:text-ctp-red"
				>
					delete
				</button>

				<template v-else>
					<button
						type="button"
						:disabled="deletingId === message.id"
						@click="deleteMessage(message.id)"
						class="cursor-pointer rounded bg-ctp-red px-2.5 py-1 font-semibold text-ctp-crust transition-opacity hover:opacity-90 disabled:opacity-50"
					>
						{{ deletingId === message.id ? 'deleting...' : 'confirm delete' }}
					</button>
					<button
						type="button"
						@click="confirmingId = null"
						class="cursor-pointer rounded bg-ctp-mantle px-2.5 py-1 text-ctp-subtext0 transition-colors hover:bg-ctp-surface0"
					>
						cancel
					</button>
				</template>

				<button
					type="button"
					@click="toggleRead(message.id)"
					class="rounded bg-ctp-mantle px-2.5 py-1 text-ctp-pink transition-colors hover:bg-ctp-surface0"
				>
					{{ message.read ? 'mark unread' : 'mark read' }}
				</button>
			</div>
		</li>
	</ul>
</template>

<script setup lang="ts">
import { Switch, SwitchGroup, SwitchLabel } from '@headlessui/vue';
import type { InternalApi } from 'nitropack';

const { data, refresh } = await useFetch('/api/messages');

const unreadOnly = ref(false);
const entries = computed(() => data.value?.data ?? []);

const unreadCount = computed(() => entries.value.filter(note => !note.read).length);

const filteredEntries = computed(() => (unreadOnly.value ? entries.value.filter(note => !note.read) : entries.value));

const confirmingId = ref<number | null>(null);
const deletingId = ref<number | null>(null);

const mailtoHref = (message: InternalApi['/api/messages']['get']['data'][number]) => {
	const subject = encodeURIComponent(`re: ${message.subject}`);
	const quoted = (message.message ?? '')
		.split('\n')
		.map(line => `> ${line}`)
		.join('\n');

	const body = encodeURIComponent(`\n\n${quoted}`);
	return `mailto:${message.email}?subject=${subject}&body=${body}`;
};

const formatDate = (date: string) =>
	new Date(date)
		.toLocaleDateString('en-us', {
			year: 'numeric',
			month: 'short',
			day: 'numeric',
		})
		.toLowerCase();

const deleteMessage = async (id: number) => {
	deletingId.value = id;
	try {
		await $fetch(`/api/messages/${id}`, { method: 'DELETE' });
		confirmingId.value = null;
		await refresh();
	} finally {
		deletingId.value = null;
	}
};

const toggleRead = async (id: number) => {
	try {
		await $fetch(`/api/messages/${id}/read`, { method: 'PATCH' });
		await refresh();
	} finally {
	}
};
</script>
