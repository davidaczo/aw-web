#!/usr/bin/env node
/*
 * Follow-up email sender for Cordiss, via SendGrid.
 *
 * Unlike send-cold-emails.js (first-touch cold outreach), this sends a
 * designed HTML email to contacts who may already have a "sent" entry in
 * sent-log.csv from the cold-email run. It tracks its own dedup log
 * (followup-sent-log.csv), keyed by campaign + email, so re-sending a
 * later follow-up campaign to the same people is still possible while a
 * given campaign is never re-sent to the same address twice.
 *
 * Usage:
 *   node scripts/send-followup-email.js --file scripts/contacts-css-resend.csv --campaign inventory-update-ro           (dry run, default)
 *   node scripts/send-followup-email.js --file scripts/contacts-css-resend.csv --campaign inventory-update-ro --send    (actually sends)
 *
 * The HTML template may contain a {{company}} placeholder, substituted per
 * row from the CSV before sending (e.g. "Bună ziua, conducerea {{company}},").
 *
 * Flags:
 *   --file       CSV with header company,email,lang,name (required)
 *   --campaign   Identifier stored in the dedup log (required)
 *   --html       Path to the HTML template (default: scripts/email-templates/followup-inventory-ro.html)
 *   --subject    Email subject (default: the one below)
 *   --pdf        Path to a PDF to attach (default: scripts/Cordiss-Prezentare.pdf; pass "" to skip)
 *   --pitch-png  Path to a pitch-deck PNG to attach, per row's lang (default: public/email/pitch-email-<lang>.png; pass "" to skip)
 *   --send       Actually deliver; omit for a dry run
 *   --delay-ms   Delay between sends (default 1500)
 *
 * Reads SENDGRID_API_KEY and CONTACT_FROM_EMAIL from .env.local or the
 * real environment, same as send-cold-emails.js.
 */

const fs = require('fs');
const path = require('path');
const sgMail = require('@sendgrid/mail');

const args = process.argv.slice(2);
const getArg = (flag, fallback) => {
	const i = args.indexOf(flag);
	return i !== -1 && args[i + 1] !== undefined ? args[i + 1] : fallback;
};

