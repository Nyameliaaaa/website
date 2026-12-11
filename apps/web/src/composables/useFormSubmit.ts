import { ref } from 'vue';

type MutationStatus = 'idle' | 'success' | 'error';

export const useFormSubmit = <TValues>(
	mutate: (values: TValues) => Promise<boolean>,
	options?: {
		onSuccess?: () => Promise<void> | void;
		onError?: () => Promise<void> | void;
		getErrorText?: () => string | undefined;
	}
) => {
	const status = ref<MutationStatus>('idle');
	const errorText = ref<string>('something went wrong!');

	const execute = async (values: TValues) => {
		status.value = 'idle';

		try {
			const ok = await mutate(values);

			if (!ok) {
				status.value = 'error';
				errorText.value = options?.getErrorText?.() ?? '';
				await options?.onError?.();
				return;
			}

			status.value = 'success';
			await options?.onSuccess?.();
		} catch {
			status.value = 'error';
			errorText.value = options?.getErrorText?.() ?? '';
			await options?.onError?.();
		}
	};

	return {
		status,
		execute,
		errorText,
	};
};
