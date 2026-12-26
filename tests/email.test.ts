import { describe, expect, it } from 'vitest';
import emailSource from '../src/lib/logic/email.ts?raw';
import { decodeEmail, getMaskedEmailLabel } from '../src/lib/logic/email';

const expectedEmail = ['melevalente', 'gmail.com'].join('@');

describe('anti-bot email protection', () => {
	it('decodes to the expected contact address', () => {
		expect(decodeEmail()).toBe(expectedEmail);
	});

	it('returns a masked label without @ or full address', () => {
		const masked = getMaskedEmailLabel();
		expect(masked.includes('@')).toBe(false);
		expect(masked.includes('melevalente')).toBe(false);
	});

	it('does not store the plain email address inside email.ts source', () => {
		expect(emailSource.toLowerCase()).not.toContain(expectedEmail);
	});
});
