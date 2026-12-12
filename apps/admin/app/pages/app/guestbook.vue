<template>
	<div class="mb-4 flex flex-wrap items-center justify-between gap-3">
		<div class="flex items-center gap-3">
			<h1 class="text-2xl font-bold text-ctp-pink">guestbook</h1>
			<span v-if="entries.length" class="font-mono text-xs text-ctp-subtext0">
				{{ filteredEntries.length }} / {{ entries.length }}
			</span>
		</div>

		<SwitchGroup as="div" class="flex items-center gap-2">
			<SwitchLabel class="cursor-pointer font-mono text-xs text-ctp-subtext1">
				reported only ({{ reportedCount }})
			</SwitchLabel>
			<Switch
				v-model="reportedOnly"
				:class="reportedOnly ? 'bg-ctp-pink' : 'bg-ctp-surface0'"
				class="relative inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full! transition-colors"
			>
				<span class="sr-only">filter reported entries</span>
				<span
					:class="reportedOnly ? 'translate-x-4.5' : 'translate-x-0.5'"
					class="inline-block h-4 w-4 transform rounded-full bg-ctp-crust transition-transform"
				/>
			</Switch>
		</SwitchGroup>
	</div>

	<p
		v-if="!filteredEntries.length"
		class="rounded-lg border-2 border-ctp-surface0 bg-ctp-base p-4 text-sm text-ctp-subtext0"
	>
		{{ reportedOnly ? 'no reported entries right now!' : 'no guestbook entries yet!' }}
	</p>

	<ul v-else class="flex flex-col gap-3">
		<li
			v-for="note in filteredEntries"
			:key="note.id"
			class="w-full rounded-lg border-2 bg-ctp-base p-3"
			:style="{
				borderColor: note.borderColor
					? `var(--catppuccin-color-${note.borderColor})`
					: 'var(--catppuccin-color-surface0)',
			}"
		>
			<!-- top row: author, email, website link -->
			<div class="flex flex-row items-center justify-between gap-2">
				<div class="flex flex-wrap items-baseline gap-2">
					<p class="text-sm font-medium text-ctp-subtext1">{{ note.name }}</p>
					<span v-if="note.email" class="font-mono text-xs text-ctp-subtext0"> ({{ note.email }}) </span>
				</div>

				<div class="flex items-center gap-2">
					<span
						v-if="note.reports.length"
						class="rounded bg-ctp-red/15 px-2 py-0.5 font-mono text-xs font-medium text-ctp-red"
					>
						{{ note.reports.length }} {{ note.reports.length === 1 ? 'report' : 'reports' }}
					</span>
					<a
						v-if="note.url"
						target="_blank"
						rel="noopener noreferrer"
						:href="note.url"
						:aria-label="`${note.name}'s website`"
						:title="note.url"
						class="font-mono text-xs transition-colors duration-300 hover:text-ctp-text!"
						:style="{
							color: note.borderColor ? `var(--catppuccin-color-${note.borderColor})` : 'var(--catppuccin-color-pink)',
						}"
					>
						[link]
					</a>
				</div>
			</div>

			<div class="mt-1 mb-3">
				<p class="font-sans text-base wrap-break-word whitespace-pre-wrap text-ctp-text">
					{{ note.message }}
				</p>

				<div v-if="note.ameliaReply && editingId !== note.id" class="mt-2 rounded-lg bg-ctp-mantle p-2.5">
					<p class="mb-0.5 text-xs font-medium text-ctp-pink">amelia replied</p>
					<p class="font-sans text-sm wrap-break-word whitespace-pre-wrap text-ctp-subtext1">
						{{ note.ameliaReply }}
					</p>
				</div>

				<div v-if="editingId === note.id" class="mt-2 flex flex-col gap-2 rounded-lg bg-ctp-mantle p-2.5">
					<textarea
						v-model="replyDraft"
						rows="3"
						placeholder="write your reply..."
						class="w-full rounded border border-ctp-surface1 bg-ctp-base p-2 font-sans text-sm text-ctp-text placeholder:text-ctp-overlay0 focus:border-ctp-pink focus:outline-none"
					/>
					<div class="flex justify-end gap-2 text-xs font-medium">
						<button
							type="button"
							:disabled="savingReplyId === note.id"
							@click="saveReply(note.id)"
							class="rounded bg-ctp-pink px-3 py-1.5 font-semibold text-ctp-crust transition-opacity hover:opacity-90 disabled:opacity-50"
						>
							{{ savingReplyId === note.id ? 'saving...' : 'save reply' }}
						</button>
						<button
							type="button"
							@click="cancelReply"
							class="rounded bg-ctp-surface0 px-3 py-1.5 text-ctp-subtext0 transition-colors hover:bg-ctp-surface1"
						>
							cancel
						</button>
					</div>
				</div>
			</div>

			<Disclosure v-if="note.reports.length" v-slot="{ open }" as="div" class="mb-3 rounded-lg bg-ctp-mantle p-2.5">
				<DisclosureButton
					class="flex w-full items-center justify-between text-left font-mono text-xs text-ctp-peach hover:text-ctp-red"
				>
					<span>{{ open ? 'hide reports' : 'view reports' }} ({{ note.reports.length }})</span>
					<span>{{ open ? '−' : '+' }}</span>
				</DisclosureButton>
				<DisclosurePanel class="mt-2 flex flex-col gap-2 border-t border-ctp-surface0 pt-2">
					<div
						v-for="report in note.reports"
						:key="report.id"
						class="flex items-start justify-between gap-3 rounded bg-ctp-base/60 p-2 text-xs"
					>
						<div class="flex flex-col gap-1">
							<p class="wrap-break-word whitespace-pre-wrap text-ctp-subtext1">{{ report.body }}</p>
							<time :datetime="String(report.createdAt)" class="font-mono text-[11px] text-ctp-subtext0">
								#{{ report.id }} · {{ formatDate(report.createdAt) }}
							</time>
						</div>

						<button
							type="button"
							:disabled="dismissingReportId === report.id"
							@click="dismissReport(report.id)"
							class="shrink-0 rounded bg-ctp-surface0 px-2 py-1 font-mono text-[11px] text-ctp-subtext1 transition-colors hover:bg-ctp-surface1 hover:text-ctp-text disabled:opacity-50"
						>
							{{ dismissingReportId === report.id ? 'dismissing...' : 'dismiss' }}
						</button>
					</div>
				</DisclosurePanel>
			</Disclosure>

			<div class="flex flex-wrap items-center justify-between gap-2 border-t border-ctp-surface0 pt-2.5">
				<div class="flex items-center gap-3 font-mono text-xs text-ctp-subtext0">
					<span>#{{ note.id }}</span>
					<time :datetime="String(note.createdAt)">
						{{ formatDate(note.createdAt) }}
					</time>
				</div>

				<div class="flex flex-wrap items-center gap-2 text-xs font-medium">
					<button
						type="button"
						@click="startReply(note)"
						class="rounded bg-ctp-mantle px-2.5 py-1 text-ctp-pink transition-colors hover:bg-ctp-surface0"
					>
						{{ note.ameliaReply ? 'edit reply' : 'reply' }}
					</button>

					<button
						v-if="note.ameliaReply"
						type="button"
						:disabled="savingReplyId === note.id"
						@click="clearReply(note.id)"
						class="rounded bg-ctp-mantle px-2.5 py-1 text-ctp-subtext0 transition-colors hover:bg-ctp-surface0 hover:text-ctp-peach disabled:opacity-50"
					>
						remove reply
					</button>

					<template v-if="confirmingDeleteId !== note.id">
						<button
							type="button"
							@click="confirmingDeleteId = note.id"
							class="rounded bg-ctp-mantle px-2.5 py-1 text-ctp-subtext1 transition-colors hover:bg-ctp-surface0 hover:text-ctp-red"
						>
							delete
						</button>
					</template>
					<template v-else>
						<button
							type="button"
							:disabled="deletingId === note.id"
							@click="deleteEntry(note.id)"
							class="rounded bg-ctp-red px-2.5 py-1 font-semibold text-ctp-crust transition-opacity hover:opacity-90 disabled:opacity-50"
						>
							{{ deletingId === note.id ? 'deleting...' : 'confirm delete' }}
						</button>
						<button
							type="button"
							@click="confirmingDeleteId = null"
							class="rounded bg-ctp-mantle px-2.5 py-1 text-ctp-subtext0 transition-colors hover:bg-ctp-surface0"
						>
							cancel
						</button>
					</template>
				</div>
			</div>
		</li>
	</ul>
