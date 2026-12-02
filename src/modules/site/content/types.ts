// Copy for the marketing site, one file per locale (ro.ts, hu.ts), both implementing this type.
// Copy is the owner-approved text from the design handoff: change it there first, not here.

/**
 * Inline rich text. A plain string, or parts:
 * - `{ hl }`   green highlight (the hero's "sub control")
 * - `{ b }`    bold
 * - `{ link, href }`
 * - `{ m }`    a euro amount that follows the monthly/annual switch on the pricing page
 * - `{ todo, before? }` an open business question: shown as a yellow TODO in dev builds,
 *   left out in production (with `before`, its separator text) until the owner answers it
 */
export type RichPart =
	| string
	| { hl: string }
	| { b: string }
	| { link: string; href: string }
	| { m: number }
	| { todo: string; before?: string };

export type Rich = string | RichPart[];

/** A stock-photo slot. `src` stays empty until a photo is chosen (see the handoff README). */
/** A stock-photo slot: `ph`/`q` are the design brief (what to show, stock search); `src` the photo,
 * `alt` what it actually shows, `pos` its object-position when the subject is off-centre. */
export type PhotoSlot = { ph: string; q: string; src?: string; alt?: string; pos?: string };

export type FaqItem = { q: string; a: Rich; open?: boolean };

export type LinkItem = { label: string; href: string };

export type CheckList = string[];

export type FormCopy = {
	name: string;
	company: string;
	phone: string;
	email: string;
	sizeLabel: string;
	sizeOptions: string[];
	submit: string;
	sending: string;
	success: string;
	error: string;
	invalid: string;
	consent?: Rich;
};

export type ContactBandCopy = {
	eyebrow: string;
	title: string;
	lead: string;
	lines: string[];
	form: FormCopy;
};

export type FeatureIconId = 'lucrari' | 'raport' | 'oferte' | 'situatii' | 'clienti' | 'personalizare';

export type StepVisual =
	| { kind: 'shot'; src: string; alt: string }
	| { kind: 'phones'; phones: { src: string; alt: string }[] };

