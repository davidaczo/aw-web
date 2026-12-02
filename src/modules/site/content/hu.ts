import { ro } from './ro';
import { SiteContent } from './types';

// Hungarian copy, at /hu/…. Same structure as ro.ts; photos (src, crop, stock brief) are taken from
// ro.ts so both languages always show the same pictures: only their alt text is translated here.
// Romanian legal and company terms (CUI, ONRC, SRL) stay as they are: the readers are firms in Romania.

const EMAIL = 'david.daczo@cordiss.com';
const PHONE = '0744 885 242';

const TRY: SiteContent['common']['nav']['cta'] = { label: 'Próbáld ki ingyen', href: '/preturi#start' };
const TRY_MONTH = { label: 'Próbáld ki egy hónapig ingyen', href: '/preturi#start' };

const FORM_BASE = {
	name: 'Név',
	company: 'Cég',
	phone: 'Telefon',
	email: 'E-mail',
	submit: 'Kérem az ingyenes hónapot',
	sending: 'Küldés…',
	success: 'Köszönjük! Hamarosan jelentkezünk.',
	error: `Nem sikerült elküldeni. Írj nekünk: ${EMAIL}, vagy hívj: ${PHONE}.`,
	invalid: 'Add meg a neved, a céged, és egy telefonszámot vagy e-mail-címet.',
	consent: ['A küldéssel elfogadod az ', { link: 'adatvédelmi tájékoztatót', href: '/confidentialitate' }, '.'],
};

const P = ro.home;
const photo = <T extends { alt?: string }>(slot: T, alt: string): T => ({ ...slot, alt });

