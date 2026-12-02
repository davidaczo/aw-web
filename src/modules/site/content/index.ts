import { hu } from './hu';
import { ro } from './ro';
import { SiteContent } from './types';

export type {
	FaqItem, FeatureIconId, PhotoSlot, Rich, RichPart, SiteContent,
} from './types';

// Romanian at /, Hungarian at /hu (Next i18n). Any other prefix (/en) falls back to Romanian.
const CONTENT: Partial<Record<string, SiteContent>> = { ro, hu };

export const CONTENT_LOCALES = Object.keys(CONTENT);

export const getSiteContent = (locale?: string): SiteContent => CONTENT[locale ?? 'ro'] ?? ro;

export const CONTACT = {
	email: 'david.daczo@cordiss.com',
	phoneDisplay: '0744 885 242',
	phoneTel: '+40744885242',
};
