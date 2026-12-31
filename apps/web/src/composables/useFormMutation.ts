import type Turnstile from '$components/forms/Turnstile.vue';
import { buttonPropsKey } from '$composables/useButtonProps';
import { formPropsKey } from '$composables/useFormProps';
import { useMutation } from '$composables/useMutation';
import type { ButtonProps } from '$types/button';
import { toTypedSchema } from '@vee-validate/zod';
import { withTurnstile, type WithTurnstileReturn } from '@website/contracts';
import { useForm } from 'vee-validate';
import { provide, ref } from 'vue';
import { toast } from 'vue3-toastify';
import type { z } from 'zod';

const showError = (message: string) =>
	toast.error(message, { autoClose: 6000, theme: 'auto', position: 'bottom-center' });

const turnstileError = "something's fishy about this, are you a fishmonger?";

export const useFormMutation = <T extends z.ZodType>(
	schema: T,
	endpoint: string,
	initialPayload: WithTurnstileReturn<T>['payload'],
	options: {
		button: ButtonProps;
		errorMessages?: Record<string, string>;
		onSuccess?: () => Promise<void> | void;
		successMessage: string;
	}
) => {
	type Values = WithTurnstileReturn<T>;

	const { mutate } = useMutation<Values>(endpoint);
	const { handleSubmit, resetForm, values } = useForm({
		validationSchema: toTypedSchema(withTurnstile(schema)),
		initialValues: { payload: initialPayload } as { payload: any },
	});

	const turnstileRef = ref<InstanceType<typeof Turnstile>>();

	const resetTurnstile = () => {
		turnstileRef.value?.reset();
	};

	const reset = () => {
		resetForm();
		resetTurnstile();
	};

	const submit = handleSubmit(
		async values => {
			const code = await mutate(values as Values);

			if (code) {
				const messages: Record<string, string> = { TURNSTILE_FAILED: turnstileError, ...options.errorMessages };
				showError(messages[code] ?? 'something went wrong!');
				resetTurnstile();
				return;
			}

			toast.success(options.successMessage, {
				autoClose: 3000,
				theme: 'auto',
				position: 'bottom-center',
			});

			await options.onSuccess?.();
		},
		({ errors }) => {
			const fields = Object.keys(errors);
			const onlyTurnstile = fields.length === 1 && fields[0] === 'turnstileToken';

			showError(onlyTurnstile ? turnstileError : 'check the fields and try again!');
			requestAnimationFrame(() => document.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
		}
	);

	provide(buttonPropsKey, options.button);
	provide(formPropsKey, { submit, turnstileRef });
	return { values, reset };
};
