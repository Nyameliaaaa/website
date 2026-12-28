import { DEEZER_FALLBACK_ARTIST_IMAGES, MUSIC_PLACEHOLDERS, TTL } from '$/lib/consts';
import { cachedFetch, cacheKey } from '$/lib/requests';

export const getReleaseCoverUrl = (params: {
	caaReleaseMbid?: string;
	releaseMbid?: string;
	releaseGroupMbid?: string;
	placeholder: string;
}) => {
	const possibleURLs: string[] = [];

	if (params.caaReleaseMbid) {
		possibleURLs.push(`https://coverartarchive.org/release/${params.caaReleaseMbid}/front-500`);
	}

	if (params.releaseMbid) {
		possibleURLs.push(`https://coverartarchive.org/release/${params.releaseMbid}/front-500`);
	}

	if (params.releaseGroupMbid) {
		possibleURLs.push(`https://coverartarchive.org/release-group/${params.releaseGroupMbid}/front-500`);
	}

	possibleURLs.push(params.placeholder);
	return possibleURLs;
};

const useIfNotDeezerPlaceholder = (image: string) => {
	return !DEEZER_FALLBACK_ARTIST_IMAGES.includes(image) ? image : undefined;
};

export const getArtistImage = async (name: string, key: string): Promise<string> => {
	try {
		const res = await cachedFetch({
			key: await cacheKey(key, name),
			url: `https://api.deezer.com/search/artist?q=${encodeURIComponent(name)}&limit=1`,
			ttl: TTL.DEEZER_ARTIST_AVATAR,
		});

		return (
			useIfNotDeezerPlaceholder(res.data?.[0]?.picture_big) ??
			useIfNotDeezerPlaceholder(res.data?.[0]?.picture_medium) ??
			MUSIC_PLACEHOLDERS.ARTIST
		);
	} catch {
		return MUSIC_PLACEHOLDERS.ARTIST;
	}
};
