<script setup lang="ts"></script>

<template>
	<div>
		<h1>admin panel</h1>
		<code>
			<pre>{{ JSON.stringify(entries, null, 4) }}</pre>
		</code>
	</div>
</template>

<script setup>
const { data: entries, refresh } = await useFetch('/api/guestbook');

async function deleteEntry(id) {
	await $fetch(`/api/admin/guestbook/${id}`, { method: 'DELETE' });
	await refresh(); // re-pull the list after mutation
}
</script>
