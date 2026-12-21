<template>
	<div class="mb-4 flex items-center justify-between">
		<h1 class="text-2xl font-bold text-ctp-pink">form settings</h1>
		<span v-if="data?.data" class="font-mono text-xs text-ctp-subtext0">
			{{ data.data.filter(f => f.enabled).length }} / {{ data.data.length }} enabled
		</span>
	</div>

	<p v-if="!data?.data?.length" class="rounded-md bg-ctp-mantle p-2 text-sm text-ctp-subtext0">no forms configured!</p>

	<ul v-else class="grid grid-cols-1 gap-3 sm:grid-cols-2">
		<SwitchGroup
			v-for="form in data.data"
			:key="form.form"
			as="li"
			class="flex items-center justify-between rounded-md border border-ctp-surface0 bg-ctp-base p-3"
		>
			<SwitchLabel class="cursor-pointer font-medium text-ctp-text">
				{{ formatFormName(form.form) }}
			</SwitchLabel>

			<Switch
				:model-value="form.enabled"
				:disabled="togglingForm === form.form"
				@update:model-value="() => toggleForm(form.form)"
				:class="form.enabled ? 'bg-ctp-pink' : 'bg-ctp-mantle'"
				class="relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full! transition-colors disabled:opacity-50"
			>
				<span class="sr-only">toggle {{ formatFormName(form.form) }}</span>
				<span
					class="inline-block h-4 w-4 transform rounded-full transition-all duration-300"
					:class="form.enabled ? 'translate-x-6 bg-ctp-mantle' : 'translate-x-1 bg-ctp-surface0'"
				/>
			</Switch>
		</SwitchGroup>
	</ul>
</template>

<script setup lang="ts">
import { Switch, SwitchGroup, SwitchLabel } from '@headlessui/vue';

const { data, refresh } = await useFetch('/api/forms');

const togglingForm = ref<string | null>(null);

const toggleForm = async (form: string) => {
	togglingForm.value = form;
	try {
		await $fetch(`/api/forms/${form}/toggle`, { method: 'PATCH' });
		await refresh();
	} finally {
		togglingForm.value = null;
	}
};

const prettyOverrides: Record<string, string> = {
	guestbookSign: 'sign guestbook',
	guestbookReport: 'report guestbook',
	messageForm: 'send message',
	askAQuestion: 'ask a question',
};

const formatFormName = (key: string) =>
	prettyOverrides[key] ??
	key
		.replace(/([A-Z])/g, ' $1')
		.trim()
		.toLowerCase();
</script>
