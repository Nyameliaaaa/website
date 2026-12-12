<!-- app/pages/admin.vue -->
<script setup lang="ts">
const { clear } = useUserSession();

async function logout() {
	await clear();
	await navigateTo('/');
}
</script>

<template>
	<div>
		<h1>admin panel</h1>
		<button @click="logout">log out</button>
	</div>
</template>
