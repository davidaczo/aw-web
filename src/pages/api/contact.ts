import sgMail from '@sendgrid/mail';
import type { NextApiRequest, NextApiResponse } from 'next';

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Digits with spaces, dots, dashes or parentheses and an optional leading +; at least 6 digits.
const phoneCharsRegex = /^\+?[\d\s().-]+$/;
const isPhone = (v: string) => phoneCharsRegex.test(v) && v.replace(/\D/g, '').length >= 6;

type Data = { ok: true } | { error: string };

type Body = {
	name?: unknown;
	company?: unknown;
	phone?: unknown;
	email?: unknown;
	teamSize?: unknown;
	form?: unknown;
	message?: unknown;
	website?: unknown;
	source?: unknown;
	locale?: unknown;
};

const clean = (v: unknown, max: number) => (typeof v === 'string' ? v.slice(0, max).trim() : '');

// The site's "Vreau luna gratuită" forms (home and pricing page). Either a phone or an email is
// enough to call back. `website` is a honeypot: bots fill it, people never see it.
export default async function handler(req: NextApiRequest, res: NextApiResponse<Data>) {
	if (req.method !== 'POST') {
		res.setHeader('Allow', 'POST');
		return res.status(405).json({ error: 'Method not allowed' });
	}

	const body = (req.body ?? {}) as Body;

	if (clean(body.website, 200)) {
		// Pretend it worked so the bot moves on.
		return res.status(200).json({ ok: true });
	}

	const name = clean(body.name, 120);
	const company = clean(body.company, 160);
	const phone = clean(body.phone, 40);
	const email = clean(body.email, 200);
	const teamSize = clean(body.teamSize, 40);
	const form = clean(body.form, 20);
	const message = clean(body.message, 4000);
	const source = clean(body.source, 200);
	const locale = clean(body.locale, 5);

	const phoneOk = isPhone(phone);
	const emailOk = emailRegex.test(email);

	if (!phoneOk && !emailOk) {
		return res.status(400).json({ error: 'Lipsește un telefon sau un email valid' });
	}
	if (email && !emailOk) {
		return res.status(400).json({ error: 'Adresă de email invalidă' });
	}

	const apiKey = process.env.SENDGRID_API_KEY;
	const to = process.env.CONTACT_TO_EMAIL;
	const from = process.env.CONTACT_FROM_EMAIL;

	if (!apiKey || !to || !from) {
		// eslint-disable-next-line no-console
		console.error('SendGrid is not configured (SENDGRID_API_KEY / CONTACT_TO_EMAIL / CONTACT_FROM_EMAIL)');
		return res.status(500).json({ error: 'Serviciul de email nu este configurat' });
	}

	sgMail.setApiKey(apiKey);

	const lines = [
		`Nume: ${name || '-'}`,
		`Firma: ${company || '-'}`,
		`Telefon: ${phone || '-'}`,
		`Email: ${email || '-'}`,
		`Mărimea echipei: ${teamSize || '-'}`,
		`Formular: ${form || '-'}`,
		`Limba site-ului: ${locale || '-'}`,
		`Sursa: ${source || 'direct'}`,
	];
	if (message) lines.push('', 'Mesaj:', message);

	try {
		await sgMail.send({
			to,
			from, // must be a verified sender/domain in SendGrid
			...(emailOk ? { replyTo: email } : {}),
			subject: `Cerere lună gratuită Cordiss — ${company || name || phone || email}`,
			text: lines.join('\n'),
		});
		return res.status(200).json({ ok: true });
	} catch (err) {
		// eslint-disable-next-line no-console
		console.error('SendGrid send failed', err);
		return res.status(502).json({ error: 'Trimiterea a eșuat. Încercați din nou.' });
	}
}
