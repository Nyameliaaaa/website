<template>
	<div class="mb-4 flex items-center justify-between">
		<h1 class="text-2xl font-bold text-ctp-pink">statuses</h1>
		<span v-if="statusList.length" class="font-mono text-xs text-ctp-subtext0">
			{{ statusList.length }} {{ statusList.length === 1 ? 'status' : 'statuses' }}
		</span>
	</div>

	<!-- post new status via vee-validate -->
	<form @submit="onSubmit" class="mb-5 flex flex-col gap-2 rounded-lg border-2 border-ctp-surface0 bg-ctp-base p-3">
		<label for="status-text" class="font-mono text-xs text-ctp-subtext1"> new status </label>
		<textarea
			id="status-text"
			v-model="text"
			v-bind="textAttrs"
			rows="2"
			placeholder="what are you up to right now?"
			class="w-full rounded border border-ctp-surface1 bg-ctp-mantle p-2 font-sans text-sm text-ctp-text placeholder:text-ctp-overlay0 focus:border-ctp-pink focus:outline-none"
		/>

		<div class="flex items-center justify-between gap-2">
			<p v-if="errors.text" class="font-mono text-xs text-ctp-red">
				{{ errors.text }}
			</p>

			<button
				type="submit"
				:disabled="isSubmitting"
				class="ml-auto rounded bg-ctp-pink px-3 py-1.5 text-xs font-semibold text-ctp-crust transition-opacity hover:opacity-90 disabled:opacity-50"
			>
				{{ isSubmitting ? 'posting...' : 'post status' }}
			</button>
		</div>
	</form>

	<!-- statuses feed -->
	<p
		v-if="!statusList.length"
		class="rounded-lg border-2 border-ctp-surface0 bg-ctp-base p-4 text-sm text-ctp-subtext0"
	>
		no statuses posted yet!
	</p>

	<ul v-else class="mt-3 flex flex-col gap-3">
		<li
			v-for="item in statusList"
			:key="item.id"
			class="flex flex-col gap-2 rounded-lg border-2 border-ctp-surface0 bg-ctp-base p-3"
		>
			<p class="font-sans text-base wrap-break-word whitespace-pre-wrap text-ctp-text">
				{{ item.text }}
			</p>

			<div class="flex items-center justify-between gap-2 border-t border-ctp-surface0 pt-2">
				<div class="flex items-center gap-3 font-mono text-xs text-ctp-subtext0">
					<span>#{{ item.id }}</span>
					<time :datetime="String(item.createdAt)">
						{{ formatDate(item.createdAt) }}
					</time>
				</div>

				<div class="flex items-center gap-2 text-xs font-medium">
					<template v-if="confirmingDeleteId !== item.id">
						<button
							type="button"
							@click="confirmingDeleteId = item.id"
							class="rounded bg-ctp-mantle px-2.5 py-1 text-ctp-subtext1 transition-colors hover:bg-ctp-surface0 hover:text-ctp-red"
						>
							delete
						</button>
					</template>
					<template v-else>
						<button
							type="button"
							:disabled="deletingId === item.id"
							@click="deleteStatus(item.id)"
							class="rounded bg-ctp-red px-2.5 py-1 font-semibold text-ctp-crust transition-opacity hover:opacity-90 disabled:opacity-50"
						>
							{{ deletingId === item.id ? 'deleting...' : 'confirm delete' }}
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
import { useForm } from 'vee-validate';

const { data, refresh } = await useFetch('/api/statuses');

const statusList = computed(() => data.value?.data ?? []);

const confirmingDeleteId = ref<number | null>(null);
const deletingId = ref<number | null>(null);

const { handleSubmit, errors, isSubmitting, resetForm, defineField } = useForm<{ text: string }>({
	initialValues: {
		text: '',
	},
});

const [text, textAttrs] = defineField('text');

const formatDate = (value: string | number | Date) =>
	new Date(value)
		.toLocaleDateString('en-us', {
			year: 'numeric',
			month: 'short',
			day: 'numeric',
		})
		.toLowerCase();

const onSubmit = handleSubmit(async values => {
	await $fetch('/api/statuses', {
		method: 'POST',
		body: { text: values.text.trim() },
	});
	resetForm();
	await refresh();
});

const deleteStatus = async (id: number) => {
	deletingId.value = id;
	try {
		await $fetch(`/api/statuses/${id}`, { method: 'DELETE' });
		confirmingDeleteId.value = null;
		await refresh();
	} finally {
		deletingId.value = null;
	}
};
</script>
