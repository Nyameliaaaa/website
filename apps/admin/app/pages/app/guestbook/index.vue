<template>
	<h1 class="mb-3 text-2xl font-bold text-ctp-pink">guestbook</h1>

	<li class="flex flex-col gap-2">
		<template v-if="data" v-for="note in data.data">
			<ul
				class="rounded-md border-2 bg-ctp-mantle p-2"
				:style="{ borderColor: `var(--catppuccin-color-${note.borderColor})` }"
			>
				<p>#{{ note.id }}</p>
				<p>{{ note.name }}</p>
				<p class="wrap-break-word">{{ note.message }}</p>
			</ul>
		</template>
	</li>
</template>

<script setup lang="ts">
const { data, refresh } = await useFetch('/api/guestbook');

async function deleteEntry(id) {
	await $fetch(`/api/admin/guestbook/${id}`, { method: 'DELETE' });
	await refresh(); // re-pull the list after mutation
}
</script>
