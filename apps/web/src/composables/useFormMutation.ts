import type Turnstile from '$components/forms/Turnstile.vue';
import { useFormSubmit } from '$composables/useFormSubmit';
import { useMutation } from '$composables/useMutation';
import { toTypedSchema } from '@vee-validate/zod';
import { withTurnstile, type WithTurnstileReturn } from '@website/contracts';
import { useForm } from 'vee-validate';
import { ref } from 'vue';
import type { z } from 'zod';

export function useFormMutation<T extends z.ZodType>(
	schema: T,
	endpoint: string,
	initialPayload: WithTurnstileReturn<typeof schema>['payload'],
	options?: {
		onSuccess?: () => Promise<void> | void;
		getErrorText?: (code: string | null) => string | undefined;
	}
) {
	type Values = WithTurnstileReturn<typeof schema>;

	const { mutate, mutationError } = useMutation<Values>(endpoint);

	const { handleSubmit, resetForm, values, setFieldValue } = useForm({
		validationSchema: toTypedSchema(withTurnstile(schema)),
		initialValues: { payload: initialPayload } as { payload: any },
	});

	const turnstileRef = ref<InstanceType<typeof Turnstile>>();

	const resetTurnstile = () => {
		setFieldValue('turnstileToken', '');
		turnstileRef.value?.reset();
	};

	const { status, execute, errorText } = useFormSubmit<Values>(values => mutate(values), {
		onSuccess: async () => {
			await options?.onSuccess?.();
		},
		onError: () => resetTurnstile(),
		getErrorText: () => options?.getErrorText?.(mutationError.value),
	});

	const submit = handleSubmit(async values => {
		await execute(values as Values);
	});

	return { submit, status, errorText, turnstileRef, resetForm, values, resetTurnstile };
}
