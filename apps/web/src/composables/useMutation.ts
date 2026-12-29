import { WORKERS_URL } from '$lib/consts';

export const useMutation = <TBody>(endpoint: string) => {
    const mutate = async (body: TBody): Promise<string | null> => {
        try {
            const res = await fetch(`${WORKERS_URL}/${endpoint}`, {
                method: 'POST',
                body: JSON.stringify(body),
            });

            if (res.ok) return null;

            const data = await res.json().catch(() => null);
            console.error(data);
            return data?.code ?? 'UNKNOWN';
        } catch (e) {
            console.error(e);
            return 'FETCH_ERROR';
        }
    };

    return { mutate };
};