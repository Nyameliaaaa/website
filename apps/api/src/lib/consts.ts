export const LISTENBRAINZ_BASE = 'https://api.listenbrainz.org';
export const LISTENBRAINZ_USER = 'nyameliaaaa';

export const ADMIN_BASE = 'https://admin.nyamelia.workers.dev/app';

export const TTL = {
	MUSICBRAINZ_MBID: 7 * 24 * 60 * 60, // 1 week
	DEEZER_ARTIST_AVATAR: 7 * 24 * 60 * 60, // 1 week
	LISTENBRAINZ_RECENT_SONGS: 5 * 60, // 5 minutes
	LISTENBRAINZ_TOP_ARTISTS: 30 * 60, // 30 minutes
	LISTENBRAINZ_TOP_ALBUMS: 24 * 60 * 60, // 1 day
};
