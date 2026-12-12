<template>
	<div>
		<h1 class="mb-4 text-2xl font-bold text-ctp-pink">nyamelia admin</h1>

		<div class="grid grid-cols-1 gap-3 sm:grid-cols-3">
			<NuxtLink
				to="/app/guestbook"
				class="rounded-lg border-2 border-ctp-surface0 bg-ctp-base p-4 transition-colors hover:border-ctp-pink/60"
			>
				<p class="font-mono text-xs text-ctp-subtext0">reported entries</p>
				<p class="text-3xl font-bold" :class="reportedCount === 0 ? 'text-ctp-green' : 'text-ctp-red'">
					{{ reportedCount }}
				</p>
			</NuxtLink>

			<NuxtLink
				to="/app/asks"
				class="rounded-lg border-2 border-ctp-surface0 bg-ctp-base p-4 transition-colors hover:border-ctp-pink/60"
			>
				<p class="font-mono text-xs text-ctp-subtext0">unanswered asks</p>
				<p class="text-3xl font-bold text-ctp-pink">{{ unansweredCount }}</p>
			</NuxtLink>

			<NuxtLink
				to="/app/messages"
				class="rounded-lg border-2 border-ctp-surface0 bg-ctp-base p-4 transition-colors hover:border-ctp-pink/60"
			>
				<p class="font-mono text-xs text-ctp-subtext0">messages</p>
				<p class="text-3xl font-bold text-ctp-text">{{ messageCount }}</p>
			</NuxtLink>
		</div>
	</div>
</template>

<script setup lang="ts">
const { data: guestbook } = await useFetch('/api/guestbook');
const { data: asks } = await useFetch('/api/asks');
const { data: messages } = await useFetch('/api/messages');

const reportedCount = computed(() => guestbook.value?.data.filter(e => e.reports.length > 0).length ?? 0);
const unansweredCount = computed(() => asks.value?.data.filter(a => !a.answer).length ?? 0);
const messageCount = computed(() => messages.value?.data.length ?? 0);
</script>