export type SiteContent = {
	locale: 'ro' | 'hu';
	common: {
		skip: string;
		nav: {
			aria: string;
			links: { id: string; label: string; href: string }[];
			langAria: string;
			/** Label of the menu button on phones and tablets. */
			menu: string;
			login: LinkItem;
			cta: LinkItem;
		};
		footer: {
			tagline: string;
			cols: { title: string; links: LinkItem[] }[];
			contactTitle: string;
			city: string;
			copyright: string;
			terms: LinkItem;
			privacy: LinkItem;
			hosting: string;
			operator: string;
		};
		photoDev: { photo: string; search: string };
	};
	home: {
		meta: { title: string; description: string };
		hero: {
			eyebrow: string;
			title: Rich;
			lead: string;
			primary: LinkItem;
			secondary: LinkItem;
			factsAria: string;
			facts: string[];
			photo: PhotoSlot;
			phoneAlt: string;
			slip: { title: string; rows: [string, string][] };
		};
		pain: { eyebrow: string; title: string; cards: { photo: PhotoSlot; title: string; text: string }[] };
		pillars: { eyebrow: string; title: string; cards: { photo: PhotoSlot; tag: string; title: string; text: string }[] };
		features: {
			eyebrow: string;
			title: string;
			all: LinkItem;
			more: string;
			cards: { icon: FeatureIconId; href: string; title: string; text: string }[];
			/** The strip under the cards that leads to /functii. `{n}` = number of items, `{g}` = number of groups on that page. */
			allStrip: { label: string; title: string };
		};
		how: {
			eyebrow: string;
			title: string;
			lead: string;
			steps: { title: string; text: string }[];
			cta: LinkItem;
			shotAlt: string;
		};
		trades: { eyebrow: string; title: string; cards: { photo: PhotoSlot; title: string; text: string }[] };
		whiteLabel: {
			eyebrow: string;
			title: string;
			lead: string;
			checks: CheckList;
			cta: LinkItem;
			/** Drawn mock-up beside the text: a PDF with the firm's logo and an app icon with its name. */
			mock: {
				aria: string;
				docTag: string;
				/** Initials drawn as the sample firm's logo. */
				logo: string;
				company: string;
				legal: string[];
				docTitle: string;
				docNo: string;
				rows: [string, string][];
				sign: string[];
				appTag: string;
				appName: string;
				stores: string[];
			};
		};
		ai: {
			eyebrow: string;
			title: string;
			text: string;
			checks: CheckList;
			me: string;
			bot: string;
			shotAlt: string;
		};
		security: { eyebrow: string; title: string; items: { title: string; text: string }[] };
		pricing: {
			eyebrow: string;
			title: string;
			lead: string;
			tiers: { name: string; who: string; amt: string; per: string; note: string; hl?: boolean }[];
			note: Rich;
			cta: LinkItem;
		};
		faq: { eyebrow: string; title: string; items: FaqItem[]; more: LinkItem };
		contact: ContactBandCopy;
	};
	how: {
		meta: { title: string; description: string };
		eyebrow: string;
		title: string;
		lead: string;
		tocAria: string;
		toc: { n: string; label: string; href: string }[];
		photos: PhotoSlot[];
		steps: {
			id: string;
			n: string;
			label: string;
			who: string[];
			title: string;
			lead: string;
			checks: CheckList;
			visual: StepVisual;
			flip?: boolean;
			/** Optional add-on (the AI assistant): drawn on the deep-green panel, as on the other pages. */
			addon?: boolean;
			details?: { title: string; text: string }[];
		}[];
		band: { title: string; lead: string; cta: LinkItem };
	};
	features: {
		meta: { title: string; description: string };
		eyebrow: string;
		title: string;
		lead: string;
		sideAria: string;
		groups: {
			id: string;
			n: string;
			nav: string;
			title: string;
			addon?: string;
			sub?: string;
			items: { title: string; text: string; addon?: string }[];
			shot?: { src: string; alt: string };
			/** Mobile-app screens shown side by side, for groups that live on the phone. */
			phones?: { src: string; alt: string }[];
		}[];
		band: { title: string; cta: LinkItem };
	};
	pricing: {
		meta: { title: string; description: string };
		eyebrow: string;
		title: string;
		lead: Rich;
		billing: { aria: string; monthly: string; yearly: string; save: string };
		tiers: {
			name: string;
			who: string;
			/** € per month (or per user), discounted when "Anual" is on. Left out for "La cerere". */
			amount?: number;
			/** Shown instead of the amount when there is no list price. */
			price?: string;
			unit: string;
			ex: Rich;
			cta: string;
			pop?: string;
			hl?: boolean;
		}[];
		yearNote: string;
		trust: string[];
		calc: {
			eyebrow: string;
			title: string;
			userOne: string;
			userMany: string;
			min: string;
			max: string;
			tierNames: { start: string; team: string; company: string };
			/** Result panel above 10 users, where there is no list price. */
			custom: { title: string; text: string; cta: string };
			dedicatedTitle: string;
			dedicatedText: string;
			total: string;
			perUser: string;
			billedYearly: string;
			saveYearly: string;
			monthly: string;
			yearly: string;
		};
		included: { eyebrow: string; title: string; items: CheckList; more: LinkItem };
		addons: {
			eyebrow: string;
			title: string;
			cards: { title: string; price: string; unit?: string; text: string; checks: CheckList }[];
		};
		faq: { eyebrow: string; title: string; items: FaqItem[] };
		contact: ContactBandCopy;
	};
	privacy: {
		meta: { title: string; description: string };
		title: string;
		updated: string;
		sections: { heading: string; body: Rich[] }[];
	};
};
