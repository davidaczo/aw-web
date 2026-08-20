import NextDocument, {
	DocumentContext, DocumentInitialProps, Html, Head, Main, NextScript,
} from 'next/document';

type Props = DocumentInitialProps & { locale: string };

export default class Document extends NextDocument<Props> {
	static async getInitialProps(ctx: DocumentContext): Promise<Props> {
		const initialProps = await NextDocument.getInitialProps(ctx);
		return { ...initialProps, locale: ctx.locale ?? 'ro' };
	}

	render() {
		const { locale } = this.props;
		return (
			<Html lang={locale}>
				<Head>
					<link rel='apple-touch-icon' sizes='180x180' href='/apple-touch-icon.png' />
					<link rel='manifest' href='/manifest.json' />
					<meta charSet='utf-8' />
					<script async src='/scripts/theme.js' />
				</Head>
				<body>
					<Main />
					<NextScript />
				</body>
			</Html>
		);
	}
}
