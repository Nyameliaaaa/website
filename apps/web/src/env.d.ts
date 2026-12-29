/// <reference types="astro/client" />

interface Window {
	turnstile: {
		render: (el: string | HTMLElement, opts: Record<string, unknown>) => string;
		reset: (id?: string) => void;
		remove: (id?: string) => void;
	};
}
