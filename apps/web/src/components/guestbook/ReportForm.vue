<template>
	<ReportModal :note="note" v-model:is-open="isOpen" />
</template>

<script setup lang="ts">
import ReportModal from '$components/guestbook/ReportModal.vue';
import { useFormMutation } from '$composables/useFormMutation';
import { postGuestbookReportSchema, type GETGuestbookID } from '@website/contracts';

const props = defineProps<{ note: GETGuestbookID }>();
const isOpen = defineModel<boolean>('isOpen', { required: true });
const notFound = 'you may not report nothing. literally 1984';

useFormMutation(
	postGuestbookReportSchema,
	`guestbook/${props.note.id}/report`,
	{ message: '' },
	{
		button: {
			idleText: 'report',
			idleIcon: 'report',
			loadingText: 'reporting :3',
		},
		successMessage: 'reported!',
		errorMessages: {
			DISABLED_FORM: 'you may not report notes at this time due to Reasons(TM)',
			ENTRY_NOT_FOUND: notFound,
			INVALID_ID: notFound,
		},
		onSuccess: () => {
			isOpen.value = false;
		},
	}
);
</script>
