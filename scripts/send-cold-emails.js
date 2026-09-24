#!/usr/bin/env node
/*
 * Cold email sender for Cordiss (RO/HU), via SendGrid.
 *
 * Usage:
 *   node scripts/send-cold-emails.js --file scripts/contacts.csv           (dry run, default)
 *   node scripts/send-cold-emails.js --file scripts/contacts.csv --send    (actually sends)
 *
 * CSV columns (header row required): company,email,lang,name
 *   - company: required
 *   - email:   required
 *   - lang:    "ro" or "hu" (defaults to "ro" if omitted)
 *   - name:    optional contact person, used in the greeting
 *
 * Reads SENDGRID_API_KEY and CONTACT_FROM_EMAIL from .env.local (same vars
 * the contact form API route uses) or from the real environment.
 *
 * Every attempt (success or failure) is appended to sent-log.csv next to the
 * input file. On every run, rows whose email already has a "sent" entry in
 * that log are skipped — safe to re-run after interruptions or to add new
 * rows to the same CSV without re-emailing anyone.
 */

const fs = require('fs');
const path = require('path');
const sgMail = require('@sendgrid/mail');

const args = process.argv.slice(2);
const getArg = (flag, fallback) => {
	const i = args.indexOf(flag);
	return i !== -1 && args[i + 1] ? args[i + 1] : fallback;
};

const SEND = args.includes('--send');
const FILE = path.resolve(getArg('--file', path.join(__dirname, 'contacts.csv')));
const DELAY_MS = Number(getArg('--delay-ms', 1500));
const LOG_FILE = path.join(path.dirname(FILE), 'sent-log.csv');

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

