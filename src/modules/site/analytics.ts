// Plausible loads only when NEXT_PUBLIC_PLAUSIBLE_DOMAIN is set (see SiteHead); until then track()
// is a no-op, so events can be wired before the account exists.
type Plausible = (event: string, options?: { props?: Record<string, string> }) => void;

declare global {
	interface Window {
		plausible?: Plausible;
	}
}

export type SiteEvent = 'cta_click' | 'form_submit' | 'tel_click' | 'email_click' | 'faq_open' | 'calc_change';

export const PLAUSIBLE_DOMAIN = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;

export const track = (event: SiteEvent, props?: Record<string, string>) => {
	if (typeof window === 'undefined' || !window.plausible) return;
	window.plausible(event, props ? { props } : undefined);
};
