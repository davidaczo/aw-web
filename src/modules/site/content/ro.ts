import { SiteContent } from './types';

const EMAIL = 'david.daczo@cordiss.com';
const PHONE = '0744 885 242';

// Every "Încearcă gratuit" leads to the top of the pricing page; its tier buttons lead to the form.
const TRY: SiteContent['common']['nav']['cta'] = { label: 'Încearcă gratuit', href: '/preturi#start' };
const TRY_MONTH = { label: 'Încearcă gratuit o lună', href: '/preturi#start' };

const FORM_BASE = {
	name: 'Nume',
	company: 'Firmă',
	phone: 'Telefon',
	email: 'Email',
	submit: 'Vreau luna gratuită',
	sending: 'Se trimite…',
	success: 'Mulțumim! Te contactăm în cel mai scurt timp.',
	error: `Nu s-a putut trimite. Scrie-ne la ${EMAIL} sau sună la ${PHONE}.`,
	invalid: 'Completează numele, firma și un telefon sau un email.',
	consent: ['Prin trimitere ești de acord cu ', { link: 'politica de confidențialitate', href: '/confidentialitate' }, '.'],
};

export const ro: SiteContent = {
	locale: 'ro',
	common: {
		skip: 'Sari la conținut',
		nav: {
			aria: 'Meniu principal',
			links: [
				{ id: 'acasa', label: 'Acasă', href: '/' },
				{ id: 'cum', label: 'Cum funcționează', href: '/cum-functioneaza' },
				{ id: 'functii', label: 'Funcții', href: '/functii' },
				{ id: 'preturi', label: 'Prețuri', href: '/preturi' },
				{ id: 'contact', label: 'Contact', href: '/#contact' },
			],
			langAria: 'Limba',
			menu: 'Meniu',
			login: { label: 'Autentificare', href: 'https://app.cordiss.com' },
			cta: TRY,
		},
		footer: {
			tagline: 'Platforma pentru firme de service și echipe de teren. Făcută în Târgu Mureș.',
			cols: [
				{
					title: 'Produs',
					links: [
						{ label: 'Cum funcționează', href: '/cum-functioneaza' },
						{ label: 'Funcții', href: '/functii' },
						{ label: 'Prețuri', href: '/preturi' },
						{ label: 'Asistent AI', href: '/functii#ai' },
					],
				},
				{
					title: 'Pentru',
					links: [
						{ label: 'Climatizare și HVAC', href: '/#meserii' },
						{ label: 'Instalații', href: '/#meserii' },
						{ label: 'Electricieni', href: '/#meserii' },
						{ label: 'Dealeri și service utilaje', href: '/#meserii' },
					],
				},
			],
			contactTitle: 'Contact',
			city: 'Târgu Mureș, România',
			copyright: '© 2026 Cordiss',
			terms: { label: 'Termeni și condiții', href: 'https://app.cordiss.com/terms' },
			privacy: { label: 'Politica de confidențialitate', href: '/confidentialitate' },
			hosting: 'Servere în UE · GDPR',
			// site: trader identification (Legea 365/2002), not in the handoff footer.
			operator: 'Cordiss este operat de Daczó S. Dávid PFA · CUI 55637389 · ONRC F2026044884008 · Târgu Mureș, jud. Mureș',
		},
		photoDev: { photo: 'Fotó', search: 'Stock keresés' },
	},

	home: {
		meta: {
			title: 'Cordiss — lucrările din teren, de la ofertă la raportul semnat',
			description: 'Cordiss leagă biroul de echipa din teren: programezi lucrarea, tehnicianul o pornește din telefon, clientul semnează pe loc, iar tu vezi orele, materialele și situațiile lunii.',
		},
		hero: {
			eyebrow: 'Pentru firme de service, montaj și mentenanță',
			title: ['Lucrările din teren, ', { hl: 'sub control' }, '. De la ofertă la raportul semnat.'],
			lead: 'Cordiss leagă biroul de echipa din teren: programezi lucrarea, tehnicianul o pornește din telefon, clientul semnează pe loc, iar tu vezi orele, materialele și situațiile lunii — fără hârtii și fără poze pierdute pe WhatsApp.',
			primary: TRY_MONTH,
			secondary: { label: 'Vezi cum funcționează', href: '/cum-functioneaza' },
			factsAria: 'Pe scurt',
			facts: ['1 lună gratuită'],
			photo: {
				ph: 'tehnician HVAC lângă o unitate exterioară, cu telefonul în mână', q: 'hvac technician phone', src: '/images/site/photos/hero.webp', alt: 'Tehnician care verifică o unitate exterioară de climatizare', pos: '72% 50%',
			}, // pexels.com/photo/32497161
			phoneAlt: 'Lucrare în desfășurare în aplicația mobilă Cordiss',
			slip: {
				title: 'Fișa R-2026-0146',
				rows: [['Start', '08:14'], ['Pauză', '12:30'], ['Stop', '16:42'], ['Poze', '7'], ['Materiale', '2']],
			},
		},
		pain: {
			eyebrow: 'Sună cunoscut?',
			title: 'Cele mai multe ore se pierd între teren și birou, nu la lucrare.',
			cards: [
				{
					photo: {
						ph: 'teanc de bonuri de hârtie mototolite pe bordul unei dube', q: 'paper invoices van dashboard', src: '/images/site/photos/pain-paper.webp', alt: 'Bonuri și hârtii împrăștiate pe un birou',
					}, // pexels.com/photo/7680681
					title: 'Bonuri pierdute',
					text: 'Fișa de lucru se rupe, se udă sau ajunge la birou după o săptămână.',
				},
				{
					photo: {
						ph: 'mână care derulează un chat cu zeci de poze', q: 'phone messages photos', src: '/images/site/photos/pain-chat.webp', alt: 'Mâini care derulează o conversație pe telefon',
					}, // pexels.com/photo/6669813
					title: 'Poze pe WhatsApp',
					text: 'Dovezile lucrării sunt împrăștiate prin telefoanele echipei.',
				},
				{
					photo: {
						ph: 'calendar de perete plin de notițe, la birou', q: 'wall calendar office notes', src: '/images/site/photos/pain-calendar.webp', alt: 'Programul scris de mână într-un calendar',
					}, // pexels.com/photo/6170652
					title: 'Ore din memorie',
					text: 'Pontajul și situațiile se fac seara, de mână, în Excel.',
				},
			],
		},
		pillars: {
			eyebrow: 'O singură aplicație',
			title: 'Teren, birou și client — în același loc.',
			cards: [
				{
					photo: {
						ph: 'electrician la un tablou, cu telefonul sprijinit lângă', q: 'electrician panel smartphone', src: '/images/site/photos/pillar-tech.webp', alt: 'Electrician care lucrează la un tablou electric',
					}, // pexels.com/photo/27928762
					tag: 'Teren',
					title: 'Tehnicianul',
					text: 'Își vede lucrările, pornește cronometrul, face poze, adaugă materiale și cere semnătura clientului.',
				},
				{
					photo: {
						ph: 'dispecer la birou cu laptop deschis pe calendar', q: 'office manager laptop scheduling', src: '/images/site/photos/pillar-office.webp', alt: 'Dispeceră la birou, la telefon, cu laptopul deschis',
					}, // pexels.com/photo/22046232
					tag: 'Birou',
					title: 'Adminul',
					text: 'Face oferte, programează, vede în timp real ce se lucrează și scoate pontajul și situațiile lunii.',
				},
				{
					photo: {
						ph: 'client care semnează pe telefonul tehnicianului', q: 'customer signing on phone', src: '/images/site/photos/pillar-client.webp', alt: 'Clientul semnează pe ecranul telefonului',
					}, // pexels.com/photo/4440885
					tag: 'Client',
					title: 'Clientul tău',
					text: 'Primește oferta în PDF, semnează raportul pe loc și are dovada lucrării făcute, cu logo-ul firmei tale.',
				},
			],
		},
		features: {
			eyebrow: 'Funcții',
			title: 'Tot ce face o firmă de service într-o zi.',
			all: { label: 'Toate funcțiile', href: '/functii' },
			more: 'Detalii →',
			cards: [
				{
					icon: 'lucrari',
					href: '/functii#lucrari',
					title: 'Lucrări și pontaj',
					text: 'Programare, atribuire cu notificare, start/pauză/stop din telefon, timp împărțit pe utilaje, pontaj în PDF.',
				},
				{
					icon: 'raport',
					href: '/functii#raport',
					title: 'Raport semnat pe loc',
					text: 'Semnătura clientului și a tehnicianului, cu IP și GPS. Raportul se blochează după semnare.',
				},
				{
					icon: 'oferte',
					href: '/functii#oferte',
					title: 'Oferte și catalog',
					text: 'Oferte din catalog în RON sau EUR, PDF cu logo-ul tău, iar oferta acceptată devine lucrare.',
				},
				{
					icon: 'situatii',
					href: '/functii#situatii',
					title: 'Situații și Excel',
					text: 'Pontaj, ore pe client, ore suplimentare — export în Excel și trimitere programată pe email.',
				},
				{
					icon: 'clienti',
					href: '/functii#clienti',
					title: 'Clienți și utilaje',
					text: 'Fișa clientului și istoricul fiecărui utilaj, căutat după seria lui.',
				},
				{
					icon: 'personalizare',
					href: '/functii#personalizare',
					title: 'Personalizare fără cod',
					text: 'Câmpuri proprii, statusuri ca „Facturat” sau „Garanție”, categorii și pași de lucru.',
				},
			],
			allStrip: { label: 'Lista completă', title: '{n} de funcții, în {g} grupe.' },
		},
		how: {
			eyebrow: 'Cum funcționează',
			title: 'Drumul unei lucrări, în cinci pași.',
			lead: 'Fiecare pas lasă o urmă: cine, când, cât, cu ce materiale — și semnătura clientului la final.',
			steps: [
				{ title: 'Ofertă', text: 'Din catalog, în PDF cu logo-ul tău.' },
				{ title: 'Lucrare', text: 'Programată și atribuită, cu notificare.' },
				{ title: 'Teren', text: 'Start, poze, materiale, stop.' },
				{ title: 'Raport semnat', text: 'Clientul semnează pe telefon.' },
				{ title: 'Situații', text: 'Pontaj și Excel pentru birou.' },
			],
			cta: { label: 'Vezi fiecare pas, cu imagini', href: '/cum-functioneaza' },
			shotAlt: 'Calendarul lucrărilor în aplicația web Cordiss',
		},
		trades: {
			eyebrow: 'Pentru cine',
			title: 'Făcut pentru echipe care lucrează la client.',
			cards: [
				{
					photo: {
						ph: 'tehnician pe acoperiș la o unitate de climatizare', q: 'air conditioning technician roof', src: '/images/site/photos/trade-hvac.webp', alt: 'Tehnician care verifică o unitate de climatizare pe acoperiș',
					}, // pexels.com/photo/5463575
					title: 'Climatizare și HVAC',
					text: 'Revizii, intervenții, montaje.',
				},
				{
					photo: {
						ph: 'instalator la o centrală termică', q: 'plumber boiler repair', src: '/images/site/photos/trade-plumber.webp', alt: 'Instalator care repară o centrală termică',
					}, // pexels.com/photo/7859953
					title: 'Instalații',
					text: 'Centrale, termice, sanitare.',
				},
				{
					photo: {
						ph: 'electrician cu tester la tablou', q: 'electrician testing panel', src: '/images/site/photos/trade-electric.webp', alt: 'Electrician care măsoară cu multimetrul într-un tablou',
					}, // pexels.com/photo/14319099
					title: 'Electricieni',
					text: 'Intervenții și proiecte cu predare.',
				},
				{
					photo: {
						ph: 'mecanic la un tractor în atelier', q: 'tractor mechanic workshop', src: '/images/site/photos/trade-tractor.webp', alt: 'Mecanic la un utilaj greu, în atelier', pos: '60% 50%',
					}, // pexels.com/photo/7541360
					title: 'Dealeri și service utilaje',
					text: 'Agricole și de construcții, pe serie.',
				},
				{
					photo: {
						ph: 'tehnician de mentenanță într-o hală industrială', q: 'maintenance technician factory', src: '/images/site/photos/trade-industrial.webp', alt: 'Tehnician de mentenanță la panoul unei mașini industriale', pos: '50% 45%',
					}, // pexels.com/photo/35072831
					title: 'Mentenanță',
					text: 'Lucrări recurente pe client și locație.',
				},
			],
		},
		whiteLabel: {
			eyebrow: 'Aplicația ta',
			title: 'Cu numele și logo-ul firmei tale.',
			lead: 'Rapoartele, ofertele și PDF-urile poartă identitatea ta. Dacă vrei, primești și o instanță complet separată: server, bază de date, aplicație mobilă și site proprii.',
			checks: [
				'Logo, date juridice și șabloane PDF proprii în orice plan',
				'Datele fiecărei firme strict separate',
				'Instanță dedicată, cu aplicația ta în App Store și Google Play: +40 € / lună',
			],
			cta: { label: 'Despre instanța dedicată', href: '/preturi#dedicat' },
			mock: {
				aria: 'Exemplu: raport PDF cu logo-ul și datele firmei tale, și aplicația cu numele firmei pe telefonul tehnicianului',
				docTag: 'PDF cu logo-ul tău · orice plan',
				logo: 'FT',
				company: 'Firma ta SRL',
				legal: ['CUI RO 00000000 · J26/000/2026', 'Str. Exemplu 1, Târgu Mureș'],
				docTitle: 'Raport de service',
				docNo: 'RS-2026-0148',
				rows: [['Client', 'Vertix Instal SRL'], ['Utilaj', 'Daikin VRV IV'], ['Data', '18.05.2026'], ['Durată', '3h 16m']],
				sign: ['Client', 'Tehnician'],
				appTag: 'Aplicația ta · instanță dedicată',
				appName: 'Firma ta',
				stores: ['App Store', 'Google Play'],
			},
		},
		ai: {
			eyebrow: 'Asistent AI · opțional',
			title: 'Întreabă. Situația se face singură.',
			text: 'Scrii în română sau maghiară ce vrei să vezi, iar asistentul construiește situația. Tu o verifici, o ajustezi și o descarci în Excel.',
			checks: ['AI-ul scrie doar structura situației, nu vede datele firmei', 'Pornit pe firmă, cu limită lunară de cost'],
			me: 'Câte ore a lucrat fiecare luna trecută, pe zile?',
			bot: 'Orele pe utilizator luna trecută, câte o coloană pe zi. Vrei și orele suplimentare?',
			shotAlt: 'Asistentul pentru situații în aplicația web',
		},
		security: {
			eyebrow: 'Securitate',
			title: 'Datele tale rămân ale tale.',
			items: [
				{ title: 'Servere în UE', text: 'Găzduire în Uniunea Europeană, conform GDPR.' },
				{ title: 'Firme separate', text: 'Datele fiecărei firme sunt strict separate de ale celorlalte.' },
				{ title: 'Roluri clare', text: 'Adminii văd tot, tehnicienii doar lucrările lor.' },
				{ title: 'Poze private', text: 'Accesibile doar prin link temporar.' },
				{ title: 'Rapoarte de neschimbat', text: 'Blocate după semnare, PDF cu amprentă digitală.' },
				{ title: 'Export oricând', text: 'Îți poți exporta datele când vrei.' },
			],
		},
		pricing: {
			eyebrow: 'Prețuri',
			title: 'Simplu: plătești după mărimea echipei.',
			lead: 'Toate funcțiile în toate planurile. Prima lună e gratuită.',
			tiers: [
				{
					name: 'Start', who: '1–4 utilizatori', amt: '50 €', per: '/ lună', note: 'preț fix pentru toată echipa',
				},
				{
					name: 'Echipă', who: '5–10 utilizatori', amt: '10 €', per: '/ utilizator / lună', note: '50–100 € / lună', hl: true,
				},
				{
					name: 'Companie', who: 'peste 10 utilizatori', amt: 'La cerere', per: '', note: 'preț stabilit împreună',
				},
			],
			note: '−15% la plata anuală · instanță dedicată +40 € / lună · asistent AI la cerere · prețuri fără TVA',
			cta: { label: 'Vezi prețurile și calculatorul', href: '/preturi' },
		},
		faq: {
			eyebrow: 'Întrebări frecvente',
			title: 'Ce ne întreabă firmele înainte să înceapă.',
			items: [
				{
					q: 'Cât durează până putem lucra cu Cordiss?',
					a: '2–3 zile. Configurăm împreună categoriile de lucrări, câmpurile proprii și șablonul de raport cu logo-ul firmei, apoi echipa instalează aplicația și pornește.',
					open: true,
				},
				{
					q: 'Ce trebuie să instaleze echipa? Dar clientul?',
					a: 'Tehnicienii descarcă aplicația mobilă (iOS sau Android), biroul folosește aplicația web din browser. Clientul tău nu instalează nimic: semnează raportul direct pe telefonul tehnicianului.',
				},
				{
					q: 'Ce primesc în luna gratuită?',
					a: 'Toate funcțiile, pentru toată echipa, timp de o lună. Nu îți cerem card și nu trecem automat pe plată: la final decizi tu dacă rămâi.',
				},
				{
					q: 'Unde sunt datele și cine le vede?',
					a: 'Pe servere în Uniunea Europeană, conform GDPR. Datele fiecărei firme sunt separate, iar în firmă tehnicienii văd doar lucrările lor. Le poți exporta oricând.',
				},
				{
					q: 'Se leagă de contabilitate sau de e-Factura?',
					a: 'Încă nu există integrare directă. Situațiile și situația de lucrări cu prețuri se exportă în Excel și PDF, gata de trimis contabilului sau atașat la factură.',
				},
				{
					q: 'În ce limbi funcționează?',
					a: 'În română și maghiară. Firma alege limba de bază, iar fiecare utilizator își poate seta limba lui.',
				},
				{
					q: 'Cum primesc ajutor dacă ceva nu merge?',
					a: ['Ne poți scrie sau suna oricând, de oriunde: ', { link: EMAIL, href: `mailto:${EMAIL}` }, `, ${PHONE}.`],
				},
			],
			more: { label: 'Întrebări despre prețuri →', href: '/preturi#faq' },
		},
		contact: {
			eyebrow: 'Începe acum',
			title: 'Încearcă Cordiss o lună, pe lucrările tale.',
			lead: 'Lasă-ne datele și te contactăm. Configurăm totul împreună în 2–3 zile.',
			lines: [`${EMAIL} · ${PHONE}`, 'Târgu Mureș'],
			form: {
				...FORM_BASE,
				sizeLabel: 'Câți oameni aveți pe teren?',
				sizeOptions: ['1–4', '5–10', 'peste 10'],
			},
		},
	},

	how: {
		meta: {
			title: 'Cum funcționează · Cordiss',
			description: 'Urmărește o lucrare reală prin Cordiss: oferta, programarea, lucrul în teren, raportul semnat de client și situațiile pentru birou.',
		},
		eyebrow: 'Cum funcționează',
		title: 'Fiecare lucrare, de la ofertă la raportul semnat.',
		lead: 'Urmărește o lucrare reală prin Cordiss: cine face ce, unde, și ce rămâne la final. Imaginile sunt din aplicația web și mobilă.',
		tocAria: 'Pași',
		toc: [
			{ n: '1', label: 'Ofertă', href: '#p1' },
			{ n: '2', label: 'Lucrare', href: '#p2' },
			{ n: '3', label: 'Teren', href: '#p3' },
			{ n: '4', label: 'Raport semnat', href: '#p4' },
			{ n: '5', label: 'Situații', href: '#p5' },
			{ n: '+', label: 'Asistent AI', href: '#p6' },
		],
		photos: [
			{
				ph: 'birou mic de service: dispecer la telefon și laptop', q: 'small business office phone laptop', src: '/images/site/photos/strip-office.webp', alt: 'Dispecer la telefon și laptop, într-un birou mic',
			}, // pexels.com/photo/39853331
			{
				ph: 'dubă de service parcată la client, tehnician cu trusa', q: 'service van technician toolbox', src: '/images/site/photos/strip-van.webp', alt: 'Tehnician cu echipamentul, lângă duba parcată la client', pos: '50% 62%',
			}, // pexels.com/photo/6195899
			{
				ph: 'tehnician care arată clientului ecranul telefonului', q: 'technician showing customer phone', src: '/images/site/photos/strip-client.webp', alt: 'Tehnician în salopetă cu o tabletă în mână',
			}, // pexels.com/photo/6870317
		],
		steps: [
			{
				id: 'p1',
				n: '1',
				label: 'Ofertă',
				who: ['Birou'],
				title: 'Oferta din catalog, în câteva minute.',
				lead: 'Alegi serviciile și materialele din catalog — manoperă, deplasare, piese — sau scrii liber. Clientul primește un PDF cu logo-ul și datele firmei tale.',
				checks: [
					'Catalog de servicii și materiale cu prețuri de bază, în RON sau EUR',
					'Ofertă pe client și pe utilajele lui',
					'Numerotare automată (OF-26xxxx) și stări clare: ciornă → trimisă → acceptată sau refuzată',
					'Oferta acceptată devine lucrare cu un clic: clientul, utilajele și materialele cu prețuri trec automat',
				],
				visual: { kind: 'shot', src: '/images/site/web-offer.webp', alt: 'O ofertă acceptată în aplicația web' },
			},
			{
				id: 'p2',
				n: '2',
				label: 'Lucrare',
				who: ['Birou'],
				title: 'Lucrarea ajunge la omul potrivit.',
				lead: 'Creezi lucrarea pe categorie și subcategorie, alegi clientul, unul sau mai multe utilaje și proiectul. O programezi și o atribui — tehnicianul primește notificare pe telefon.',
				checks: [
					'Calendar lunar, listă și contoare pe stări',
					'Filtre rapide: azi, ale mele, neatribuite, în desfășurare, finalizate, statusuri în așteptare',
					'Pașii de creare (client, utilaj, proiect, descriere) se aleg pe categorie',
					'Câmpuri proprii completate la creare, la detalii sau la oprire',
				],
				visual: { kind: 'shot', src: '/images/site/web-works.webp', alt: 'Lista și detaliile lucrărilor' },
				flip: true,
				details: [
					{ title: 'Mai multe utilaje pe lucrare', text: 'Timpul se împarte automat pe utilaje, cu raport separat pentru fiecare.' },
					{ title: 'Proiecte', text: 'Lucrările unui client, adunate pe proiect, cu raport de predare.' },
					{ title: 'Instrumente de admin', text: 'Reprogramare, oprire forțată, corectarea orelor, schimbarea categoriei.' },
				],
			},
			{
				id: 'p3',
				n: '3',
				label: 'Teren',
				who: ['Tehnician'],
				title: 'Pornește, face poze, oprește.',
				lead: 'Tehnicianul deschide lucrarea din telefon și apasă Start. Timpul se măsoară singur; la pauză și la oprire face poze și notează materialele folosite.',
				checks: [
					'Start, pauză, reluare și stop — lucrarea se închide când ultimul om oprește',
					'Până la 20 de poze odată, păstrate privat',
					'Materiale planificate și folosite, cu rest calculat și alertă când stocul scade sub 30%',
					'Memento în zilele lucrătoare la 17:00, dacă lucrarea încă rulează',
				],
				visual: {
					kind: 'phones',
					phones: [
						{ src: '/images/site/m-workdetail.webp', alt: 'Sesiune activă cu cronometru' },
						{ src: '/images/site/m-calendar.webp', alt: 'Calendarul tehnicianului' },
					],
				},
			},
			{
				id: 'p4',
				n: '4',
				label: 'Raport semnat',
				who: ['Tehnician', 'Client'],
				title: 'Clientul semnează pe loc. Dovada rămâne.',
				lead: 'Raportul se completează din lucrare: secțiuni de text, kilometri, poze alese, materiale cu prețuri. Clientul semnează pe telefonul tehnicianului, cu numele reprezentantului.',
				checks: [
					'Semnătura clientului și a tehnicianului, cu IP și locație GPS',
					'După semnătura clientului conținutul nu se mai poate schimba',
					'La finalizare raportul se blochează, iar PDF-ul primește amprentă digitală',
					'Numerotare automată, în formatul firmei tale',
				],
				visual: {
					kind: 'phones',
					phones: [
						{ src: '/images/site/m-signature.webp', alt: 'Semnătura clientului pe telefon' },
						{ src: '/images/site/m-report.webp', alt: 'Previzualizarea raportului PDF' },
					],
				},
				flip: true,
				details: [
					{ title: 'Șabloane cu logo-ul tău', text: 'Raport de service, proces verbal de recepție și altele, cu datele firmei.' },
					{ title: 'Raport pe utilaj', text: 'La lucrările cu mai multe utilaje, câte un raport pentru fiecare.' },
					{ title: 'Predare de proiect', text: 'Raport de predare cu semnături și stadiu pe subcategorii.' },
				],
			},
			{
				id: 'p5',
				n: '5',
				label: 'Situații',
				who: ['Birou'],
				title: 'Biroul vede tot. În Excel, când vrei.',
				lead: 'Pontaj lunar, ore pe client, ore suplimentare, lucrări fără raport sau semnătură — pornești dintr-un șablon sau îți construiești situația.',
				checks: [
					'Grupare pe până la 4 niveluri, fiecare cu subtotal, și coloane pe zi, lună sau client',
					'Ore suplimentare cu limite separate pentru zile lucrătoare și weekend',
					'Filtre și coloane și pe câmpurile tale proprii',
					'Export Excel cu trei foi: total, detalii și filtrele folosite',
					'Trimitere programată pe email, cu Excelul atașat',
					'Situație de lucrări cu prețuri, pe lângă factură, și consum de materiale',
				],
				visual: { kind: 'shot', src: '/images/site/web-rep.webp', alt: 'Situație pe utilizator, categorie și subcategorie' },
			},
			{
				id: 'p6',
				n: '+',
				label: 'Asistent AI · opțional',
				who: [],
				title: 'Întreabă. Situația se face singură.',
				lead: '„Orele lui Ionuț pe subcategorii, anul acesta, pe luni.” Asistentul construiește situația, iar tu o rafinezi în continuare: „și pe utilaj”.',
				checks: [
					'Întrebi în română sau maghiară',
					'AI-ul scrie doar structura situației, nu vede datele firmei',
					'Pornit pe firmă, cu limită lunară de cost',
				],
				visual: { kind: 'shot', src: '/images/site/web-ai.webp', alt: 'Asistentul pentru situații' },
				flip: true,
				addon: true,
			},
		],
		band: {
			title: 'Vezi-o pe lucrările tale.',
			lead: 'O lună gratuit, toate funcțiile. Configurăm împreună în 2–3 zile.',
			cta: TRY_MONTH,
		},
	},

	features: {
		meta: {
			title: 'Funcții · Cordiss',
			description: 'Toate funcțiile Cordiss, pe grupe: lucrări și teren, raport semnat și PDF, clienți și utilaje, personalizare, oferte, situații, echipă și instanță dedicată.',
		},
		eyebrow: 'Funcții',
		title: 'Tot ce are Cordiss, pe grupe.',
		lead: 'Toate funcțiile sunt incluse în toate planurile. Singurele suplimente sunt instanța dedicată și asistentul AI.',
		sideAria: 'Grupe de funcții',
		groups: [
			{
				id: 'lucrari',
				n: '01',
				nav: 'Lucrări și teren',
				title: 'Lucrări și teren',
				sub: 'Inima sistemului: de la crearea lucrării până la ultimul stop.',
				items: [
					{ title: 'Creare lucrare', text: 'Categorie și subcategorie, client, unul sau mai multe utilaje, proiect, descriere. Sau direct dintr-o ofertă acceptată.' },
					{ title: 'Atribuire cu notificare', text: 'Alegi colegii, ei primesc notificare push pe telefon.' },
					{ title: 'Cronometru în teren', text: 'Start, pauză, reluare, stop. Timpul se împarte automat pe utilajele lucrării.' },
					{ title: 'Poze', text: 'La start, pauză și stop, până la 20 odată. Stocate privat, cu link temporar.' },
					{ title: 'Materiale', text: 'Planificat și folosit, rest calculat, alertă la admini sub 30% din stoc.' },
					{ title: 'Vedere de ansamblu', text: 'Listă, calendar lunar, contoare pe stări, filtre rapide și detaliate.' },
					{ title: 'Instrumente de admin', text: 'Programare, oprire forțată, corectarea orelor, schimbarea categoriei, ștergere.' },
					{ title: 'Memento automat', text: 'În zilele lucrătoare la 17:00, pentru cine are lucrarea încă pornită.' },
					{ title: 'Pontaj', text: 'Pe utilizator, și în PDF.' },
				],
				shot: { src: '/images/site/web-works.webp', alt: 'Lucrări în aplicația web' },
			},
			{
				id: 'raport',
				n: '02',
				nav: 'Raport și PDF',
				title: 'Raport digital și PDF',
				sub: 'Documentul pe care clientul îl semnează — și care nu se mai schimbă după.',
				items: [
					{ title: 'Raport pe utilaj', text: 'Secțiuni de text, kilometri, finalizat sau nu, poze alese, prețuri la materiale.' },
					{ title: 'Semnătură pe loc', text: 'Clientul (cu numele reprezentantului) și tehnicianul. Se salvează IP-ul și locația GPS.' },
					{ title: 'Protecție', text: 'După semnătura clientului conținutul e blocat; la finalizare PDF-ul primește amprentă digitală.' },
					{ title: 'Numerotare automată', text: 'Cu formatul propriu al fiecărei firme.' },
					{ title: 'Șabloane cu logo-ul tău', text: 'Cu datele juridice ale firmei: raport de service, proces verbal de recepție și altele.' },
					{ title: 'Predare de proiect', text: 'Raport de predare cu semnături și stadiu pe subcategorii.' },
				],
				phones: [
					{ src: '/images/site/m-report.webp', alt: 'Previzualizarea raportului în aplicația mobilă' },
					{ src: '/images/site/m-signature.webp', alt: 'Semnătura clientului pe telefon' },
				],
			},
			{
				id: 'clienti',
				n: '03',
				nav: 'Clienți, utilaje, proiecte',
				title: 'Clienți, utilaje, proiecte',
				sub: 'Istoricul complet, la un clic.',
				items: [
					{ title: 'Fișa clientului', text: 'Utilajele, lucrările și materialele folosite, într-un singur loc.' },
					{ title: 'Registru de utilaje', text: 'Marcă, model, serie; căutare după serie și tot istoricul de lucrări.' },
					{ title: 'Proiecte', text: 'Pe client, cu lucrările atașate. Se pornește sau se oprește pe firmă.' },
					{ title: 'Căutare comodă', text: 'Găsește și fără diacritice, cu litere mari sau mici.' },
				],
			},
			{
				id: 'personalizare',
				n: '04',
				nav: 'Personalizare fără cod',
				title: 'Personalizare fără cod',
				sub: 'Cordiss se adaptează la felul în care lucrați, nu invers.',
				items: [
					{ title: 'Câmpuri proprii', text: 'Pe client, utilaj și lucrare: text, număr, dată, da/nu, listă, alegere multiplă, status. Obligatoriu, valoare implicită, ordine, apare sau nu pe PDF.' },
					{ title: 'Câmpuri pe subcategorie', text: 'Când se completează (la creare, la detalii, la oprire), cine le poate edita și dacă se poate filtra după ele.' },
					{ title: 'Statusuri urmărite', text: 'De ex. Facturat, Garanție: în așteptare / da / nu, cu cine și când a decis. Filtru rapid pe cele în așteptare.' },
					{ title: 'Categorii și subcategorii', text: 'Creare, ordonare, arhivare; șablon de raport pe subcategorie; pașii de creare a lucrării.' },
				],
				shot: { src: '/images/site/web-fields.webp', alt: 'Câmpuri personalizate pentru lucrări' },
			},
			{
				id: 'oferte',
				n: '05',
				nav: 'Oferte și catalog',
				title: 'Oferte și catalog de prețuri',
				sub: 'De la ofertă la lucrare, fără să copiezi nimic.',
				items: [
					{ title: 'Catalog', text: 'Servicii (manoperă, deplasare…) și materiale cu prețuri de bază, în RON sau EUR.' },
					{ title: 'Ofertă pe client și utilaje', text: 'Poziții din catalog sau text liber; numerotare automată OF-aannnn.' },
					{ title: 'Stări', text: 'Ciornă → Trimisă → Acceptată sau Refuzată.' },
					{ title: 'PDF cu șablonul tău', text: 'Cu logo-ul și datele firmei.' },
					{ title: 'Din ofertă în lucrare', text: 'Lucrarea primește clientul, utilajele și materialele cu prețuri din ofertă.' },
				],
				shot: { src: '/images/site/web-offer.webp', alt: 'Ofertă acceptată' },
			},
			{
				id: 'situatii',
				n: '06',
				nav: 'Situații și rapoarte',
				title: 'Situații și rapoarte pentru birou',
				sub: 'Răspunsurile la „cine, cât, unde, pentru cine” — în Excel.',
				items: [
					{ title: 'Situații construite de tine', text: 'Perioadă și filtre, până la 4 niveluri cu subtotal, coloană pivot, indicatori precum timpul mediu pe lucrare.' },
					{ title: 'Două perspective', text: 'Timp lucrat (cine, cât, la ce, pentru cine, pe ce utilaj) și lucrări (număr, stare, raport și semnătură).' },
					{ title: 'Ore suplimentare', text: 'Cu limite separate pentru zile lucrătoare și weekend.' },
					{ title: 'Câmpurile tale în situații', text: 'Orice câmp de client, utilaj sau lucrare poate fi coloană, nivel sau filtru.' },
					{ title: '6 șabloane gata făcute', text: 'Pontaj lunar, sumar pe utilizator, sumar anual, ore pe client, ore suplimentare, raport sau semnătură lipsă.' },
					{ title: 'Export Excel', text: 'Trei foi: total, detalii și descrierea filtrelor.' },
					{ title: 'Trimitere programată', text: 'Situația pleacă singură pe email, cu Excelul atașat.' },
					{ title: 'Materiale', text: 'Consum de materiale în constructor și ca PDF; materialele duplicate se pot comasa.' },
					{ title: 'Situație de lucrări', text: 'Decont cu prețuri, de pus lângă factură.' },
				],
				shot: { src: '/images/site/web-rep.webp', alt: 'Situație pe utilizator' },
			},
			{
				id: 'ai',
				n: '07',
				nav: 'Asistent AI',
				title: 'Asistent AI pentru situații',
				addon: 'Supliment',
				sub: 'Situația, dintr-o întrebare.',
				items: [
					{ title: 'Din conversație', text: 'Întrebi în română sau maghiară („orele lui Ionuț pe subcategorii, anul acesta, pe luni”) și rafinezi („și pe utilaj”).' },
					{ title: 'Confidențialitate', text: 'AI-ul scrie doar structura situației, nu vede datele firmei.' },
					{ title: 'Cost sub control', text: 'Pornit pe firmă, cu limită lunară, iar consumul se vede.' },
				],
				shot: { src: '/images/site/web-ai.webp', alt: 'Asistentul pentru situații' },
			},
			{
				id: 'echipa',
				n: '08',
				nav: 'Echipă, notificări, limbă',
				title: 'Echipă, notificări, limbă',
				items: [
					{ title: 'Utilizatori', text: 'Rol de admin sau tehnician; la cont nou pleacă automat emailul cu datele de acces; redenumire și eliminare fără să se piardă lucrările vechi.' },
					{ title: 'Contul meu', text: 'Poză de profil, schimbare parolă, ștergerea propriului cont.' },
					{ title: 'Notificări', text: 'Push pe telefon, în timp real pe web, istoric cu citit / necitit.' },
					{ title: 'Română și maghiară', text: 'Limbă de bază pe firmă și limbă proprie pe utilizator.' },
					{ title: 'Documente legale', text: 'Termenii și politica de confidențialitate au versiuni, iar acceptarea lor e urmărită.' },
				],
			},
			{
				id: 'platforma',
				n: '09',
				nav: 'Platformă și aplicația ta',
				title: 'Platformă și aplicația ta',
				sub: 'Spațiu în platforma comună sau instanță complet separată.',
				items: [
					{ title: 'Platformă comună, date separate', text: 'Mai multe firme pe aceeași platformă, cu datele strict separate.' },
					{ title: 'Instanță dedicată', addon: '+40 € / lună', text: 'Server, bază de date, aplicație mobilă și site separate, cu numele firmei tale.' },
					{ title: 'Configurare pe firmă', text: 'Logo, date juridice, funcții pornite sau oprite, monedă, format de numerotare, șabloane de raport.' },
				],
				phones: [
					{ src: '/images/site/m-workdetail.webp', alt: 'Lucrare în aplicația mobilă' },
					{ src: '/images/site/m-calendar.webp', alt: 'Calendarul echipei în aplicația mobilă' },
				],
			},
		],
		band: { title: 'Toate funcțiile, o lună gratuit.', cta: TRY },
	},

	pricing: {
		meta: {
			title: 'Prețuri · Cordiss',
			description: 'Plătești după mărimea echipei, cu toate funcțiile incluse: 50 € pe lună până la 4 utilizatori, apoi 10 € pe utilizator. Peste 10 utilizatori stabilim prețul împreună. Prima lună e gratuită.',
		},
		eyebrow: 'Prețuri',
		title: 'Plătești după mărimea echipei. Toate funcțiile sunt incluse.',
		lead: 'Prima lună e gratuită. Fără funcții ascunse în planuri scumpe: diferă doar numărul de utilizatori. Prețurile nu includ TVA.',
		billing: {
			aria: 'Facturare', monthly: 'Lunar', yearly: 'Anual', save: '−15%',
		},
		tiers: [
			{
				name: 'Start',
				who: 'Pentru echipe mici, 1–4 utilizatori',
				amount: 50,
				unit: 'pe lună, pentru toată echipa',
				ex: 'Preț fix, indiferent dacă sunteți 1 sau 4.',
				cta: 'Încearcă gratuit o lună',
			},
			{
				name: 'Echipă',
				pop: 'Recomandat',
				who: '5–10 utilizatori',
				amount: 10,
				unit: 'pe utilizator, pe lună',
				ex: ['Ex.: 7 utilizatori = ', { m: 70 }, ' / lună'],
				cta: 'Încearcă gratuit o lună',
				hl: true,
			},
			{
				name: 'Companie',
				who: 'Peste 10 utilizatori',
				price: 'La cerere',
				unit: 'preț stabilit împreună',
				ex: 'Aceleași funcții. Discutăm mărimea echipei și ce vă trebuie, apoi primești o ofertă.',
				cta: 'Cere o ofertă',
			},
		],
		yearNote: 'Prețuri cu 15% reducere, la plata anuală, în avans.',
		trust: ['1 lună gratuită', 'Pornești în 2–3 zile, cu ajutorul nostru', 'Fără perioadă minimă', 'Suport oricând', 'Datele tale, exportabile oricând'],
		calc: {
			eyebrow: 'Calculator',
			title: 'Cât plătești tu?',
			userOne: 'utilizator',
			userMany: 'utilizatori',
			min: '1',
			max: '20+',
			tierNames: {
				start: 'Start · preț fix până la 4 utilizatori',
				team: 'Echipă · 10 € / utilizator',
				company: 'Companie · peste 10 utilizatori',
			},
			custom: {
				title: 'La cerere',
				text: 'Peste 10 utilizatori stabilim prețul împreună, după mărimea echipei.',
				cta: 'Cere o ofertă',
			},
			dedicatedTitle: 'Instanță dedicată',
			dedicatedText: ' — server, bază de date, aplicație mobilă și site separate, cu numele firmei tale (+40 € / lună)',
			total: 'Total pe lună',
			perUser: '/ utilizator',
			billedYearly: 'Facturat anual: {amount} / an',
			saveYearly: 'La plata anuală economisești {amount} / an',
			monthly: 'Lunar',
			yearly: 'Anual −15%',
		},
		included: {
			eyebrow: 'Inclus în toate planurile',
			title: 'Nu plătești în plus pentru funcții.',
			items: [
				'Lucrări, calendar, pontaj și cronometru în teren',
				'Poze, materiale și stocuri cu alertă',
				'Rapoarte semnate cu IP și GPS, PDF blocat',
				'Șabloane PDF cu logo-ul și datele firmei',
				'Oferte și catalog de prețuri, RON sau EUR',
				'Situații, Excel și trimitere programată pe email',
				'Clienți, utilaje, proiecte',
				'Câmpuri proprii, statusuri, categorii',
				'Aplicație iOS, Android și web',
				'Română și maghiară',
				'Notificări push și pe web',
				'Configurare inițială și suport',
			],
			more: { label: 'Lista completă de funcții →', href: '/functii' },
		},
		addons: {
			eyebrow: 'Suplimente',
			title: 'Doar dacă ai nevoie.',
			cards: [
				{
					title: 'Instanță dedicată',
					price: '+40 €',
					unit: '/ lună',
					text: 'Totul separat pentru firma ta: server, bază de date, aplicație mobilă publicată cu numele tău în App Store și Google Play, și site propriu.',
					checks: ['Aplicația „Firma ta Service” pe telefoanele echipei', 'Date pe un server doar al tău'],
				},
				{
					title: 'Asistent AI pentru situații',
					price: 'La cerere',
					text: 'Situații construite dintr-o întrebare, în română sau maghiară. Costul depinde de utilizare; tu stabilești limita lunară.',
					checks: ['Pornit doar dacă îl vrei', 'Nu vede datele firmei'],
				},
			],
		},
		faq: {
			eyebrow: 'Întrebări despre prețuri',
			title: 'Bine de știut înainte.',
			items: [
				{
					q: 'Cum funcționează luna gratuită?',
					a: 'O lună cu toate funcțiile, pentru toată echipa. Te ajutăm la configurare, iar la final decizi dacă rămâi. Nu îți cerem card și nu trecem automat pe plată.',
					open: true,
				},
				{
					q: 'Ce se întâmplă dacă echipa crește?',
					a: 'Adaugi utilizatori oricând. Prețul urmează numărul de utilizatori: până la 4 rămâne 50 €, de la 5 plătești 10 € pe utilizator. Peste 10 utilizatori stabilim prețul împreună.',
				},
				{
					q: 'Ce înseamnă reducerea anuală?',
					a: 'Dacă plătești pe un an în avans, primești 15% reducere la abonament, inclusiv la instanța dedicată.',
				},
				{
					q: 'Ce primesc în plus cu instanța dedicată?',
					a: 'Firma ta primește un server, o bază de date, o aplicație mobilă și un site separate, cu numele tău. Aplicația apare în App Store și Google Play sub numele firmei. Costă 40 € pe lună în plus față de planul ales.',
				},
				{
					q: 'Cât costă asistentul AI?',
					a: 'Depinde de cât îl folosiți, de aceea îl oferim la cerere. Tu stabilești o limită lunară, iar peste ea asistentul se oprește până luna viitoare — constructorul manual de situații merge în continuare.',
				},
				{
					q: 'Există costuri de configurare?',
					a: 'Nu. Configurarea inițială de 2–3 zile e inclusă și gratuită: categoriile de lucrări, câmpurile proprii și șablonul de raport cu logo-ul tău.',
				},
				{
					q: 'Ce se întâmplă cu datele dacă renunț?',
					a: 'Datele sunt ale tale: le poți exporta oricând, inclusiv înainte să renunți.',
				},
				{
					q: 'Cum plătesc?',
					a: 'Prin transfer bancar, lunar sau anual — după cum alegi.',
				},
			],
		},
		contact: {
			eyebrow: 'Începe acum',
			title: 'O lună gratuit, pe lucrările tale.',
			lead: 'Lasă-ne datele, te contactăm și configurăm împreună în 2–3 zile.',
			lines: [`${EMAIL} · ${PHONE}`],
			form: {
				...FORM_BASE,
				sizeLabel: 'Câți utilizatori?',
				sizeOptions: ['1–4 (Start)', '5–10 (Echipă)', 'peste 10 (Companie)'],
			},
		},
	},

	// Website notice only (contact form, analytics). The app has its own policy at app.cordiss.com/privacy.
	privacy: {
		meta: {
			title: 'Politica de confidențialitate · Cordiss',
			description: 'Cum folosim datele trimise prin formularul de contact de pe cordiss.com.',
		},
		title: 'Politica de confidențialitate a site-ului cordiss.com',
		updated: 'Ultima actualizare: 30 noiembrie 2026',
		sections: [
			{
				heading: 'La ce se aplică',
				body: [
					[
						'Această notă se aplică site-ului cordiss.com și formularului de contact de pe el. Pentru aplicația Cordiss se aplică ',
						{ link: 'politica de confidențialitate a aplicației', href: 'https://app.cordiss.com/privacy' },
						'.',
					],
				],
			},
			{
				heading: 'Cine prelucrează datele',
				body: [
					`DACZÓ S DÁVID PERSOANĂ FIZICĂ AUTORIZATĂ, cu sediul în Târgu Mureș, str. Răsăritului nr. 5, jud. Mureș, înregistrată la ONRC sub nr. F2026044884008, CUI 55637389. Contact: ${EMAIL}, telefon +40 744 885 242.`,
				],
			},
			{
				heading: 'Ce date colectăm',
				body: [
					'Prin formular: numele, firma, telefonul, emailul și mărimea echipei. Când trimiți formularul, notăm și de unde ai ajuns pe site (de exemplu, dintr-un email sau de pe Facebook).',
					'Site-ul nu folosește cookie-uri de marketing. Dacă măsurăm vizitele, folosim un serviciu de statistică fără cookie-uri, care nu te identifică.',
				],
			},
			{
				heading: 'De ce și pe ce temei',
				body: [
					'Folosim datele doar ca să te contactăm despre Cordiss, la cererea ta. Temeiul este art. 6 alin. (1) lit. b) din Regulamentul (UE) 2016/679 (GDPR): demersuri făcute la cererea ta, înainte de încheierea unui contract.',
				],
			},
			{
				heading: 'Cui le transmitem',
				body: [
					'Cererea ajunge la noi prin e-mail, printr-un furnizor de servicii de e-mail (Twilio SendGrid). Site-ul este găzduit de Netlify. Acești furnizori pot prelucra date și în afara Uniunii Europene, cu garanțiile prevăzute de Capitolul V din GDPR (de exemplu, clauze contractuale standard). Nu vindem datele și nu le dăm altor firme.',
				],
			},
			{
				heading: 'Cât timp le păstrăm',
				body: [
					'Cât timp discutăm despre o colaborare și cel mult 12 luni după ultimul contact, dacă nu începem să lucrăm împreună.',
				],
			},
			{
				heading: 'Drepturile tale',
				body: [
					[
						`Ai dreptul de acces, rectificare, ștergere, restricționare, opoziție și portabilitate. Scrie-ne la ${EMAIL}. Poți depune și plângere la Autoritatea Națională de Supraveghere a Prelucrării Datelor cu Caracter Personal (`,
						{ link: 'www.dataprotection.ro', href: 'https://www.dataprotection.ro' },
						').',
					],
				],
			},
		],
	},
};
