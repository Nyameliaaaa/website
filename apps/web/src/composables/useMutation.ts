import { WORKERS_URL } from '$lib/consts';
import { ref } from 'vue';

export const useMutation = <TBody>(endpoint: string) => {
	const mutating = ref(false);
	const mutationError = ref<string | null>(null);

	const mutate = async (body: TBody) => {
		mutating.value = true;
		mutationError.value = null;

		try {
			const res = await fetch(`${WORKERS_URL}/api/${endpoint}`, {
				method: 'POST',
				body: JSON.stringify(body),
			});

			if (!res.ok) {
				const data = await res.json().catch(() => null);
				console.error(data);
				mutationError.value = data.code;

				return false;
			}

			return true;
		} catch (e) {
			console.error(e);
			mutationError.value = 'FETCH_ERROR';

			return false;
		} finally {
			mutating.value = false;
		}
	};

	return { mutating, mutationError, mutate };
};
