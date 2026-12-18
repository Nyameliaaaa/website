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
import type { GETMusicTopArtists } from '@website/contracts';
import { onMounted } from 'vue';

const migrateDataFormat = (data: GETMusicTopArtists): MediaGridItem[] => {
	return data.data.map(artist => ({
		name: artist.name,
		imageSet: [artist.image],
		url: artist.url,
		secondaryText: `${artist.playcount} plays`,
		cardItem: {
			aria: `${artist.name} ${artist.playcount} plays`,
			alt: `${artist.name}`,
		},
	}));
};

const { loading, error, data, useFetch } = useWorker<GETMusicTopArtists>('music/top-artists');

onMounted(() => useFetch());
</script>
