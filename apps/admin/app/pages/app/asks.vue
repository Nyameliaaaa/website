<template>
	<div class="mb-4 flex flex-wrap items-center justify-between gap-3">
		<div class="flex items-center gap-3">
			<h1 class="text-2xl font-bold text-ctp-pink">asks</h1>
			<span v-if="askList.length" class="font-mono text-xs text-ctp-subtext0">
				{{ filteredAsks.length }} / {{ askList.length }}
			</span>
		</div>

		<SwitchGroup as="div" class="flex items-center gap-2">
			<SwitchLabel class="cursor-pointer font-mono text-xs text-ctp-subtext1">
				unanswered only ({{ unansweredCount }})
			</SwitchLabel>
			<Switch
				v-model="unansweredOnly"
				:class="unansweredOnly ? 'bg-ctp-pink' : 'bg-ctp-surface0'"
				class="relative inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full! transition-colors"
			>
				<span class="sr-only">filter unanswered asks</span>
				<span
					:class="unansweredOnly ? 'translate-x-4.5' : 'translate-x-0.5'"
					class="inline-block h-4 w-4 transform rounded-full bg-ctp-crust transition-transform"
				/>
			</Switch>
		</SwitchGroup>
	</div>

	<p
		v-if="!filteredAsks.length"
		class="rounded-lg border border-ctp-surface0 bg-ctp-base p-4 text-sm text-ctp-subtext0"
	>
		{{ unansweredOnly ? 'all caught up on asks!' : 'no asks yet!' }}
	</p>

	<ul v-else class="flex flex-col gap-3">
		<li
			v-for="ask in filteredAsks"
			:key="ask.id"
			class="w-full rounded-lg border bg-ctp-base p-3"
			:class="ask.answer ? 'border-ctp-surface0' : 'border-ctp-pink/60'"
			:id="ask.id.toString()"
		>
			<div class="flex flex-row items-center justify-between gap-2">
				<p class="text-sm font-medium text-ctp-subtext1">{{ ask.name }} asked</p>

				<span v-if="!ask.answer" class="rounded bg-ctp-pink/15 px-2 py-0.5 font-mono text-xs font-medium text-ctp-pink">
					unanswered
				</span>
				<span v-else-if="ask.answeredAt" class="font-mono text-xs text-ctp-subtext0">
					answered {{ formatDate(ask.answeredAt) }}
				</span>
			</div>
			<div class="mt-1 mb-3">
				<p class="font-sans text-base wrap-break-word whitespace-pre-wrap text-ctp-text">
					{{ ask.message }}
				</p>

				<div v-if="ask.answer && editingId !== ask.id" class="mt-2 rounded-lg bg-ctp-mantle p-2.5">
					<p class="mb-0.5 text-xs font-medium text-ctp-pink">amelia answered</p>
					<p class="font-sans text-sm wrap-break-word whitespace-pre-wrap text-ctp-subtext1">
						{{ ask.answer }}
					</p>
				</div>

				<form
					v-if="editingId === ask.id"
					@submit="onSubmitAnswer"
					class="mt-2 flex flex-col gap-2 rounded-lg bg-ctp-mantle p-2.5"
				>
					<textarea
						v-model="answer"
						v-bind="answerAttrs"
						rows="3"
						placeholder="write your answer..."
						class="w-full rounded border border-ctp-surface1 bg-ctp-base p-2 font-sans text-sm text-ctp-text placeholder:text-ctp-overlay0 focus:border-ctp-pink focus:outline-none"
					/>
					<div class="flex items-center justify-between gap-2 text-xs font-medium">
						<p v-if="errors.answer" class="font-mono text-xs text-ctp-red">
							{{ errors.answer }}
						</p>
						<div class="ml-auto flex gap-2">
							<button
								type="submit"
								:disabled="isSubmitting"
								class="rounded bg-ctp-pink px-3 py-1.5 font-semibold text-ctp-crust transition-opacity hover:opacity-90 disabled:opacity-50"
							>
								{{ isSubmitting ? 'saving...' : 'post answer' }}
							</button>
							<button
								type="button"
								@click="cancelEdit"
								class="rounded bg-ctp-surface0 px-3 py-1.5 text-ctp-subtext0 transition-colors hover:bg-ctp-surface1"
							>
								cancel
							</button>
						</div>
					</div>
				</form>
			</div>

			<div class="flex flex-wrap items-center justify-between gap-2 border-t border-ctp-surface0 pt-2.5">
				<div class="flex items-center gap-3 font-mono text-xs text-ctp-subtext0">
					<span>#{{ ask.id }}</span>
					<time :datetime="String(ask.createdAt)">
						{{ formatDate(ask.createdAt) }}
					</time>
				</div>

				<div class="flex flex-wrap items-center gap-2 text-xs font-medium">
					<button
						type="button"
						@click="startEdit(ask)"
						class="rounded bg-ctp-mantle px-2.5 py-1 text-ctp-pink transition-colors hover:bg-ctp-surface0"
					>
						{{ ask.answer ? 'edit answer' : 'answer' }}
					</button>

					<button
						v-if="ask.answer"
						type="button"
						:disabled="clearingId === ask.id"
						@click="clearAnswer(ask.id)"
						class="rounded bg-ctp-mantle px-2.5 py-1 text-ctp-subtext0 transition-colors hover:bg-ctp-surface0 hover:text-ctp-peach disabled:opacity-50"
					>
						{{ clearingId === ask.id ? 'removing...' : 'unanswer' }}
					</button>

					<template v-if="confirmingDeleteId !== ask.id">
						<button
							type="button"
							@click="confirmingDeleteId = ask.id"
							class="rounded bg-ctp-mantle px-2.5 py-1 text-ctp-subtext1 transition-colors hover:bg-ctp-surface0 hover:text-ctp-red"
						>
							delete
						</button>
					</template>
					<template v-else>
						<button
							type="button"
							:disabled="deletingId === ask.id"
							@click="deleteAsk(ask.id)"
							class="rounded bg-ctp-red px-2.5 py-1 font-semibold text-ctp-crust transition-opacity hover:opacity-90 disabled:opacity-50"
						>
							{{ deletingId === ask.id ? 'deleting...' : 'confirm delete' }}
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
import { Switch, SwitchGroup, SwitchLabel } from '@headlessui/vue';
import { useForm } from 'vee-validate';