function loadAlreadySent() {
	const sent = new Set();
	if (!fs.existsSync(LOG_FILE)) return sent;
	const rows = parseCsv(fs.readFileSync(LOG_FILE, 'utf8'));
	rows.forEach((r) => {
		if (r.status === 'sent' && r.email) sent.add(r.email.toLowerCase());
	});
	return sent;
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

function appendLog(entry) {
	const exists = fs.existsSync(LOG_FILE);
	if (!exists) fs.writeFileSync(LOG_FILE, 'timestamp,company,email,lang,status,error\n');
	const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
	fs.appendFileSync(
		LOG_FILE,
		[entry.timestamp, entry.company, entry.email, entry.lang, entry.status, entry.error]
			.map(esc)
			.join(',') + '\n',
	);
}

const TEMPLATES = {
	ro: {
		subject: (company) => `${company}, 3 luni gratuit — testăm Cordiss împreună cu voi`,
		body: (company) => `Bună ziua, conducerea ${company},

Suntem o echipă mică din Târgu Mureș și căutăm câteva companii din România care ar vrea să testeze Cordiss — o platformă digitală pentru companii de service/lucrări în teren (programare echipă, rapoarte, semnătură client).

Știm cât timp se pierde cu hârtii, WhatsApp și Excel pentru a ține evidența lucrărilor și a echipei. Cordiss elimină haosul ăsta: planificare clară, monitorizare live a lucrărilor din teren și rapoarte generate automat, semnate digital de client.

Suntem în etapa finală de testare și căutăm câteva companii ca ${company} care să folosească aplicația live, cu lucrări reale. De aceea vă oferim acces complet gratuit timp de 1-3 luni, fără costuri și fără obligații — tot ce ne interesează e feedback-ul vostru.

Nu uităm companiile care ne ajută în această etapă — cei care testează acum vor avea prioritate și avantaje speciale atunci când lansăm oficial.

Aveți 15 minute săptămâna asta sau următoarea pentru un apel scurt, să vă arăt cum funcționează?

Până atunci, dacă vreți o idee rapidă despre platformă, aruncați o privire pe site-ul nostru: https://cordiss.com/

Cu stimă,
David Daczo
Cordiss · david.daczo@cordiss.com · https://cordiss.com/`,
	},
	hu: {
		subject: (company) => `${company}, 3 hónap ingyenes hozzáférés a Cordiss-hoz`,
		body: (company) => `Tisztelt ${company} vezetősége,

Egy kis csapat vagyunk Marosvásárhelyről, és romániai gépészeti vállalkozásokat keresünk, akik kipróbálnák a Cordisst — egy digitális platformot terepi szerviz cégek számára (csapatbeosztás, munkalapok, ügyfél-aláírás, jelentések).

Tudjuk, mennyi idő vész el papírokkal, WhatsApp-üzenetekkel és Excel-táblákkal a munkák és a csapat nyomon követésére. A Cordiss megszünteti ezt: átlátható tervezés, élő nyomon követés a terepen, automatikusan generált, digitálisan aláírt jelentések.

Jelenleg a tesztelés utolsó szakaszában vagyunk, és olyan cégeket keresünk, mint a(z) ${company}, akik éles munkák mellett próbálnák ki az alkalmazást. Ezért 1-3 hónapos, teljesen ingyenes hozzáférést kínálunk, kötelezettség nélkül — csak a visszajelzésük számít.

Nem felejtjük el azokat a cégeket, akik segítenek ebben a szakaszban — akik most tesztelnek, elsőbbséget és különleges kedvezményeket kapnak a hivatalos induláskor.

Ráérne egy rövid, 15 perces hívásra a héten vagy jövő héten, hogy megmutassam, hogyan működik?

Addig is, ha szeretne egy gyors betekintést, nézzen körül a weboldalunkon: https://cordiss.com/hu

Üdvözlettel,
David Daczo
Cordiss · david.daczo@cordiss.com · https://cordiss.com/hu`,
	},
};

const sleep = (ms) => new Promise((resolve) => { setTimeout(resolve, ms); });

async function main() {
	loadEnvLocal();

	if (!fs.existsSync(FILE)) {
		console.error(`Input file not found: ${FILE}`);
		process.exit(1);
	}

	const apiKey = process.env.SENDGRID_API_KEY;
	const fromEmail = process.env.CONTACT_FROM_EMAIL;
	const fromName = process.env.CONTACT_FROM_NAME || 'Cordiss';
	const from = fromEmail ? { email: fromEmail, name: fromName } : undefined;
	if (SEND && (!apiKey || !fromEmail)) {
		console.error('SENDGRID_API_KEY and CONTACT_FROM_EMAIL must be set (in .env.local or the environment) to send for real.');
		process.exit(1);
	}
	if (SEND) sgMail.setApiKey(apiKey);

	const rows = parseCsv(fs.readFileSync(FILE, 'utf8'));
	const alreadySent = loadAlreadySent();
	const attachments = loadPitchAttachments();

	console.log(`Mode: ${SEND ? 'SEND (real emails will go out)' : 'DRY RUN (nothing will be sent)'}`);
	console.log(`Input: ${FILE} (${rows.length} rows)`);
	console.log(`Log:   ${LOG_FILE}\n`);

	let sent = 0; let skipped = 0; let failed = 0; let invalid = 0;

	for (const row of rows) {
		const company = (row.company || '').trim();
		const email = (row.email || '').trim();
		const lang = (row.lang || 'ro').trim().toLowerCase() === 'hu' ? 'hu' : 'ro';
		const name = (row.name || '').trim();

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

		const tmpl = TEMPLATES[lang];
		const subject = tmpl.subject(company);
		const text = tmpl.body(company, name);

		if (!SEND) {
			console.log(`\n--- DRY RUN: ${company} <${email}> [${lang}] ---`);
			console.log(`Subject: ${subject}`);
			console.log(text);
			continue;
		}

		try {
			// eslint-disable-next-line no-await-in-loop
			await sgMail.send({
				to: email,
				from,
				replyTo: fromEmail,
				subject,
				text,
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

	console.log(`\nDone. sent=${sent} skipped=${skipped} failed=${failed} invalid=${invalid}`);
	if (!SEND) console.log('This was a dry run — re-run with --send to actually deliver these.');
}

main();

Bună ziua, echipa Surub Trade / Surtec,

	Ne numim Cordiss, un startup, la început de drum —
dezvoltăm o platformă digitală pentru companii de service în teren
(instalatori, electricieni, mentenanță).

	Ne dorim să susținem și să ne dezvoltăm alături de comunitatea locală de aici,
	din Târgu Mureș.

	Mulți dintre clienții dvs. sunt exact publicul nostru țintă. Ne-ar plăcea să
lăsăm câteva flyere sau un mic poster în magazin pentru cei interesați —
și, la rândul nostru, am fi bucuroși să recomandăm magazinul dvs. clienților
noștri, ca partener local de încredere. Fiind încă la început de drum, nu
putem promite cifre mari deocamdată, dar pe măsură ce aplicația noastră
crește, ne-am dori să vă oferim și un spațiu de promovare direct în aplicație,
	vizibil pentru utilizatorii noștri din zonă.

	Suntem flexibili în privința formatului — poster, flyere, stand sau orice
variantă care se potrivește mai bine magazinului dvs. — și deschiși să
adaptăm totul astfel încât să fie convenabil pentru amândoi.

	Aveți disponibilitate pentru un scurt apel, să discutăm câteva detalii?

	Cu stimă,
	David Daczo
Cordiss · david.daczo@cordiss.com · https://cordiss.com/
