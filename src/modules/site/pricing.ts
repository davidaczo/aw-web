// Pricing rules from the design handoff (README "Prețuri — pricing logic"). Keep in sync with the
// copy in content/ro.ts and hu.ts (tier names, the 50/10 € amounts, the +40 € dedicated instance). Above 10 users
// there is no list price: it is agreed with each company ("La cerere" on the site).
export const ANNUAL_DISCOUNT = 0.15;
export const DEDICATED_EUR = 40;

/** € per month for the whole team; null above 10 users, where the price is agreed case by case. */
export const monthlyPrice = (users: number): number | null => {
	if (users <= 4) return 50;
	if (users <= 10) return users * 10;
	return null;
};

export type TierId = 'start' | 'team' | 'company';

export const tierFor = (users: number): TierId => {
	if (users <= 4) return 'start';
	if (users <= 10) return 'team';
	return 'company';
};

export const applyBilling = (eur: number, yearly: boolean) => (yearly ? eur * (1 - ANNUAL_DISCOUNT) : eur);

/** Null above 10 users (no list price). The annual discount covers the dedicated instance too. */
export const quote = (users: number, yearly: boolean, dedicated: boolean) => {
	const base = monthlyPrice(users);
	if (base === null) return null;
	const monthly = base + (dedicated ? DEDICATED_EUR : 0);
	const total = applyBilling(monthly, yearly);
	return {
		total,
		perUser: total / users,
		yearTotal: total * 12,
		yearlySaving: monthly * 12 * ANNUAL_DISCOUNT,
	};
};

/** "50 €", "42,50 €", "1.224 €" ("1 224 €" in Hungarian). Rounded to cents first, so 120 × 0.85 shows as "102 €". */
export const formatEur = (value: number, locale: 'ro' | 'hu' = 'ro') => {
	const cents = Math.round(value * 100) / 100;
	const decimals = Number.isInteger(cents) ? 0 : 2;
	return `${cents.toLocaleString(locale === 'hu' ? 'hu-HU' : 'ro-RO', { minimumFractionDigits: decimals, maximumFractionDigits: 2 })} €`;
};