const { data, refresh } = await useFetch('/api/asks');

type AskItem = NonNullable<typeof data.value>['data'][number];

const unansweredOnly = ref(false);
const editingId = ref<number | null>(null);
const clearingId = ref<number | null>(null);
const confirmingDeleteId = ref<number | null>(null);
const deletingId = ref<number | null>(null);

const askList = computed(() => data.value?.data ?? []);

const unansweredCount = computed(() => askList.value.filter(ask => !ask.answer).length);

const filteredAsks = computed(() => (unansweredOnly.value ? askList.value.filter(ask => !ask.answer) : askList.value));

const { handleSubmit, errors, isSubmitting, resetForm, defineField } = useForm<{ answer: string }>({
	initialValues: {
		answer: '',
	},
});

const [answer, answerAttrs] = defineField('answer');

const formatDate = (value: string | number | Date) =>
	new Date(value)
		.toLocaleDateString('en-us', {
			year: 'numeric',
			month: 'short',
			day: 'numeric',
		})
		.toLowerCase();

const startEdit = (ask: AskItem) => {
	confirmingDeleteId.value = null;
	editingId.value = ask.id;
	resetForm({
		values: {
			answer: ask.answer ?? '',
		},
	});
};

const cancelEdit = () => {
	editingId.value = null;
	resetForm({ values: { answer: '' } });
};

const onSubmitAnswer = handleSubmit(async values => {
	if (editingId.value === null) return;

	await $fetch(`/api/asks/${editingId.value}`, {
		method: 'PATCH',
		body: { answer: values.answer.trim() },
	});
	cancelEdit();
	await refresh();
});

const clearAnswer = async (id: number) => {
	clearingId.value = id;
	try {
		await $fetch(`/api/asks/${id}`, {
			method: 'PATCH',
			body: { answer: null },
		});
		if (editingId.value === id) {
			cancelEdit();
		}
		await refresh();
	} finally {
		clearingId.value = null;
	}
};

const deleteAsk = async (id: number) => {
	deletingId.value = id;
	try {
		await $fetch(`/api/asks/${id}`, { method: 'DELETE' });
		confirmingDeleteId.value = null;
		await refresh();
	} finally {
		deletingId.value = null;
	}
};
</script>
