
export const getOrigin = (origin: string) => {
	if (!origin) {
		return null;
	}

	const allowed = ['http://localhost:4321', 'https://nyamelia.pages.dev', 'https://nyamelia.is-immensely.gay'];
	const staging = /^https:\/\/[a-z0-9-]+\.nyamelia\.pages\.dev$/;
	const tunnel = /^https:\/\/[a-z0-9-]+\.trycloudflare\.com$/;

	if (allowed.includes(origin) || tunnel.test(origin) || staging.test(origin)) {
		return origin;
	}

	return null;
};