</template>

<script setup lang="ts">
import { Disclosure, DisclosureButton, DisclosurePanel, Switch, SwitchGroup, SwitchLabel } from '@headlessui/vue';

const { data, refresh } = await useFetch('/api/guestbook');

type GuestbookEntryItem = NonNullable<typeof data.value>['data'][number];

const reportedOnly = ref(false);
const editingId = ref<number | null>(null);
const replyDraft = ref('');
const savingReplyId = ref<number | null>(null);
const dismissingReportId = ref<number | null>(null);
const confirmingDeleteId = ref<number | null>(null);
const deletingId = ref<number | null>(null);

const entries = computed(() => data.value?.data ?? []);

const reportedCount = computed(() => entries.value.filter(note => note.reports.length > 0).length);

const filteredEntries = computed(() =>
	reportedOnly.value ? entries.value.filter(note => note.reports.length > 0) : entries.value
);

const formatDate = (value: string | number | Date) =>
	new Date(value)
		.toLocaleDateString('en-us', {
			year: 'numeric',
			month: 'short',
			day: 'numeric',
		})
		.toLowerCase();

const startReply = (note: GuestbookEntryItem) => {
	confirmingDeleteId.value = null;
	editingId.value = note.id;
	replyDraft.value = note.ameliaReply ?? '';
};

const cancelReply = () => {
	editingId.value = null;
	replyDraft.value = '';
};

const saveReply = async (id: number) => {
	savingReplyId.value = id;
	try {
		await $fetch(`/api/guestbook/${id}/reply`, {
			method: 'PATCH',
			body: { reply: replyDraft.value.trim() || null },
		});
		editingId.value = null;
		replyDraft.value = '';
		await refresh();
	} finally {
		savingReplyId.value = null;
	}
};

const clearReply = async (id: number) => {
	savingReplyId.value = id;
	try {
		await $fetch(`/api/guestbook/${id}/reply`, {
			method: 'PATCH',
			body: { reply: null },
		});
		if (editingId.value === id) {
			cancelReply();
		}
		await refresh();
	} finally {
		savingReplyId.value = null;
	}
};

const dismissReport = async (reportId: number) => {
	dismissingReportId.value = reportId;
	try {
		await $fetch(`/api/guestbook/reports/${reportId}`, { method: 'DELETE' });
		await refresh();
	} finally {
		dismissingReportId.value = null;
	}
};

const deleteEntry = async (id: number) => {
	deletingId.value = id;
	try {
		await $fetch(`/api/guestbook/${id}`, { method: 'DELETE' });
		confirmingDeleteId.value = null;
		await refresh();
	} finally {
		deletingId.value = null;
	}
};
</script>
