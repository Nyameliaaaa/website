<template>
	<form novalidate @submit.prevent="submit">
		<div class="flex flex-col gap-2">
			<div class="flex flex-col gap-2 lg:flex-row">
				<Field
					label="name"
					description="any name u want"
					name="name"
					type="text"
					placeholder="anonymous"
					:required="guestbookSignInfo.name.required"
					:max-length="guestbookSignInfo.name.maxLength"
				/>

				<SelectMenu
					label="border color"
					description="choose your message's color"
					name="borderColor"
					:options="CATPPUCCIN_MACCHIATO_COLORS.map(val => ({ label: val, value: val }))"
					:required="guestbookSignInfo.borderColor.required"
				>
					<template #selected="{ value }">
						<span :style="{ color: `var(--catppuccin-color-${value})` }">{{ value }}</span>
					</template>
					<template #option="{ option }">
						<span :style="{ color: `var(--catppuccin-color-${option.label})` }">
							{{ option.label }}
						</span>
					</template>
				</SelectMenu>
			</div>

			<div class="flex flex-col gap-2 lg:flex-row">
				<Field
					label="email"
					description="this'll be visible only to amelia"
					name="email"
					type="email"
					placeholder="hi@example.com"
					:required="guestbookSignInfo.email.required"
				/>
				<Field
					label="url"
					description="any website or profile of yours!"
					name="url"
					type="text"
					placeholder="https://example.com"
					:required="guestbookSignInfo.url.required"
					:max-length="guestbookSignInfo.url.maxLength"
				/>
			</div>

			<div class="w-full">
				<Field
					label="message"
					description="keep it nice :P i may delete ur message otherwise"
					name="message"
					placeholder="what do u wanna say :p"
					is-text-area
					:required="guestbookSignInfo.message.required"
					:max-length="guestbookSignInfo.message.maxLength"
				/>
			</div>

			<Turnstile ref="turnstileRef" name="turnstileToken" />

			<SubmitButton
				:status="mutationStatus"
				idle-text="sign :3"
				idle-icon="pencil"
				loading-text="signing :3"
				success-text="signed! sending u back in a bit ^^"
				:error-text="errorText"
			/>
		</div>

		<hr class="my-2 border border-dashed border-ctp-crust" />

		<h2 :class="`${subHeading} mb-2`">preview</h2>
		<GuestbookNote :note="note" />
	</form>
</template>

<script setup lang="ts">
import Field from '$components/forms/Field.vue';
import SelectMenu from '$components/forms/SelectMenu.vue';
import SubmitButton from '$components/forms/SubmitButton.vue';
import Turnstile from '$components/forms/Turnstile.vue';
import GuestbookNote from '$components/guestbook/GuestbookNote.vue';
import { useFormMutation } from '$composables/useFormMutation';
import { subHeading } from '$lib/classes';
import { guestbookSignInfo, guestbookSignSchema } from '@website/contracts';
import { CATPPUCCIN_MACCHIATO_COLORS } from '@website/lib';
import { navigate } from 'astro:transitions/client';
import { computed } from 'vue';
import z from 'zod';

const validURL = (url?: string) => {
	const parsed = z.httpUrl().safeParse(values.payload?.url);

	if (parsed.success) {
		return parsed.data;
	}

	return null;
};

const note = computed(() => {
	return {
		id: 0,
		name: values.payload?.name || 'anonymous',
		message: values.payload?.message || 'your message will appear here',
		createdAt: new Date().toISOString(),
		ameliaReply: null,
		url: validURL(values.payload?.url),
		borderColor: values.payload?.borderColor ?? 'pink',
	};
});

const {
	submit,
	status: mutationStatus,
	errorText,
	turnstileRef,
	values,
} = useFormMutation(
	guestbookSignSchema,
	'guestbook',
	{ name: '', email: '', message: '', url: '', borderColor: 'pink' },
	{
		onSuccess: () => {
			setTimeout(() => navigate('/guestbook'), 3000);
		},
		getErrorText: code => {
			if (code === 'TURNSTILE_FAILED') return "something's fishy about this, are you a fishmonger?";
			if (code === 'DISABLED_FORM') return "you can't sign the guestbook right now </3";
		},
	}
);
</script>
