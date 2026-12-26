import { browser } from '$app/environment';

export function createClock(timezone = 'Europe/Rome') {
	const formatter = new Intl.DateTimeFormat('it-IT', {
		timeZone: timezone,
		hour: '2-digit',
		minute: '2-digit',
		second: '2-digit',
		hour12: false
	});

	let timeText = $state('--:--:--');

	function tick() {
		timeText = formatter.format(new Date());
	}

	function start(): () => void {
		if (!browser) return () => {};
		tick();
		const id = window.setInterval(tick, 1000);
		return () => window.clearInterval(id);
	}

	return {
		get timeText() {
			return timeText;
		},
		start
	};
}
