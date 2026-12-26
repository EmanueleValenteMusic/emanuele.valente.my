const YOUTUBE_ID_RE = /^[A-Za-z0-9_-]{11}$/;

export function isValidYouTubeId(id: string): boolean {
	return YOUTUBE_ID_RE.test(id);
}

export function getYouTubeEmbedUrl(id: string): string {
	if (!isValidYouTubeId(id)) {
		throw new Error(`Invalid YouTube video ID: ${id}`);
	}
	return `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`;
}

export function getYouTubeThumbnailUrl(id: string): string {
	if (!isValidYouTubeId(id)) {
		throw new Error(`Invalid YouTube video ID: ${id}`);
	}
	return `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
}

export function getYouTubeWatchUrl(id: string): string {
	if (!isValidYouTubeId(id)) {
		throw new Error(`Invalid YouTube video ID: ${id}`);
	}
	return `https://www.youtube.com/watch?v=${id}`;
}
