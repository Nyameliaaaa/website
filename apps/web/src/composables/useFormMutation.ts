import type Turnstile from '$components/forms/Turnstile.vue';
import { useMutation } from '$composables/useMutation';
import { toTypedSchema } from '@vee-validate/zod';
import { withTurnstile, type WithTurnstileReturn } from '@website/contracts';
import { useForm } from 'vee-validate';
import { inject, provide, ref, type InjectionKey, type Ref } from 'vue';
import { toast } from 'vue3-toastify';
import type { z } from 'zod';

type Status = 'idle' | 'success' | 'error';

interface ButtonText {
	idleText: string;
	idleIcon: string;
	loadingText: string;
}

interface SubmitState extends ButtonText {
	status: Ref<Status>;
	errorText: Ref<string>;
}

const submitStateKey: InjectionKey<SubmitState> = Symbol('submitState');

export function useSubmitState() {
	const state = inject(submitStateKey);
	if (!state) throw new Error('useSubmitState needs useFormMutation in a parent');
	return state;
}

const formStateKey: InjectionKey<{
	submit: (e?: Event) => Promise<unknown>;
	turnstileRef: Ref<InstanceType<typeof Turnstile> | undefined>;
}> = Symbol('formState');

export function useFormState() {
	const state = inject(formStateKey);
	if (!state) throw new Error('useFormState needs useFormMutation in a parent');
	return state;
}

export function useFormMutation<T extends z.ZodType>(
	schema: T,
	endpoint: string,
	initialPayload: WithTurnstileReturn<T>['payload'],
	options: {
		button: ButtonText & { successText: string };
		errorMessages?: Record<string, string>;
		onSuccess?: () => Promise<void> | void;
	}
) {
	type Values = WithTurnstileReturn<T>;

	const { mutate } = useMutation<Values>(endpoint);
	const { handleSubmit, resetForm, values, setFieldValue } = useForm({
		validationSchema: toTypedSchema(withTurnstile(schema)),
		initialValues: { payload: initialPayload } as { payload: any },
	});

	const status = ref<Status>('idle');
	const errorText = ref('');
	const turnstileRef = ref<InstanceType<typeof Turnstile>>();

	const resetTurnstile = () => {
		turnstileRef.value?.reset();
	};

	const reset = () => {
		resetForm();
		resetTurnstile();
		status.value = 'idle';
	};

	const submit = handleSubmit(
		async values => {
			status.value = 'idle';
			const code = await mutate(values as Values);

			if (code) {
				const messages: Record<string, string> = {
					TURNSTILE_FAILED: "something's fishy about this, are you a fishmonger?",
					...options.errorMessages,
				};

				errorText.value = messages[code] ?? 'something went wrong!';
				status.value = 'error';

				resetTurnstile();
				return;
			}

			status.value = 'success';

			toast(options.button.successText, {
				autoClose: 3000,
				type: 'success',
				theme: 'auto',
				position: 'bottom-center',
			});

			await options.onSuccess?.();
		},
		() => requestAnimationFrame(() => document.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus())
	);

	provide(submitStateKey, { ...options.button, status, errorText });
	provide(formStateKey, { submit, turnstileRef });
	return { values, reset };
}
