<template>
	<TransitionRoot :show="isOpen" as="template" :v-bind="transitionRootProps">
		<Dialog @close="isOpen = false" class="relative z-50">
			<div class="fixed inset-0 bg-ctp-crust/70" aria-hidden="true" />

			<div class="fixed inset-0 flex items-center justify-center p-4">
				<DialogPanel class="max-h-[90dvh] w-full max-w-lg overflow-y-auto rounded-lg border-2 border-ctp-mantle">
					<form novalidate @submit.prevent="form.submit">
						<div class="flex items-center justify-between border-b-2 border-ctp-surface0 bg-ctp-base p-4">
							<div>
								<DialogTitle class="text-lg font-semibold text-ctp-pink">report note</DialogTitle>
								<DialogDescription class="text-ctp-subtext0">some people are assholes yk</DialogDescription>
							</div>
							<button
								type="button"
								@click="isOpen = false"
								aria-label="close this modal"
								title="close this modal"
								class="rounded-full p-2 text-lg text-ctp-subtext0 hover:bg-ctp-surface0 hover:text-ctp-text! motion-safe:transition-colors motion-safe:duration-300"
							>
								<Icon icon="mdi:close" />
							</button>
						</div>
						<div class="flex flex-col gap-2 bg-ctp-base p-4">
							<GuestbookNote :note="note" :no-report="true" />
							<hr class="text-ctp-surface0" />

							<div class="flex flex-col gap-3">
								<Field
									label="reason"
									name="message"
									placeholder="what's wrong w this note"
									is-text-area
									v-bind="guestbookReportInfo.message"
								/>
								<Turnstile :ref="el => (form.turnstileRef.value = el as any)" :max-width="true" />
							</div>
						</div>
						<div class="flex justify-end gap-2 border-t-2 border-ctp-surface0 bg-ctp-base p-4">
							<SubmitButton :max-width="false" />
						</div>
					</form>
				</DialogPanel>
			</div>
		</Dialog>
	</TransitionRoot>
</template>

<script lang="ts" setup>
import Field from '$components/forms/Field.vue';
import SubmitButton from '$components/forms/SubmitButton.vue';
import Turnstile from '$components/forms/Turnstile.vue';
import GuestbookNote from '$components/guestbook/GuestbookNote.vue';
import { useFormProps } from '$composables/useFormProps';
import { Dialog, DialogDescription, DialogPanel, DialogTitle, TransitionRoot } from '@headlessui/vue';
import { Icon } from '@iconify/vue';
import { guestbookReportInfo, type GETGuestbookID } from '@website/contracts';

const props = defineProps<{ note: GETGuestbookID }>();
const isOpen = defineModel<boolean>('isOpen', { required: true });

const transitionRootProps = {
	enter: 'transition-opacity motion-safe:duration-300',
	enterFrom: 'opacity-0',
	enterTo: 'opacity-100',
	leave: 'transition-opacity motion-safe:duration-300',
	leaveFrom: 'opacity-100',
	leaveTo: 'opacity-0',
};

const form = useFormProps();
</script>