export const hu: SiteContent = {
	locale: 'hu',
	common: {
		skip: 'Ugrás a tartalomra',
		nav: {
			aria: 'Főmenü',
			links: [
				{ id: 'acasa', label: 'Kezdőlap', href: '/' },
				{ id: 'cum', label: 'Hogyan működik', href: '/cum-functioneaza' },
				{ id: 'functii', label: 'Funkciók', href: '/functii' },
				{ id: 'preturi', label: 'Árak', href: '/preturi' },
				{ id: 'contact', label: 'Kapcsolat', href: '/#contact' },
			],
			langAria: 'Nyelv',
			menu: 'Menü',
			login: { label: 'Bejelentkezés', href: 'https://app.cordiss.com' },
			cta: TRY,
		},
		footer: {
			tagline: 'Platform szervizcégeknek és terepen dolgozó csapatoknak. Marosvásárhelyen készült.',
			cols: [
				{
					title: 'Termék',
					links: [
						{ label: 'Hogyan működik', href: '/cum-functioneaza' },
						{ label: 'Funkciók', href: '/functii' },
						{ label: 'Árak', href: '/preturi' },
						{ label: 'AI-asszisztens', href: '/functii#ai' },
					],
				},
				{
					title: 'Kinek',
					links: [
						{ label: 'Klíma és HVAC', href: '/#meserii' },
						{ label: 'Víz, gáz, fűtés', href: '/#meserii' },
						{ label: 'Villanyszerelők', href: '/#meserii' },
						{ label: 'Gépkereskedők és gépszervizek', href: '/#meserii' },
					],
				},
			],
			contactTitle: 'Kapcsolat',
			city: 'Marosvásárhely, Románia',
			copyright: '© 2026 Cordiss',
			terms: { label: 'Felhasználási feltételek', href: 'https://app.cordiss.com/terms' },
			privacy: { label: 'Adatvédelmi tájékoztató', href: '/confidentialitate' },
			hosting: 'EU-s szerverek · GDPR',
			operator: 'A Cordiss üzemeltetője: Daczó S. Dávid PFA · CUI 55637389 · ONRC F2026044884008 · Marosvásárhely, Maros megye',
		},
		photoDev: { photo: 'Fotó', search: 'Stock keresés' },
	},

	home: {
		meta: {
			title: 'Cordiss — terepi munkák az árajánlattól az aláírt jelentésig',
			description: 'A Cordiss összeköti az irodát a terepen dolgozó csapattal: beütemezed a munkát, a technikus a telefonjáról indítja, az ügyfél helyben aláír, te pedig látod az órákat, az anyagokat és a havi kimutatásokat.',
		},
		hero: {
			eyebrow: 'Szerviz-, szerelő- és karbantartó cégeknek',
			title: ['Terepi munkák ', { hl: 'kézben tartva' }, '. Az árajánlattól az aláírt jelentésig.'],
			lead: 'A Cordiss összeköti az irodát a terepen dolgozó csapattal: beütemezed a munkát, a technikus a telefonjáról indítja, az ügyfél helyben aláír, te pedig látod az órákat, az anyagokat és a havi kimutatásokat — papírok és WhatsAppon elkallódott fotók nélkül.',
			primary: TRY_MONTH,
			secondary: { label: 'Így működik', href: '/cum-functioneaza' },
			factsAria: 'Röviden',
			facts: ['1 hónap ingyen'],
			photo: photo(P.hero.photo, 'Technikus egy kültéri klímaegységet ellenőriz'),
			phoneAlt: 'Folyamatban lévő munka a Cordiss mobilalkalmazásban',
			slip: {
				title: 'Munkalap R-2026-0146',
				rows: [['Start', '08:14'], ['Szünet', '12:30'], ['Stop', '16:42'], ['Fotók', '7'], ['Anyagok', '2']],
			},
		},
		pain: {
			eyebrow: 'Ismerős?',
			title: 'A legtöbb óra a terep és az iroda között vész el, nem a munkán.',
			cards: [
				{
					photo: photo(P.pain.cards[0].photo, 'Szétszórt blokkok és papírok egy asztalon'),
					title: 'Elkallódott papírok',
					text: 'A munkalap elszakad, elázik, vagy csak egy hét múlva ér be az irodába.',
				},
				{
					photo: photo(P.pain.cards[1].photo, 'Kezek, amelyek egy beszélgetést görgetnek a telefonon'),
					title: 'Fotók WhatsAppon',
					text: 'A munka bizonyítékai szét vannak szórva a csapat telefonjain.',
				},
				{
					photo: photo(P.pain.cards[2].photo, 'Kézzel írt beosztás egy naptárban'),
					title: 'Órák fejből',
					text: 'A jelenléti ív és a kimutatások este, kézzel készülnek Excelben.',
				},
			],
		},
		pillars: {
			eyebrow: 'Egyetlen alkalmazás',
			title: 'Terep, iroda és ügyfél — egy helyen.',
			cards: [
				{
					photo: photo(P.pillars.cards[0].photo, 'Villanyszerelő egy elosztószekrénynél dolgozik'),
					tag: 'Terep',
					title: 'A technikus',
					text: 'Látja a munkáit, elindítja a stoppert, fotóz, rögzíti az anyagokat, és aláírást kér az ügyféltől.',
				},
				{
					photo: photo(P.pillars.cards[1].photo, 'Diszpécser az irodában, telefonál, nyitott laptoppal'),
					tag: 'Iroda',
					title: 'Az admin',
					text: 'Árajánlatot készít, ütemez, valós időben látja, min dolgoznak, és elkészíti a jelenléti ívet és a havi kimutatásokat.',
				},
				{
					photo: photo(P.pillars.cards[2].photo, 'Az ügyfél aláír a telefon képernyőjén'),
					tag: 'Ügyfél',
					title: 'Az ügyfeled',
					text: 'PDF-ben kapja az árajánlatot, helyben aláírja a jelentést, és bizonyítéka van az elvégzett munkáról — a te céged logójával.',
				},
			],
		},
		features: {
			eyebrow: 'Funkciók',
			title: 'Minden, amit egy szervizcég egy nap alatt csinál.',
			all: { label: 'Összes funkció', href: '/functii' },
			more: 'Részletek →',
			cards: [
				{
					icon: 'lucrari',
					href: '/functii#lucrari',
					title: 'Munkák és jelenlét',
					text: 'Ütemezés, kiosztás értesítéssel, start/szünet/stop a telefonról, gépekre bontott idő, jelenléti ív PDF-ben.',
				},
				{
					icon: 'raport',
					href: '/functii#raport',
					title: 'Helyben aláírt jelentés',
					text: 'Az ügyfél és a technikus aláírása IP-címmel és GPS-szel. Aláírás után a jelentés zárolódik.',
				},
				{
					icon: 'oferte',
					href: '/functii#oferte',
					title: 'Árajánlatok és katalógus',
					text: 'Árajánlat a katalógusból RON-ban vagy EUR-ban, PDF a logóddal, az elfogadott ajánlatból pedig munka lesz.',
				},
				{
					icon: 'situatii',
					href: '/functii#situatii',
					title: 'Kimutatások és Excel',
					text: 'Jelenléti ív, órák ügyfelenként, túlórák — Excel-export és ütemezett küldés e-mailben.',
				},
				{
					icon: 'clienti',
					href: '/functii#clienti',
					title: 'Ügyfelek és gépek',
					text: 'Az ügyfél adatlapja és minden gép előzményei, sorozatszám alapján kereshetően.',
				},
				{
					icon: 'personalizare',
					href: '/functii#personalizare',
					title: 'Testreszabás kód nélkül',
					text: 'Saját mezők, „Számlázva” vagy „Garancia” típusú állapotok, kategóriák és munkalépések.',
				},
			],
			allStrip: { label: 'Teljes lista', title: '{n} funkció, {g} csoportban.' },
		},
		how: {
			eyebrow: 'Hogyan működik',
			title: 'Egy munka útja, öt lépésben.',
			lead: 'Minden lépés nyomot hagy: ki, mikor, mennyit, milyen anyagokkal — a végén pedig ott az ügyfél aláírása.',
			steps: [
				{ title: 'Árajánlat', text: 'A katalógusból, PDF-ben, a logóddal.' },
				{ title: 'Munka', text: 'Beütemezve és kiosztva, értesítéssel.' },
				{ title: 'Terep', text: 'Start, fotók, anyagok, stop.' },
				{ title: 'Aláírt jelentés', text: 'Az ügyfél a telefonon ír alá.' },
				{ title: 'Kimutatások', text: 'Jelenléti ív és Excel az irodának.' },
			],
			cta: { label: 'Nézd meg lépésről lépésre, képekkel', href: '/cum-functioneaza' },
			shotAlt: 'A munkák naptára a Cordiss webes alkalmazásában',
		},
		trades: {
			eyebrow: 'Kinek',
			title: 'Olyan csapatoknak, amelyek az ügyfélnél dolgoznak.',
			cards: [
				{
					photo: photo(P.trades.cards[0].photo, 'Technikus egy tetőn lévő klímaegységet ellenőriz'),
					title: 'Klíma és HVAC',
					text: 'Karbantartás, hibaelhárítás, szerelés.',
				},
				{
					photo: photo(P.trades.cards[1].photo, 'Szerelő egy kazánt javít'),
					title: 'Víz, gáz, fűtés',
					text: 'Kazánok, fűtés, szaniter.',
				},
				{
					photo: photo(P.trades.cards[2].photo, 'Villanyszerelő multiméterrel mér egy elosztószekrényben'),
					title: 'Villanyszerelők',
					text: 'Hibaelhárítás és projektek átadással.',
				},
				{
					photo: photo(P.trades.cards[3].photo, 'Szerelő egy munkagépnél a műhelyben'),
					title: 'Gépkereskedők és gépszervizek',
					text: 'Mezőgazdasági és építőipari gépek, sorozatszám szerint.',
				},
				{
					photo: photo(P.trades.cards[4].photo, 'Karbantartó technikus egy ipari gép kezelőpaneljénél'),
					title: 'Karbantartás',
					text: 'Visszatérő munkák ügyfelenként és helyszínenként.',
				},
			],
		},
		whiteLabel: {
			eyebrow: 'A te alkalmazásod',
			title: 'A céged nevével és logójával.',
			lead: 'A jelentéseken, árajánlatokon és PDF-eken a te arculatod szerepel. Ha szeretnéd, teljesen különálló példányt is kapsz: saját szervert, adatbázist, mobilalkalmazást és weboldalt.',
			checks: [
				'Logó, cégadatok és saját PDF-sablonok minden csomagban',
				'Minden cég adatai szigorúan elkülönítve',
				'Dedikált példány, saját alkalmazással az App Store-ban és a Google Playen: +40 € / hó',
			],
			cta: { label: 'A dedikált példányról', href: '/preturi#dedicat' },
			mock: {
				aria: 'Példa: PDF-jelentés a céged logójával és adataival, és a céged nevét viselő alkalmazás a technikus telefonján',
				docTag: 'PDF a logóddal · minden csomagban',
				logo: 'CS',
				company: 'Céged Szerviz SRL',
				legal: ['CUI RO 00000000 · J26/000/2026', 'Példa utca 1., Marosvásárhely'],
				docTitle: 'Szervizjelentés',
				docNo: 'RS-2026-0148',
				rows: [['Ügyfél', 'Vertix Instal SRL'], ['Gép', 'Daikin VRV IV'], ['Dátum', '2026.05.18.'], ['Időtartam', '3 ó 16 p']],
				sign: ['Ügyfél', 'Technikus'],
				appTag: 'A te alkalmazásod · dedikált példány',
				appName: 'Céged',
				stores: ['App Store', 'Google Play'],
			},
		},
		ai: {
			eyebrow: 'AI-asszisztens · opcionális',
			title: 'Kérdezz. A kimutatás elkészül magától.',
			text: 'Leírod magyarul vagy románul, mit szeretnél látni, az asszisztens pedig összeállítja a kimutatást. Te ellenőrzöd, finomítod, és letöltöd Excelben.',
			checks: ['Az AI csak a kimutatás szerkezetét írja meg, a cég adatait nem látja', 'Cégenként kapcsolható be, havi költségkerettel'],
			me: 'Hány órát dolgozott mindenki a múlt hónapban, naponként?',
			bot: 'Órák felhasználónként a múlt hónapban, naponként egy oszlop. Kéred a túlórákat is?',
			shotAlt: 'A kimutatás-asszisztens a webes alkalmazásban',
		},
		security: {
			eyebrow: 'Biztonság',
			title: 'Az adataid a tieid maradnak.',
			items: [
				{ title: 'EU-s szerverek', text: 'Tárhely az Európai Unióban, a GDPR szerint.' },
				{ title: 'Elkülönített cégek', text: 'Minden cég adatai szigorúan elkülönülnek a többiekétől.' },
				{ title: 'Világos szerepkörök', text: 'Az adminok mindent látnak, a technikusok csak a saját munkáikat.' },
				{ title: 'Privát fotók', text: 'Csak ideiglenes linken keresztül érhetők el.' },
				{ title: 'Megváltoztathatatlan jelentések', text: 'Aláírás után zárolva, digitális ujjlenyomattal ellátott PDF.' },
				{ title: 'Bármikor exportálható', text: 'Az adataidat bármikor exportálhatod.' },
			],
		},
		pricing: {
			eyebrow: 'Árak',
			title: 'Egyszerű: a csapat mérete szerint fizetsz.',
			lead: 'Minden funkció minden csomagban. Az első hónap ingyenes.',
			tiers: [
				{
					name: 'Start', who: '1–4 felhasználó', amt: '50 €', per: '/ hó', note: 'fix ár az egész csapatnak',
				},
				{
					name: 'Csapat', who: '5–10 felhasználó', amt: '10 €', per: '/ felhasználó / hó', note: '50–100 € / hó', hl: true,
				},
				{
					name: 'Vállalat', who: '10 felhasználó fölött', amt: 'Egyedi ár', per: '', note: 'közösen megállapított ár',
				},
			],
			note: '−15% éves fizetésnél · dedikált példány +40 € / hó · AI-asszisztens kérésre · az árak ÁFA nélkül értendők',
			cta: { label: 'Árak és kalkulátor', href: '/preturi' },
		},
		faq: {
			eyebrow: 'Gyakori kérdések',
			title: 'Amit a cégek kérdeznek, mielőtt elkezdik.',
			items: [
				{
					q: 'Mennyi idő, amíg elkezdhetünk dolgozni a Cordiss-szal?',
					a: 'Két-három nap. Közösen beállítjuk a munkakategóriákat, a saját mezőket és a jelentéssablont a céged logójával, utána a csapat telepíti az alkalmazást, és indulhat.',
					open: true,
				},
				{
					q: 'Mit kell telepítenie a csapatnak? És az ügyfélnek?',
					a: 'A technikusok letöltik a mobilalkalmazást (iOS vagy Android), az iroda a webes alkalmazást használja böngészőből. Az ügyfélnek semmit nem kell telepítenie: közvetlenül a technikus telefonján írja alá a jelentést.',
				},
				{
					q: 'Mit kapok az ingyenes hónapban?',
					a: 'Minden funkciót, az egész csapatnak, egy hónapig. Nem kérünk bankkártyát, és nem váltunk automatikusan fizetősre: a végén te döntöd el, maradsz-e.',
				},
				{
					q: 'Hol vannak az adatok, és ki látja őket?',
					a: 'Az Európai Unióban lévő szervereken, a GDPR szerint. Minden cég adatai elkülönülnek, a cégen belül pedig a technikusok csak a saját munkáikat látják. Bármikor exportálhatod őket.',
				},
				{
					q: 'Összeköthető a könyveléssel vagy az e-Facturával?',
					a: 'Közvetlen integráció egyelőre nincs. A kimutatások és az áras munkaelszámolás Excelbe és PDF-be exportálható, készen arra, hogy elküldd a könyvelőnek, vagy a számlához csatold.',
				},
				{
					q: 'Milyen nyelveken működik?',
					a: 'Magyarul és románul. A cég kiválasztja az alapnyelvet, és minden felhasználó beállíthatja a sajátját.',
				},
				{
					q: 'Hogyan kapok segítséget, ha valami nem működik?',
					a: ['Bármikor írhatsz vagy telefonálhatsz, bárhonnan: ', { link: EMAIL, href: `mailto:${EMAIL}` }, `, ${PHONE}.`],
				},
			],
			more: { label: 'Kérdések az árakról →', href: '/preturi#faq' },
		},
		contact: {
			eyebrow: 'Kezdd most',
			title: 'Próbáld ki a Cordiss-t egy hónapig, a saját munkáidon.',
			lead: 'Hagyd meg az elérhetőséged, és felvesszük veled a kapcsolatot. Két-három nap alatt közösen beállítunk mindent.',
			lines: [`${EMAIL} · ${PHONE}`, 'Marosvásárhely'],
			form: {
				...FORM_BASE,
				sizeLabel: 'Hányan dolgoztok terepen?',
				sizeOptions: ['1–4', '5–10', '10 fölött'],
			},
		},
	},

	how: {
		meta: {
			title: 'Hogyan működik · Cordiss',
			description: 'Kövess végig egy valódi munkát a Cordissban: árajánlat, ütemezés, terepi munka, az ügyfél által aláírt jelentés és kimutatások az irodának.',
		},
		eyebrow: 'Hogyan működik',
		title: 'Minden munka, az árajánlattól az aláírt jelentésig.',
		lead: 'Kövess végig egy valódi munkát a Cordissban: ki mit csinál, hol, és mi marad a végén. A képek a webes és a mobilalkalmazásból valók.',
		tocAria: 'Lépések',
		toc: [
			{ n: '1', label: 'Árajánlat', href: '#p1' },
			{ n: '2', label: 'Munka', href: '#p2' },
			{ n: '3', label: 'Terep', href: '#p3' },
			{ n: '4', label: 'Aláírt jelentés', href: '#p4' },
			{ n: '5', label: 'Kimutatások', href: '#p5' },
			{ n: '+', label: 'AI-asszisztens', href: '#p6' },
		],
		photos: [
			photo(ro.how.photos[0], 'Diszpécser telefonál és laptopon dolgozik egy kis irodában'),
			photo(ro.how.photos[1], 'Technikus a felszereléssel, az ügyfélnél leparkolt furgon mellett'),
			photo(ro.how.photos[2], 'Overallos technikus táblagéppel a kezében'),
		],
		steps: [
			{
				id: 'p1',
				n: '1',
				label: 'Árajánlat',
				who: ['Iroda'],
				title: 'Árajánlat a katalógusból, néhány perc alatt.',
				lead: 'Kiválasztod a szolgáltatásokat és az anyagokat a katalógusból — munkadíj, kiszállás, alkatrészek —, vagy szabadon írsz. Az ügyfél PDF-et kap a céged logójával és adataival.',
				checks: [
					'Szolgáltatás- és anyagkatalógus alapárakkal, RON-ban vagy EUR-ban',
					'Árajánlat ügyfélre és az ügyfél gépeire',
					'Automatikus számozás (OF-26xxxx) és egyértelmű állapotok: piszkozat → elküldve → elfogadva vagy elutasítva',
					'Az elfogadott ajánlatból egy kattintással munka lesz: az ügyfél, a gépek és az áras anyagok automatikusan átkerülnek',
				],
				visual: { kind: 'shot', src: '/images/site/web-offer.webp', alt: 'Egy elfogadott árajánlat a webes alkalmazásban' },
			},
			{
				id: 'p2',
				n: '2',
				label: 'Munka',
				who: ['Iroda'],
				title: 'A munka a megfelelő emberhez kerül.',
				lead: 'A munkát kategóriával és alkategóriával hozod létre, kiválasztod az ügyfelet, egy vagy több gépet és a projektet. Beütemezed és kiosztod — a technikus értesítést kap a telefonjára.',
				checks: [
					'Havi naptár, lista és állapotonkénti számlálók',
					'Gyorsszűrők: ma, az enyéim, kiosztatlan, folyamatban, befejezett, függő állapotok',
					'A létrehozás lépései (ügyfél, gép, projekt, leírás) kategóriánként állíthatók',
					'Saját mezők kitöltése létrehozáskor, a részleteknél vagy leállításkor',
				],
				visual: { kind: 'shot', src: '/images/site/web-works.webp', alt: 'A munkák listája és részletei' },
				flip: true,
				details: [
					{ title: 'Több gép egy munkán', text: 'Az idő automatikusan oszlik meg a gépek között, mindegyikhez külön jelentéssel.' },
					{ title: 'Projektek', text: 'Egy ügyfél munkái projektbe gyűjtve, átadási jegyzőkönyvvel.' },
					{ title: 'Admin eszközök', text: 'Átütemezés, kényszerített leállítás, órák javítása, kategória módosítása.' },
				],
			},
			{
				id: 'p3',
				n: '3',
				label: 'Terep',
				who: ['Technikus'],
				title: 'Elindítja, fotóz, leállítja.',
				lead: 'A technikus megnyitja a munkát a telefonján, és megnyomja a Start gombot. Az idő magától mérődik; szünetnél és leállításkor fotóz, és rögzíti a felhasznált anyagokat.',
				checks: [
					'Start, szünet, folytatás és stop — a munka akkor zárul le, amikor az utolsó ember is leállít',
					'Egyszerre akár 20 fotó, privát tárolással',
					'Tervezett és felhasznált anyagok, számolt maradékkal és figyelmeztetéssel, ha a készlet 30% alá csökken',
					'Emlékeztető munkanapokon 17:00-kor, ha a munka még fut',
				],
				visual: {
					kind: 'phones',
					phones: [
						{ src: '/images/site/m-workdetail.webp', alt: 'Aktív munkamenet stopperrel' },
						{ src: '/images/site/m-calendar.webp', alt: 'A technikus naptára' },
					],
				},
			},
			{
				id: 'p4',
				n: '4',
				label: 'Aláírt jelentés',
				who: ['Technikus', 'Ügyfél'],
				title: 'Az ügyfél helyben aláír. A bizonyíték megmarad.',
				lead: 'A jelentés a munkából töltődik ki: szöveges szakaszok, kilométerek, kiválasztott fotók, áras anyagok. Az ügyfél a technikus telefonján ír alá, a képviselője nevével.',
				checks: [
					'Az ügyfél és a technikus aláírása IP-címmel és GPS-helyzettel',
					'Az ügyfél aláírása után a tartalom már nem módosítható',
					'Véglegesítéskor a jelentés zárolódik, a PDF pedig digitális ujjlenyomatot kap',
					'Automatikus számozás, a céged formátumában',
				],
				visual: {
					kind: 'phones',
					phones: [
						{ src: '/images/site/m-signature.webp', alt: 'Az ügyfél aláírása a telefonon' },
						{ src: '/images/site/m-report.webp', alt: 'A PDF-jelentés előnézete' },
					],
				},
				flip: true,
				details: [
					{ title: 'Sablonok a logóddal', text: 'Szervizjelentés, átvételi jegyzőkönyv és más dokumentumok, a cég adataival.' },
					{ title: 'Jelentés gépenként', text: 'A több gépes munkáknál mindegyik géphez külön jelentés.' },
					{ title: 'Projektátadás', text: 'Átadási jegyzőkönyv aláírásokkal és alkategóriánkénti állapottal.' },
				],
			},
			{
				id: 'p5',
				n: '5',
				label: 'Kimutatások',
				who: ['Iroda'],
				title: 'Az iroda mindent lát. Excelben, amikor kell.',
				lead: 'Havi jelenléti ív, órák ügyfelenként, túlórák, jelentés vagy aláírás nélküli munkák — indulhatsz sablonból, vagy összerakhatod a saját kimutatásodat.',
				checks: [
					'Csoportosítás legfeljebb 4 szinten, mindegyik részösszeggel, és oszlopok napra, hónapra vagy ügyfélre',
					'Túlórák külön határokkal munkanapokra és hétvégére',
					'Szűrők és oszlopok a saját mezőidre is',
					'Excel-export három munkalappal: összesítő, részletek és a használt szűrők',
					'Ütemezett küldés e-mailben, csatolt Excellel',
					'Áras munkaelszámolás a számla mellé, és anyagfelhasználás',
				],
				visual: { kind: 'shot', src: '/images/site/web-rep.webp', alt: 'Kimutatás felhasználó, kategória és alkategória szerint' },
			},
			{
				id: 'p6',
				n: '+',
				label: 'AI-asszisztens · opcionális',
				who: [],
				title: 'Kérdezz. A kimutatás elkészül magától.',
				lead: '„Ionuț órái alkategóriánként, idén, havonta.” Az asszisztens összeállítja a kimutatást, te pedig tovább finomíthatod: „és gépenként is”.',
				checks: [
					'Magyarul vagy románul kérdezel',
					'Az AI csak a kimutatás szerkezetét írja meg, a cég adatait nem látja',
					'Cégenként kapcsolható be, havi költségkerettel',
				],
				visual: { kind: 'shot', src: '/images/site/web-ai.webp', alt: 'A kimutatás-asszisztens' },
				flip: true,
				addon: true,
			},
		],
		band: {
			title: 'Próbáld ki a saját munkáidon.',
			lead: 'Egy hónap ingyen, minden funkcióval. Két-három nap alatt közösen beállítjuk.',
			cta: TRY_MONTH,
		},
	},

	features: {
		meta: {
			title: 'Funkciók · Cordiss',
			description: 'A Cordiss összes funkciója csoportosítva: munkák és terep, aláírt jelentés és PDF, ügyfelek és gépek, testreszabás, árajánlatok, kimutatások, csapat és dedikált példány.',
		},
		eyebrow: 'Funkciók',
		title: 'Minden, ami a Cordissban van, csoportosítva.',
		lead: 'Minden funkció minden csomagban benne van. Külön csak a dedikált példány és az AI-asszisztens kerül.',
		sideAria: 'Funkciócsoportok',
		groups: [
			{
				id: 'lucrari',
				n: '01',
				nav: 'Munkák és terep',
				title: 'Munkák és terep',
				sub: 'A rendszer szíve: a munka létrehozásától az utolsó stopig.',
				items: [
					{ title: 'Munka létrehozása', text: 'Kategória és alkategória, ügyfél, egy vagy több gép, projekt, leírás. Vagy közvetlenül egy elfogadott árajánlatból.' },
					{ title: 'Kiosztás értesítéssel', text: 'Kiválasztod a kollégákat, ők push-értesítést kapnak a telefonjukra.' },
					{ title: 'Stopper a terepen', text: 'Start, szünet, folytatás, stop. Az idő automatikusan oszlik meg a munka gépei között.' },
					{ title: 'Fotók', text: 'Startnál, szünetnél és stopnál, egyszerre akár 20. Privát tárolás, ideiglenes linkkel.' },
					{ title: 'Anyagok', text: 'Tervezett és felhasznált, számolt maradék, figyelmeztetés az adminoknak 30%-os készlet alatt.' },
					{ title: 'Áttekintés', text: 'Lista, havi naptár, állapotonkénti számlálók, gyors és részletes szűrők.' },
					{ title: 'Admin eszközök', text: 'Ütemezés, kényszerített leállítás, órák javítása, kategória módosítása, törlés.' },
					{ title: 'Automatikus emlékeztető', text: 'Munkanapokon 17:00-kor, annak, akinél a munka még fut.' },
					{ title: 'Jelenléti ív', text: 'Felhasználónként, PDF-ben is.' },
				],
				shot: { src: '/images/site/web-works.webp', alt: 'Munkák a webes alkalmazásban' },
			},
			{
				id: 'raport',
				n: '02',
				nav: 'Jelentés és PDF',
				title: 'Digitális jelentés és PDF',
				sub: 'A dokumentum, amelyet az ügyfél aláír — és amely utána már nem változik.',
				items: [
					{ title: 'Jelentés gépenként', text: 'Szöveges szakaszok, kilométerek, befejezett vagy sem, kiválasztott fotók, anyagárak.' },
					{ title: 'Helyszíni aláírás', text: 'Az ügyfél (a képviselő nevével) és a technikus. Az IP-cím és a GPS-helyzet is mentésre kerül.' },
					{ title: 'Védelem', text: 'Az ügyfél aláírása után a tartalom zárolva van; véglegesítéskor a PDF digitális ujjlenyomatot kap.' },
					{ title: 'Automatikus számozás', text: 'Minden cég saját formátumában.' },
					{ title: 'Sablonok a logóddal', text: 'A cég jogi adataival: szervizjelentés, átvételi jegyzőkönyv és mások.' },
					{ title: 'Projektátadás', text: 'Átadási jegyzőkönyv aláírásokkal és alkategóriánkénti állapottal.' },
				],
				phones: [
					{ src: '/images/site/m-report.webp', alt: 'A jelentés előnézete a mobilalkalmazásban' },
					{ src: '/images/site/m-signature.webp', alt: 'Az ügyfél aláírása a telefonon' },
				],
			},
			{
				id: 'clienti',
				n: '03',
				nav: 'Ügyfelek, gépek, projektek',
				title: 'Ügyfelek, gépek, projektek',
				sub: 'A teljes előzmény, egy kattintásra.',
				items: [
					{ title: 'Ügyféladatlap', text: 'A gépek, a munkák és a felhasznált anyagok egy helyen.' },
					{ title: 'Gépnyilvántartás', text: 'Márka, modell, sorozatszám; keresés sorozatszám alapján, és a teljes munkaelőzmény.' },
					{ title: 'Projektek', text: 'Ügyfelenként, a hozzájuk tartozó munkákkal. Cégenként be- vagy kikapcsolható.' },
					{ title: 'Kényelmes keresés', text: 'Ékezetek nélkül, kis- vagy nagybetűvel is talál.' },
				],
			},
			{
				id: 'personalizare',
				n: '04',
				nav: 'Testreszabás kód nélkül',
				title: 'Testreszabás kód nélkül',
				sub: 'A Cordiss alkalmazkodik ahhoz, ahogyan dolgoztok, nem fordítva.',
				items: [
					{ title: 'Saját mezők', text: 'Ügyfélen, gépen és munkán: szöveg, szám, dátum, igen/nem, lista, többes választás, állapot. Kötelező, alapértelmezett érték, sorrend, megjelenik-e a PDF-en.' },
					{ title: 'Mezők alkategóriánként', text: 'Mikor kell kitölteni (létrehozáskor, a részleteknél, leállításkor), ki szerkesztheti, és lehet-e szűrni rá.' },
					{ title: 'Követett állapotok', text: 'Pl. Számlázva, Garancia: függőben / igen / nem, azzal együtt, hogy ki és mikor döntött. Gyorsszűrő a függőben lévőkre.' },
					{ title: 'Kategóriák és alkategóriák', text: 'Létrehozás, sorba rendezés, archiválás; jelentéssablon alkategóriánként; a munkalétrehozás lépései.' },
				],
				shot: { src: '/images/site/web-fields.webp', alt: 'Saját mezők a munkákhoz' },
			},
			{
				id: 'oferte',
				n: '05',
				nav: 'Árajánlatok és katalógus',
				title: 'Árajánlatok és árkatalógus',
				sub: 'Az ajánlattól a munkáig, másolgatás nélkül.',
				items: [
					{ title: 'Katalógus', text: 'Szolgáltatások (munkadíj, kiszállás…) és anyagok alapárakkal, RON-ban vagy EUR-ban.' },
					{ title: 'Árajánlat ügyfélre és gépekre', text: 'Tételek a katalógusból vagy szabad szöveg; automatikus számozás (OF-26xxxx).' },
					{ title: 'Állapotok', text: 'Piszkozat → Elküldve → Elfogadva vagy Elutasítva.' },
					{ title: 'PDF a saját sablonoddal', text: 'A céged logójával és adataival.' },
					{ title: 'Ajánlatból munka', text: 'A munka megkapja az ajánlatból az ügyfelet, a gépeket és az áras anyagokat.' },
				],
				shot: { src: '/images/site/web-offer.webp', alt: 'Elfogadott árajánlat' },
			},
			{
				id: 'situatii',
				n: '06',
				nav: 'Kimutatások és jelentések',
				title: 'Kimutatások és jelentések az irodának',
				sub: 'Válaszok arra, hogy ki, mennyit, hol, kinek — Excelben.',
				items: [
					{ title: 'Saját kimutatások', text: 'Időszak és szűrők, legfeljebb 4 szint részösszeggel, pivot oszlop, mutatók, például a munkánkénti átlagidő.' },
					{ title: 'Két nézőpont', text: 'Ledolgozott idő (ki, mennyit, min, kinek, melyik gépen) és munkák (darabszám, állapot, jelentés és aláírás).' },
					{ title: 'Túlórák', text: 'Külön határokkal munkanapokra és hétvégére.' },
					{ title: 'Saját mezőid a kimutatásokban', text: 'Bármely ügyfél-, gép- vagy munkamező lehet oszlop, szint vagy szűrő.' },
					{ title: '6 kész sablon', text: 'Havi jelenléti ív, összesítő felhasználónként, éves összesítő, órák ügyfelenként, túlórák, hiányzó jelentés vagy aláírás.' },
					{ title: 'Excel-export', text: 'Három munkalap: összesítő, részletek és a szűrők leírása.' },
					{ title: 'Ütemezett küldés', text: 'A kimutatás magától megy ki e-mailben, csatolt Excellel.' },
					{ title: 'Anyagok', text: 'Anyagfelhasználás a szerkesztőben és PDF-ben; a duplikált anyagok összevonhatók.' },
					{ title: 'Munkaelszámolás', text: 'Áras elszámolás, a számla mellé.' },
				],
				shot: { src: '/images/site/web-rep.webp', alt: 'Kimutatás felhasználónként' },
			},
			{
				id: 'ai',
				n: '07',
				nav: 'AI-asszisztens',
				title: 'AI-asszisztens a kimutatásokhoz',
				addon: 'Kiegészítő',
				sub: 'A kimutatás, egyetlen kérdésből.',
				items: [
					{ title: 'Beszélgetésből', text: 'Magyarul vagy románul kérdezel („Ionuț órái alkategóriánként, idén, havonta”), és finomítasz („és gépenként is”).' },
					{ title: 'Adatvédelem', text: 'Az AI csak a kimutatás szerkezetét írja meg, a cég adatait nem látja.' },
					{ title: 'Kézben tartott költség', text: 'Cégenként kapcsolható be, havi kerettel, a felhasználás pedig látható.' },
				],
				shot: { src: '/images/site/web-ai.webp', alt: 'A kimutatás-asszisztens' },
			},
			{
				id: 'echipa',
				n: '08',
				nav: 'Csapat, értesítések, nyelv',
				title: 'Csapat, értesítések, nyelv',
				items: [
					{ title: 'Felhasználók', text: 'Admin vagy technikus szerepkör; új fióknál automatikusan megy a belépési adatokat tartalmazó e-mail; átnevezés és eltávolítás a régi munkák elvesztése nélkül.' },
					{ title: 'Saját fiók', text: 'Profilkép, jelszócsere, a saját fiók törlése.' },
					{ title: 'Értesítések', text: 'Push a telefonon, valós időben a weben, előzmények olvasott / olvasatlan jelöléssel.' },
					{ title: 'Magyar és román', text: 'Cégszintű alapnyelv és saját nyelv felhasználónként.' },
					{ title: 'Jogi dokumentumok', text: 'A felhasználási feltételeknek és az adatvédelmi szabályzatnak verziói vannak, az elfogadásukat pedig nyomon követjük.' },
				],
			},
			{
				id: 'platforma',
				n: '09',
				nav: 'Platform és saját alkalmazás',
				title: 'Platform és saját alkalmazás',
				sub: 'Hely a közös platformon, vagy teljesen különálló példány.',
				items: [
					{ title: 'Közös platform, elkülönített adatok', text: 'Több cég ugyanazon a platformon, szigorúan elkülönített adatokkal.' },
					{ title: 'Dedikált példány', addon: '+40 € / hó', text: 'Külön szerver, adatbázis, mobilalkalmazás és weboldal, a céged nevével.' },
					{ title: 'Cégszintű beállítások', text: 'Logó, jogi adatok, be- vagy kikapcsolt funkciók, pénznem, számozási formátum, jelentéssablonok.' },
				],
				phones: [
					{ src: '/images/site/m-workdetail.webp', alt: 'Munka a mobilalkalmazásban' },
					{ src: '/images/site/m-calendar.webp', alt: 'A csapat naptára a mobilalkalmazásban' },
				],
			},
		],
		band: { title: 'Minden funkció, egy hónapig ingyen.', cta: TRY },
	},

	pricing: {
		meta: {
			title: 'Árak · Cordiss',
			description: 'A csapat mérete szerint fizetsz, minden funkcióval: havi 50 € 4 felhasználóig, utána 10 € felhasználónként. 10 felhasználó fölött közösen állapítjuk meg az árat. Az első hónap ingyenes.',
		},
		eyebrow: 'Árak',
		title: 'A csapat mérete szerint fizetsz. Minden funkció benne van.',
		lead: 'Az első hónap ingyenes. Nincsenek drágább csomagokba rejtett funkciók: csak a felhasználók száma különbözik. Az árak ÁFA nélkül értendők.',
		billing: {
			aria: 'Számlázás', monthly: 'Havi', yearly: 'Éves', save: '−15%',
		},
		tiers: [
			{
				name: 'Start',
				who: 'Kis csapatoknak, 1–4 felhasználó',
				amount: 50,
				unit: 'havonta, az egész csapatnak',
				ex: 'Fix ár, akár 1-en, akár 4-en vagytok.',
				cta: 'Próbáld ki egy hónapig ingyen',
			},
			{
				name: 'Csapat',
				pop: 'Ajánlott',
				who: '5–10 felhasználó',
				amount: 10,
				unit: 'felhasználónként, havonta',
				ex: ['Pl.: 7 felhasználó = ', { m: 70 }, ' / hó'],
				cta: 'Próbáld ki egy hónapig ingyen',
				hl: true,
			},
			{
				name: 'Vállalat',
				who: '10 felhasználó fölött',
				price: 'Egyedi ár',
				unit: 'közösen megállapított ár',
				ex: 'Ugyanazok a funkciók. Megbeszéljük a csapat méretét és az igényeiteket, utána ajánlatot kapsz.',
				cta: 'Kérj ajánlatot',
			},
		],
		yearNote: 'Az árak 15% kedvezménnyel értendők, éves előre fizetés esetén.',
		trust: ['1 hónap ingyen', '2–3 nap alatt indulsz, a segítségünkkel', 'Nincs minimális időtartam', 'Támogatás bármikor', 'Az adataid bármikor exportálhatók'],
		calc: {
			eyebrow: 'Kalkulátor',
			title: 'Mennyit fizetsz te?',
			userOne: 'felhasználó',
			userMany: 'felhasználó',
			min: '1',
			max: '20+',
			tierNames: {
				start: 'Start · fix ár 4 felhasználóig',
				team: 'Csapat · 10 € / felhasználó',
				company: 'Vállalat · 10 felhasználó fölött',
			},
			custom: {
				title: 'Egyedi ár',
				text: '10 felhasználó fölött a csapat mérete alapján közösen állapítjuk meg az árat.',
				cta: 'Kérj ajánlatot',
			},
			dedicatedTitle: 'Dedikált példány',
			dedicatedText: ' — külön szerver, adatbázis, mobilalkalmazás és weboldal, a céged nevével (+40 € / hó)',
			total: 'Havi összesen',
			perUser: '/ felhasználó',
			billedYearly: 'Éves számlázás: {amount} / év',
			saveYearly: 'Éves fizetéssel évente {amount} a megtakarítás',
			monthly: 'Havi',
			yearly: 'Éves −15%',
		},
		included: {
			eyebrow: 'Minden csomagban benne van',
			title: 'A funkciókért nem fizetsz külön.',
			items: [
				'Munkák, naptár, jelenléti ív és stopper a terepen',
				'Fotók, anyagok és készletfigyelés',
				'Aláírt jelentések IP-címmel és GPS-szel, zárolt PDF',
				'PDF-sablonok a céged logójával és adataival',
				'Árajánlatok és árkatalógus, RON vagy EUR',
				'Kimutatások, Excel és ütemezett e-mail-küldés',
				'Ügyfelek, gépek, projektek',
				'Saját mezők, állapotok, kategóriák',
				'iOS-, Android- és webes alkalmazás',
				'Magyar és román nyelv',
				'Push- és webes értesítések',
				'Kezdeti beállítás és támogatás',
			],
			more: { label: 'A funkciók teljes listája →', href: '/functii' },
		},
		addons: {
			eyebrow: 'Kiegészítők',
			title: 'Csak ha szükséged van rá.',
			cards: [
				{
					title: 'Dedikált példány',
					price: '+40 €',
					unit: '/ hó',
					text: 'Minden külön a cégednek: szerver, adatbázis, a te neveden közzétett mobilalkalmazás az App Store-ban és a Google Playen, és saját weboldal.',
					checks: ['„Céged Szerviz” alkalmazás a csapat telefonjain', 'Adatok egy csak a tiéd szerveren'],
				},
				{
					title: 'AI-asszisztens a kimutatásokhoz',
					price: 'Kérésre',
					text: 'Kimutatások egyetlen kérdésből, magyarul vagy románul. A költség a használattól függ; a havi keretet te határozod meg.',
					checks: ['Csak akkor kapcsoljuk be, ha kéred', 'Nem látja a cég adatait'],
				},
			],
		},
		faq: {
			eyebrow: 'Kérdések az árakról',
			title: 'Jó tudni előre.',
			items: [
				{
					q: 'Hogyan működik az ingyenes hónap?',
					a: 'Egy hónap minden funkcióval, az egész csapatnak. Segítünk a beállításban, a végén pedig te döntöd el, maradsz-e. Nem kérünk bankkártyát, és nem váltunk automatikusan fizetősre.',
					open: true,
				},
				{
					q: 'Mi van, ha nő a csapat?',
					a: 'Bármikor adhatsz hozzá felhasználókat. Az ár a felhasználók számát követi: 4 felhasználóig marad 50 €, 5-től felhasználónként 10 €-t fizetsz. 10 felhasználó fölött közösen állapítjuk meg az árat.',
				},
				{
					q: 'Mit jelent az éves kedvezmény?',
					a: 'Ha egy évre előre fizetsz, 15% kedvezményt kapsz az előfizetésből, a dedikált példányt is beleértve.',
				},
				{
					q: 'Mit kapok pluszban a dedikált példánnyal?',
					a: 'A céged külön szervert, adatbázist, mobilalkalmazást és weboldalt kap, a te neveddel. Az alkalmazás a céged nevén jelenik meg az App Store-ban és a Google Playen. Havi 40 €-val kerül többe a választott csomagnál.',
				},
				{
					q: 'Mennyibe kerül az AI-asszisztens?',
					a: 'Attól függ, mennyit használjátok, ezért kérésre adjuk. Te határozol meg havi keretet; ha eléritek, az asszisztens a következő hónapig leáll — a kézi kimutatás-szerkesztő közben is működik.',
				},
				{
					q: 'Van beállítási díj?',
					a: 'Nincs. A 2–3 napos kezdeti beállítás benne van az árban: a munkakategóriák, a saját mezők és a jelentéssablon a logóddal.',
				},
				{
					q: 'Mi lesz az adatokkal, ha lemondom?',
					a: 'Az adatok a tieid: bármikor exportálhatod őket, a lemondás előtt is.',
				},
				{
					q: 'Hogyan fizetek?',
					a: 'Banki átutalással, havonta vagy évente — ahogy választod.',
				},
			],
		},
		contact: {
			eyebrow: 'Kezdd most',
			title: 'Egy hónap ingyen, a saját munkáidon.',
			lead: 'Hagyd meg az elérhetőséged, felvesszük veled a kapcsolatot, és 2–3 nap alatt közösen beállítunk mindent.',
			lines: [`${EMAIL} · ${PHONE}`],
			form: {
				...FORM_BASE,
				sizeLabel: 'Hány felhasználó?',
				sizeOptions: ['1–4 (Start)', '5–10 (Csapat)', '10 fölött (Vállalat)'],
			},
		},
	},

	// Website notice only (contact form, analytics). The app has its own policy at app.cordiss.com/privacy.
	privacy: {
		meta: {
			title: 'Adatvédelmi tájékoztató · Cordiss',
			description: 'Hogyan kezeljük a cordiss.com kapcsolatfelvételi űrlapján küldött adatokat.',
		},
		title: 'A cordiss.com weboldal adatvédelmi tájékoztatója',
		updated: 'Utolsó frissítés: 2026. november 30.',
		sections: [
			{
				heading: 'Mire vonatkozik',
				body: [
					[
						'Ez a tájékoztató a cordiss.com weboldalra és az azon található kapcsolatfelvételi űrlapra vonatkozik. A Cordiss alkalmazásra ',
						{ link: 'az alkalmazás adatvédelmi szabályzata', href: 'https://app.cordiss.com/privacy' },
						' vonatkozik.',
					],
				],
			},
			{
				heading: 'Ki kezeli az adatokat',
				body: [
					`DACZÓ S DÁVID PERSOANĂ FIZICĂ AUTORIZATĂ (egyéni vállalkozó), székhely: Marosvásárhely, str. Răsăritului nr. 5, Maros megye; cégjegyzékszám (ONRC): F2026044884008; CUI: 55637389. Kapcsolat: ${EMAIL}, telefon: +40 744 885 242.`,
				],
			},
			{
				heading: 'Milyen adatokat gyűjtünk',
				body: [
					'Az űrlapon: név, cég, telefonszám, e-mail-cím és a csapat mérete. Az űrlap elküldésekor azt is rögzítjük, honnan érkeztél az oldalra (például egy e-mailből vagy a Facebookról).',
					'Az oldal nem használ marketingcélú sütiket. Ha mérjük a látogatásokat, sütik nélküli, téged nem azonosító statisztikai szolgáltatást használunk.',
				],
			},
			{
				heading: 'Miért és milyen jogalapon',
				body: [
					'Az adatokat kizárólag arra használjuk, hogy a kérésedre felvegyük veled a kapcsolatot a Cordiss ügyében. A jogalap az (EU) 2016/679 rendelet (GDPR) 6. cikk (1) bekezdésének b) pontja: a szerződés megkötését megelőzően, a te kérésedre tett lépések.',
				],
			},
			{
				heading: 'Kinek továbbítjuk',
				body: [
					'A kérés egy e-mail-szolgáltatón (Twilio SendGrid) keresztül, e-mailben jut el hozzánk. Az oldal tárhelyszolgáltatója a Netlify. Ezek a szolgáltatók az Európai Unión kívül is kezelhetnek adatokat, a GDPR V. fejezetében előírt garanciákkal (például általános adatvédelmi kikötésekkel). Az adatokat nem adjuk el, és nem adjuk át más cégeknek.',
				],
			},
			{
				heading: 'Meddig őrizzük meg',
				body: [
					'Amíg egy együttműködésről egyeztetünk, és legfeljebb 12 hónapig az utolsó kapcsolatfelvétel után, ha nem kezdünk közösen dolgozni.',
				],
			},
			{
				heading: 'A jogaid',
				body: [
					[
						`Jogod van a hozzáféréshez, a helyesbítéshez, a törléshez, az adatkezelés korlátozásához, a tiltakozáshoz és az adathordozhatósághoz. Írj nekünk: ${EMAIL}. Panaszt tehetsz a romániai adatvédelmi hatóságnál is (Autoritatea Națională de Supraveghere a Prelucrării Datelor cu Caracter Personal, `,
						{ link: 'www.dataprotection.ro', href: 'https://www.dataprotection.ro' },
						').',
					],
				],
			},
		],
	},
};
