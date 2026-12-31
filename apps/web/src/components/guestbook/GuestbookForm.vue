<template>
	<FormWithTurnstile>
		<FieldRow>
			<Field
				label="name"
				description="any name u want"
				name="name"
				type="text"
				placeholder="anonymous"
				v-bind="guestbookSignInfo.name"
			/>

			<SelectMenu
				label="border color"
				description="choose your message's color"
				name="borderColor"
				:options="CATPPUCCIN_MACCHIATO_COLORS.map(val => ({ label: val, value: val }))"
				v-bind="guestbookSignInfo.borderColor"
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
		</FieldRow>

		<FieldRow>
			<Field
				label="email"
				description="this'll be visible only to amelia"
				name="email"
				type="email"
				placeholder="hi@example.com"
				v-bind="guestbookSignInfo.email"
			/>

			<Field
				label="website"
				description="any website or profile of yours!"
				name="url"
				type="url"
				placeholder="https://example.com"
				v-bind="guestbookSignInfo.url"
			/>
		</FieldRow>

		<Field
			label="message"
			description="keep it nice :P i may delete ur message otherwise"
			name="message"
			placeholder="what do u wanna say :p"
			is-text-area
			v-bind="guestbookSignInfo.message"
		/>

		<template #after>
			<hr class="my-2 border border-dashed border-ctp-crust" />

			<h2 :class="`${subHeading} mb-2`">preview</h2>
			<GuestbookNote :note="note" />
		</template>
	</FormWithTurnstile>
</template>

<script setup lang="ts">
import Field from '$components/forms/Field.vue';
import FieldRow from '$components/forms/FieldRow.vue';
import FormWithTurnstile from '$components/forms/FormWithTurnstile.vue';
import SelectMenu from '$components/forms/SelectMenu.vue';
import GuestbookNote from '$components/guestbook/GuestbookNote.vue';
import { useFormMutation } from '$composables/useFormMutation';
import { subHeading } from '$lib/classes';
import { guestbookSignInfo, guestbookSignSchema } from '@website/contracts';
import { CATPPUCCIN_MACCHIATO_COLORS } from '@website/lib';
import { navigate } from 'astro:transitions/client';
import { computed } from 'vue';
import z from 'zod';

const validURL = (url?: string) => {
	const parsed = z.httpUrl().safeParse(url);
	return parsed.success ? parsed.data : null;
};

const { values } = useFormMutation(
	guestbookSignSchema,
	'guestbook',
	{ name: '', email: '', message: '', url: '', borderColor: 'pink' },
	{
		button: {
			idleText: 'sign :3',
			idleIcon: 'pencil',
			loadingText: 'signing :3',
		},
		successMessage: 'signed! sending u back in a bit ^^',
		errorMessages: { DISABLED_FORM: "you can't sign the guestbook right now </3" },
		onSuccess: () => {
			setTimeout(() => navigate('/guestbook'), 3000);
		},
	}
);

const note = computed(() => ({
	id: 0,
	name: values.payload?.name || 'anonymous',
	message: values.payload?.message || 'your message will appear here',
	createdAt: new Date().toISOString(),
	ameliaReply: null,
	url: validURL(values.payload?.url),
	borderColor: values.payload?.borderColor ?? 'pink',
}));
</script>
