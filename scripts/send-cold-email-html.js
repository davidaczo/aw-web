#!/usr/bin/env node
/*
 * First-touch cold email sender for Cordiss, HTML version, via SendGrid.
 *
 * Same dedup log as send-cold-emails.js (sent-log.csv, keyed by email only)
 * so this and the plain-text cold sender share one send history — a
 * contact already emailed by either script is skipped by both.
 *
 * Usage:
 *   node scripts/send-cold-email-html.js --file scripts/contacts-cluj.csv           (dry run, default)
 *   node scripts/send-cold-email-html.js --file scripts/contacts-cluj.csv --send    (actually sends)
 *
 * The HTML template may contain a {{company}} placeholder, substituted per
 * row from the CSV before sending.
 *
 * Both pitch-deck PNGs (RO + HU) are attached to every email regardless of
 * the row's language, matching the original plain-text cold-email script.
 *
 * Flags:
 *   --file       CSV with header company,email,lang,name (required)
 *   --html       Path to the HTML template (default: scripts/email-templates/cold-email-<lang>.html per row)
 *   --subject    Subject template; {{company}} is substituted (default: the one below)
 *   --pdf        Path to a PDF to attach (default: scripts/Cordiss-Prezentare.pdf; pass "" to skip)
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
const HTML_ARG = getArg('--html', null); // null = derive from row lang: email-templates/cold-email-<lang>.html
const SUBJECT_TEMPLATE = getArg('--subject', '{{company}}, 3 luni gratuit — testăm Cordiss împreună cu voi');
const PDF_ARG = getArg('--pdf', path.join(__dirname, 'Cordiss-Prezentare.pdf'));
const DELAY_MS = Number(getArg('--delay-ms', 1500));
const LOG_FILE = path.join(__dirname, 'sent-log.csv');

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

function parseCsvRows(text) {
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
	return rows;
}

function parseCsv(text) {
	const rows = parseCsvRows(text);
	if (!rows.length) return [];
	const header = rows[0].map((h) => h.trim().toLowerCase());
	return rows.slice(1).map((r) => {
		const obj = {};
		header.forEach((h, idx) => { obj[h] = (r[idx] ?? '').trim(); });
		return obj;
	});
}

function loadAlreadySent() {
	// sent-log.csv has NO header row: timestamp,company,email,lang,status,error
	const sent = new Set();
	if (!fs.existsSync(LOG_FILE)) return sent;
	const rows = parseCsvRows(fs.readFileSync(LOG_FILE, 'utf8'));
	rows.forEach((r) => {
		if (r[4] === 'sent' && r[2]) sent.add(r[2].toLowerCase());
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

function loadPitchAttachments() {
	const dir = path.resolve(__dirname, '..', 'public', 'email');
	const files = [
		{ file: 'pitch-email-ro.png', filename: 'Cordiss-pitch-RO.png' },
		{ file: 'pitch-email-hu.png', filename: 'Cordiss-pitch-HU.png' },
	];
	return files
		.filter(({ file }) => fs.existsSync(path.join(dir, file)))
		.map(({ file, filename }) => ({
			content: fs.readFileSync(path.join(dir, file)).toString('base64'),
			filename,
			type: 'image/png',
			disposition: 'attachment',
		}));
}

const htmlTemplateCache = {};
function loadHtmlTemplate(lang) {
	const htmlPath = HTML_ARG
		? path.resolve(HTML_ARG)
		: path.resolve(__dirname, 'email-templates', `cold-email-${lang}.html`);
	if (htmlPath in htmlTemplateCache) return htmlTemplateCache[htmlPath];
	const tpl = fs.existsSync(htmlPath) ? fs.readFileSync(htmlPath, 'utf8') : null;
	htmlTemplateCache[htmlPath] = tpl;
	return tpl;
}

function appendLog(entry) {
	const exists = fs.existsSync(LOG_FILE);
	if (!exists) fs.writeFileSync(LOG_FILE, '');
	const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
	fs.appendFileSync(
		LOG_FILE,
		[entry.timestamp, entry.company, entry.email, entry.lang, entry.status, entry.error]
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
	const resolvedFile = path.resolve(FILE);
	if (!fs.existsSync(resolvedFile)) {
		console.error(`Input file not found: ${resolvedFile}`);
		process.exit(1);
	}
	const pdfAttachment = loadPdfAttachment();
	const pitchAttachments = loadPitchAttachments();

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
	const alreadySent = loadAlreadySent();

	console.log(`Mode:  ${SEND ? 'SEND (real emails will go out)' : 'DRY RUN (nothing will be sent)'}`);
	console.log(`Input: ${resolvedFile} (${rows.length} rows)`);
	console.log(`PDF:   ${pdfAttachment ? pdfAttachment.filename : '(none)'}`);
	console.log(`Pitch: ${pitchAttachments.length ? pitchAttachments.map((a) => a.filename).join(', ') : '(none)'}`);
	console.log(`Log:   ${LOG_FILE}\n`);

	let sent = 0; let skipped = 0; let failed = 0; let invalid = 0; let noTemplate = 0;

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
			console.log(`- skip (already sent): ${email}`);
			skipped += 1;
			continue;
		}
		const htmlTemplate = loadHtmlTemplate(lang);
		if (!htmlTemplate) {
			console.log(`✘ SKIP no HTML template for lang="${lang}": ${email}`);
			noTemplate += 1;
			continue;
		}

		const html = htmlTemplate.split('{{company}}').join(company);
		const subject = SUBJECT_TEMPLATE.split('{{company}}').join(company);
		const attachments = [pdfAttachment, ...pitchAttachments].filter(Boolean);

		if (!SEND) {
			console.log(`\n--- DRY RUN: ${company} <${email}> [${lang}] ---`);
			console.log(`Subject: ${subject}`);
			console.log(`Attachments: ${attachments.length ? attachments.map((a) => a.filename).join(', ') : '(none)'}`);
			console.log(`(HTML body, ${html.length} bytes)`);
			continue;
		}

		try {
			// eslint-disable-next-line no-await-in-loop
			await sgMail.send({
				to: email,
				from,
				replyTo: fromEmail,
				subject,
				html,
				attachments,
				trackingSettings: {
					clickTracking: { enable: false, enableText: false },
				},
			});
			console.log(`✓ sent: ${company} <${email}> [${lang}]`);
			appendLog({
				timestamp: new Date().toISOString(), company, email, lang, status: 'sent', error: '',
			});
			sent += 1;
		} catch (err) {
			const msg = err?.response?.body?.errors?.[0]?.message || err.message;
			console.log(`✗ failed: ${company} <${email}> — ${msg}`);
			appendLog({
				timestamp: new Date().toISOString(), company, email, lang, status: 'failed', error: msg,
			});
			failed += 1;
		}

		// eslint-disable-next-line no-await-in-loop
		await sleep(DELAY_MS);
	}

	console.log(`\nDone. sent=${sent} skipped=${skipped} failed=${failed} invalid=${invalid} noTemplate=${noTemplate}`);
	if (!SEND) console.log('This was a dry run — re-run with --send to actually deliver these.');
}

main();