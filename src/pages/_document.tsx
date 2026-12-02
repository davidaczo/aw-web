import {
	Html, Head, Main, NextScript, DocumentProps,
} from 'next/document';

import { CONTENT_LOCALES } from '../modules/site/content';

// Title, description and Open Graph tags are set per page (SiteLayout). `lang` follows the
// language the page is actually written in: /hu is Hungarian, /en falls back to Romanian.
export default function Document({ locale }: DocumentProps) {
	const lang = locale && CONTENT_LOCALES.includes(locale) ? locale : 'ro';
	return (
		<Html lang={lang}>
			<Head>
				<link rel='icon' href='/favicon.ico' sizes='any' />
				<link rel='apple-touch-icon' sizes='180x180' href='/apple-touch-icon.png' />
				<link rel='manifest' href='/manifest.json' />
				<meta charSet='utf-8' />
			</Head>
			<body>
				<Main />
				<NextScript />
			</body>
		</Html>
	);
}
