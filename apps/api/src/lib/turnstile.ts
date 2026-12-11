// src/lib/turnstile.ts
interface TurnstileResult {
	success: boolean;
	'error-codes'?: string[];
	action?: string;
	hostname?: string;
}

export async function verifyTurnstile(
	token: string | undefined | null,
	secret: string,
	remoteip?: string | null
): Promise<boolean> {
	if (!token) return false;

	const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify({
			secret,
			response: token,
			...(remoteip ? { remoteip } : {}),
		}),
	});

	const result: TurnstileResult = await res.json();
	return result.success;
}
