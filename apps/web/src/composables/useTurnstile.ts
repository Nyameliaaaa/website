import { onMounted, onBeforeUnmount, ref } from 'vue';

declare global {
	interface Window {
		turnstile: {
			render: (el: string | HTMLElement, opts: Record<string, unknown>) => string;
			reset: (id?: string) => void;
			remove: (id?: string) => void;
		};
	}
}

export function useTurnstile(elementId: string) {
	const token = ref('');
	let widgetId: string | undefined;

	function waitForTurnstile(): Promise<void> {
		return new Promise(resolve => {
			if (window.turnstile) {
				return resolve();
			}

			const interval = setInterval(() => {
				if (window.turnstile) {
					clearInterval(interval);
					resolve();
				}
			}, 50);
		});
	}

	onMounted(async () => {
		await waitForTurnstile();

		widgetId = window.turnstile.render(`#${elementId}`, {
			sitekey: import.meta.env.PUBLIC_TURNSTILE_SITE_KEY,
			callback: (t: string) => {
				token.value = t;
			},
			'expired-callback': () => {
				token.value = '';
			},
			'error-callback': () => {
				token.value = '';
			},
			size: 'flexible',
		});
	});

	onBeforeUnmount(() => {
		if (widgetId) {
			window.turnstile?.remove(widgetId);
		}
	});

	function reset() {
		if (widgetId) {
			window.turnstile?.reset(widgetId);
		}
	}

	return { token, reset };
}
