import type { requireRateLimit } from '$/middleware/rateLimit';

export const LISTENBRAINZ_BASE = 'https://api.listenbrainz.org/1';
export const LISTENBRAINZ_USER = 'nyameliaaaa';

export const DEEZER_FALLBACK_ARTIST_IMAGES = [
	'https://cdn-images.dzcdn.net/images/artist//500x500-000000-80-0-0.jpg',
	'https://cdn-images.dzcdn.net/images/artist/d41d8cd98f00b204e9800998ecf8427e/500x500-000000-80-0-0.jpg',
	'https://cdn-images.dzcdn.net/images/artist//250x250-000000-80-0-0.jpg',
];

export const MUSIC_PLACEHOLDERS = {
	TRACK: '/music/placeholders/track.png',
	ALBUM: '/music/placeholders/album.png',
	ARTIST: '/music/placeholders/artist.png',
};

export const ADMIN_BASE = 'https://admin.nyamelia.workers.dev/app';

export const TTL = {
	MUSICBRAINZ_MBID: 7 * 24 * 60 * 60, // 1 week
	DEEZER_ARTIST_AVATAR: 7 * 24 * 60 * 60, // 1 week
	LISTENBRAINZ_RECENT_SONGS: 5 * 60, // 5 minutes
	LISTENBRAINZ_TOP_ARTISTS: 30 * 60, // 30 minutes
	LISTENBRAINZ_TOP_ALBUMS: 24 * 60 * 60, // 1 day
};

export const RATELIMITS = {
	GUESTBOOK_SIGN: ['guestbookSign', 5, 60 * 60 * 1000], // 5 req/h
	GUESTBOOK_REPORT: ['guestbookReport', 4, 60 * 60 * 1000], // 4 req/h
	MESSAGE: ['message', 2, 60 * 60 * 1000], // 2 req/h
	ASK_A_QUESTION: ['askAQuestion', 6, 60 * 60 * 1000], // 6 req/h
} satisfies Record<string, Parameters<typeof requireRateLimit>>;
