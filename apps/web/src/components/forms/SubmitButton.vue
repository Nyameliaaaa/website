<template>
	<div>
		<button
			type="submit"
			:class="[
				'rounded-md border-2 px-5 py-1 font-semibold motion-safe:transition-all motion-safe:duration-300',
				'disabled:cursor-not-allowed! disabled:border-ctp-surface0 disabled:bg-ctp-crust',
				'enabled:cursor-pointer enabled:border-ctp-pink enabled:bg-ctp-mantle enabled:text-ctp-pink enabled:hover:bg-ctp-surface0',
				{ 'max-md:flex max-md:w-full max-md:justify-center': maxWidth },
			]"
			:disabled="isSubmitting"
			id="submit"
		>
			<div class="flex flex-row items-center gap-2">
				<Icon
					:icon="`mdi:${isSubmitting ? 'loading' : idleIcon}`"
					:class="{ 'animate-spin': isSubmitting }"
					size="20"
				/>
				<span>{{ isSubmitting ? loadingText : idleText }}</span>
			</div>
		</button>
	</div>
</template>

<script setup lang="ts">
import { useButtonProps } from '$composables/useButtonProps';
import { Icon } from '@iconify/vue';
import { useFormContext } from 'vee-validate';

withDefaults(defineProps<{ maxWidth?: boolean }>(), { maxWidth: true });
const { idleText, idleIcon, loadingText } = useButtonProps();
const { isSubmitting } = useFormContext();
</script>
