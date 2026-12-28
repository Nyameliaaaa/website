<template>
	<div class="fixed right-6 bottom-6 z-50">
		<button
			class="accentedOutline rounded-md bg-ctp-surface0 p-2 text-lg text-ctp-text drop-shadow-md"
			@click="() => toggle()"
			:aria-label="isPlaying ? 'pause background music' : 'play background music'"
			:aria-pressed="isPlaying"
		>
			<Icon
				aria-hidden="true"
				:icon="isPlaying ? 'mdi:pause' : 'mdi:play'"
				size="48"
				:title="isPlaying ? 'pause the song' : 'play the song'"
			/>
		</button>
	</div>

	<audio
		ref="audioElement"
		src="/gimme_x_gimme.mp3"
		preload="auto"
		@timeupdate="saveTime"
		@ended="handleEnd"
		loop
	></audio>
</template>

<script setup lang="ts">
import { Icon } from '@iconify/vue';
import { useStorage } from '@vueuse/core';
import { computed, onMounted, onUnmounted, ref } from 'vue';

const audioElement = ref<HTMLAudioElement | null>(null);
const canPlay = useStorage('music-playing', true);
const resumeTime = useStorage('music-time', 0, sessionStorage);
const hasInteracted = ref(false);
const isPlaying = computed(() => canPlay.value && hasInteracted.value);

const confirmInteraction = () => {
	if (!hasInteracted.value) {
		hasInteracted.value = true;
	}
};

const saveTime = () => {
	if (!audioElement.value) return;
	resumeTime.value = audioElement.value.currentTime;
};

const handleEnd = () => {
	canPlay.value = false;
	resumeTime.value = 0;
};

const play = () => {
	if (!audioElement.value) return;

	audioElement.value
		.play()
		.then(() => {
			canPlay.value = true;
		})
		.catch(error => {
			console.warn('no autoplay!', error);
			canPlay.value = false;
		});
};

const pause = () => {
	if (!audioElement.value) return;

	audioElement.value.pause();
	canPlay.value = false;
};

const toggle = () => {
	const wasPlaying = isPlaying.value;
	confirmInteraction();
	wasPlaying ? pause() : play();
};

const handleFirstClick = (event: PointerEvent) => {
	if (canPlay.value) {
		confirmInteraction();
		play();
	}

	document.removeEventListener('click', handleFirstClick);
};

onMounted(() => {
	if (audioElement.value) {
		audioElement.value.currentTime = resumeTime.value;
	}

	document.addEventListener('click', handleFirstClick);
});

onUnmounted(() => {
	document.removeEventListener('click', handleFirstClick);
});
</script>
