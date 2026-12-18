<template>
	<div class="my-3 not-prose">
		<AsyncState :loading="loading" :error="error" :empty="data?.data.length === 0">
			<MediaGrid v-if="data" :data="migrateDataFormat(data)" />
		</AsyncState>
	</div>
</template>

<script setup lang="ts">
import AsyncState from '$components/ui/AsyncState.vue';
import MediaGrid from '$components/ui/MediaGrid.vue';
import { useWorker } from '$composables/useWorker';
import type { MediaGridItem } from '$types/media';
import type { GETMusicTopAlbums } from '@website/contracts';
import { onMounted } from 'vue';

const migrateDataFormat = (data: GETMusicTopAlbums): MediaGridItem[] => {
	return data.data.map(album => ({
		name: album.name,
		imageSet: album.images,
		url: album.url,
		secondaryText: album.artist,
		tertiaryText: `${album.playcount} plays`,
		cardItem: {
			aria: `${album.name} by ${album.artist} — ${album.playcount} plays`,
			alt: `${album.name} by ${album.artist}`,
		},
	}));
};

const { loading, error, data, useFetch } = useWorker<GETMusicTopAlbums>('music/top-albums');

onMounted(() => useFetch());
</script>