const SEND = args.includes('--send');
const FILE = getArg('--file', null);
const CAMPAIGN = getArg('--campaign', null);
const HTML_FILE = path.resolve(getArg('--html', path.join(__dirname, 'email-templates', 'followup-inventory-ro.html')));
const SUBJECT = getArg('--subject', 'Cordiss — noutate: evidența materialelor și a stocului');
const PDF_ARG = getArg('--pdf', path.join(__dirname, 'Cordiss-Prezentare.pdf'));
const PITCH_PNG_ARG = getArg('--pitch-png', null); // null = derive from row lang, per loadPitchAttachment()
const DELAY_MS = Number(getArg('--delay-ms', 1500));
const LOG_FILE = path.join(__dirname, 'followup-sent-log.csv');

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function loadEnvLocal() {
	const envPath = path.resolve(__dirname, '..', '.env.local');
	if (!fs.existsSync(envPath)) return;
	const lines = fs.readFileSync(envPath, 'utf8').split('\n');
	lines.forEach((line) => {
		const trimmed = line.trim();
		if (!trimmed || trimmed.startsWith('#')) return;
		const eq = trimmed.indexOf('=');
		if (eq === -1) return;
		const key = trimmed.slice(0, eq).trim();
		const value = trimmed.slice(eq + 1).trim().replace(/^["']|["']$/g, '');
		if (!(key in process.env)) process.env[key] = value;
	});
}

function parseCsv(text) {
	const rows = [];
	let row = [];
	let field = '';
	let inQuotes = false;
	for (let i = 0; i < text.length; i += 1) {
		const c = text[i];
		if (inQuotes) {
			if (c === '"' && text[i + 1] === '"') { field += '"'; i += 1; } else if (c === '"') { inQuotes = false; } else { field += c; }
		} else if (c === '"') {
			inQuotes = true;
		} else if (c === ',') {
			row.push(field); field = '';
		} else if (c === '\n' || c === '\r') {
			if (c === '\r' && text[i + 1] === '\n') i += 1;
			row.push(field); field = '';
			if (row.some((v) => v.trim() !== '')) rows.push(row);
			row = [];
		} else {
			field += c;
		}
	}
	if (field !== '' || row.length) { row.push(field); rows.push(row); }
	if (!rows.length) return [];
	const header = rows[0].map((h) => h.trim().toLowerCase());
	return rows.slice(1).map((r) => {
		const obj = {};
		header.forEach((h, idx) => { obj[h] = (r[idx] ?? '').trim(); });
		return obj;
	});
}

function loadAlreadySent(campaign) {
	const sent = new Set();
	if (!fs.existsSync(LOG_FILE)) return sent;
	const rows = parseCsv(fs.readFileSync(LOG_FILE, 'utf8'));
	rows.forEach((r) => {
		if (r.status === 'sent' && r.email && r.campaign === campaign) sent.add(r.email.toLowerCase());
	});
	return sent;
}

function loadPdfAttachment() {
	if (!PDF_ARG) return null;
	const pdfPath = path.resolve(PDF_ARG);
	if (!fs.existsSync(pdfPath)) {
		console.error(`PDF attachment not found: ${pdfPath}`);
		process.exit(1);
	}
	return {
		content: fs.readFileSync(pdfPath).toString('base64'),
		filename: 'Cordiss-prezentare.pdf',
		type: 'application/pdf',
		disposition: 'attachment',
	};
}

const pitchPngCache = {};
function loadPitchAttachment(lang) {
	if (PITCH_PNG_ARG === '') return null;
	const pngPath = PITCH_PNG_ARG
		? path.resolve(PITCH_PNG_ARG)
		: path.resolve(__dirname, '..', 'public', 'email', `pitch-email-${lang}.png`);
	if (pngPath in pitchPngCache) return pitchPngCache[pngPath];
	if (!fs.existsSync(pngPath)) {
		pitchPngCache[pngPath] = null;
		return null;
	}
	const attachment = {
		content: fs.readFileSync(pngPath).toString('base64'),
		filename: `Cordiss-pitch-${lang.toUpperCase()}.png`,
		type: 'image/png',
		disposition: 'attachment',
	};
	pitchPngCache[pngPath] = attachment;
	return attachment;
}

function appendLog(entry) {
	const exists = fs.existsSync(LOG_FILE);
	if (!exists) fs.writeFileSync(LOG_FILE, 'timestamp,campaign,company,email,lang,status,error\n');
	const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
	fs.appendFileSync(
		LOG_FILE,
		[entry.timestamp, entry.campaign, entry.company, entry.email, entry.lang, entry.status, entry.error]
			.map(esc)
			.join(',') + '\n',
	);
}

const sleep = (ms) => new Promise((resolve) => { setTimeout(resolve, ms); });

async function main() {
	loadEnvLocal();

	if (!FILE) {
		console.error('Missing --file <contacts.csv>');
		process.exit(1);
	}
	if (!CAMPAIGN) {
		console.error('Missing --campaign <identifier> (used for dedup in followup-sent-log.csv)');
		process.exit(1);
	}
	const resolvedFile = path.resolve(FILE);
	if (!fs.existsSync(resolvedFile)) {
		console.error(`Input file not found: ${resolvedFile}`);
		process.exit(1);
	}
	if (!fs.existsSync(HTML_FILE)) {
		console.error(`HTML template not found: ${HTML_FILE}`);
		process.exit(1);
	}
	const htmlTemplate = fs.readFileSync(HTML_FILE, 'utf8');
	const pdfAttachment = loadPdfAttachment();

	const apiKey = process.env.SENDGRID_API_KEY;
	const fromEmail = process.env.CONTACT_FROM_EMAIL;
	const fromName = process.env.CONTACT_FROM_NAME || 'Cordiss';
	const from = fromEmail ? { email: fromEmail, name: fromName } : undefined;
	if (SEND && (!apiKey || !fromEmail)) {
		console.error('SENDGRID_API_KEY and CONTACT_FROM_EMAIL must be set (in .env.local or the environment) to send for real.');
		process.exit(1);
	}
	if (SEND) sgMail.setApiKey(apiKey);

	const rows = parseCsv(fs.readFileSync(resolvedFile, 'utf8'));
	const alreadySent = loadAlreadySent(CAMPAIGN);

	console.log(`Mode:     ${SEND ? 'SEND (real emails will go out)' : 'DRY RUN (nothing will be sent)'}`);
	console.log(`Campaign: ${CAMPAIGN}`);
	console.log(`Input:    ${resolvedFile} (${rows.length} rows)`);
	console.log(`Template: ${HTML_FILE}`);
	console.log(`Subject:  ${SUBJECT}`);
	console.log(`PDF:      ${pdfAttachment ? pdfAttachment.filename : '(none)'}`);
	console.log(`Log:      ${LOG_FILE}\n`);

	let sent = 0; let skipped = 0; let failed = 0; let invalid = 0;

	for (const row of rows) {
		const company = (row.company || '').trim();
		const email = (row.email || '').trim();
		const lang = (row.lang || 'ro').trim().toLowerCase();

		if (!company || !email || !emailRegex.test(email)) {
			console.log(`✘ SKIP invalid row: company="${company}" email="${email}"`);
			invalid += 1;
			continue;
		}
		if (alreadySent.has(email.toLowerCase())) {
			console.log(`- skip (already sent this campaign): ${email}`);
			skipped += 1;
			continue;
		}

		const html = htmlTemplate.split('{{company}}').join(company);
		const pitchAttachment = loadPitchAttachment(lang);
		const attachments = [pdfAttachment, pitchAttachment].filter(Boolean);

		if (!SEND) {
			console.log(`\n--- DRY RUN: ${company} <${email}> [${lang}] ---`);
			console.log(`Subject: ${SUBJECT}`);
			console.log(`Attachments: ${attachments.length ? attachments.map((a) => a.filename).join(', ') : '(none)'}`);
			console.log(`(HTML body, ${html.length} bytes, from ${HTML_FILE})`);
			continue;
		}

		try {
			// eslint-disable-next-line no-await-in-loop
			await sgMail.send({
				to: email,
				from,
				replyTo: fromEmail,
				subject: SUBJECT,
				html,
				attachments,
				trackingSettings: {
					clickTracking: { enable: false, enableText: false },
				},
			});
			console.log(`✓ sent: ${company} <${email}> [${lang}]`);
			appendLog({
				timestamp: new Date().toISOString(), campaign: CAMPAIGN, company, email, lang, status: 'sent', error: '',
			});
			sent += 1;
		} catch (err) {
			const msg = err?.response?.body?.errors?.[0]?.message || err.message;
			console.log(`✗ failed: ${company} <${email}> — ${msg}`);
			appendLog({
				timestamp: new Date().toISOString(), campaign: CAMPAIGN, company, email, lang, status: 'failed', error: msg,
			});
			failed += 1;
		}

		// eslint-disable-next-line no-await-in-loop
		await sleep(DELAY_MS);
	}

	console.log(`\nDone. sent=${sent} skipped=${skipped} failed=${failed} invalid=${invalid}`);
	if (!SEND) console.log('This was a dry run — re-run with --send to actually deliver these.');
}

main();