const XOR_KEY = 90;
const ENCODED_CONTACT = [
	55, 63, 54, 63, 44, 59, 54, 63, 52, 46, 63, 26, 61, 55, 59, 51, 54, 116, 57, 53, 55
] as const;

export function decodeEmail(): string {
	return ENCODED_CONTACT.map((byte) => String.fromCharCode(byte ^ XOR_KEY)).join('');
}

export function getMaskedEmailLabel(): string {
	return 'm••••••••••• [at] gmail [dot] com';
}

export function openMailClient(): void {
	if (typeof window === 'undefined') return;
	const scheme = ['m', 'a', 'i', 'l', 't', 'o', ':'].join('');
	window.location.href = `${scheme}${decodeEmail()}`;
}
