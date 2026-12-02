import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/router';
import Script from 'next/script';
import {
	FC, ReactNode, useEffect, useState,
} from 'react';

import { PLAUSIBLE_DOMAIN, track } from '../analytics';
import { CONTACT, getSiteContent, SiteContent } from '../content';

import { SmartLink } from './SmartLink';

export type PageId = 'acasa' | 'cum' | 'functii' | 'preturi' | 'legal';

const SITE_URL = 'https://cordiss.com';

const Logo: FC<{ style?: React.CSSProperties }> = ({ style }) => (
	<Link className='logo' href='/' style={style}>
		<Image src='/images/site/logo.png' alt='' width={28} height={28} />
		Cordiss
	</Link>
);

const SITE_LOCALES = [
	{ id: 'ro', label: 'RO', name: 'Română' },
	{ id: 'hu', label: 'HU', name: 'Magyar' },
] as const;

/** The same page in the other language: Romanian at /…, Hungarian at /hu/…. */
const LangSwitch: FC<{ t: SiteContent['common']['nav'] }> = ({ t }) => {
	const { asPath, locale } = useRouter();
	const current = locale === 'hu' ? 'hu' : 'ro';
	return (
		<div className='lang' role='group' aria-label={t.langAria}>
			{SITE_LOCALES.map((l) => (
				<Link
					key={l.id}
					href={asPath}
					locale={l.id}
					hrefLang={l.id}
					lang={l.id}
					title={l.name}
					aria-current={l.id === current ? 'true' : undefined}
					scroll={false}
				>
					{l.label}
				</Link>
			))}
		</div>
	);
};

// Desktop: one row. Up to 980px: logo, CTA and a menu button; the links, language and login open
// in a panel under the bar, which closes on navigation and on Escape.
const SiteNav: FC<{ t: SiteContent['common']['nav']; current: PageId }> = ({ t, current }) => {
	const [open, setOpen] = useState(false);
	const { events } = useRouter();

	useEffect(() => {
		const close = () => setOpen(false);
		events.on('routeChangeStart', close);
		events.on('hashChangeStart', close);
		return () => {
			events.off('routeChangeStart', close);
			events.off('hashChangeStart', close);
		};
	}, [events]);

	useEffect(() => {
		if (!open) return undefined;
		const onKey = (e: KeyboardEvent) => {
			if (e.key === 'Escape') setOpen(false);
		};
		window.addEventListener('keydown', onKey);
		return () => window.removeEventListener('keydown', onKey);
	}, [open]);

	return (
		<header className={`nav${open ? ' open' : ''}`}>
			<div className='wrap'>
				<Logo />
				<div className='menu' id='site-menu'>
					<nav className='links' aria-label={t.aria}>
						{t.links.map((l) => (
							<SmartLink
								key={l.id}
								href={l.href}
								aria-current={l.id === current ? 'page' : undefined}
								onClick={() => setOpen(false)}
							>
								{l.label}
							</SmartLink>
						))}
					</nav>
					<div className='right'>
						<LangSwitch t={t} />
						<a className='login' href={t.login.href}>{t.login.label}</a>
					</div>
				</div>
				<SmartLink className='btn p sm cta' href={t.cta.href} onClick={() => track('cta_click', { from: 'nav' })}>{t.cta.label}</SmartLink>
				<button
					type='button'
					className='burger'
					aria-expanded={open}
					aria-controls='site-menu'
					aria-label={t.menu}
					onClick={() => setOpen((o) => !o)}
				>
					<span />
					<span />
					<span />
				</button>
			</div>
		</header>
	);
};

const SiteFooter: FC<{ t: SiteContent['common']['footer'] }> = ({ t }) => (
	<footer className='foot'>
		<div className='wrap'>
			<div className='cols'>
				<div>
					<Logo style={{ padding: 0 }} />
					<p style={{ margin: '12px 0 0', fontSize: 14 }}>{t.tagline}</p>
				</div>
				{t.cols.map((col) => (
					<div key={col.title}>
						<b>{col.title}</b>
						{col.links.map((l) => <SmartLink key={l.label} href={l.href}>{l.label}</SmartLink>)}
					</div>
				))}
				<div>
					<b>{t.contactTitle}</b>
					<a href={`mailto:${CONTACT.email}`} onClick={() => track('email_click', { from: 'footer' })}>{CONTACT.email}</a>
					<a href={`tel:${CONTACT.phoneTel}`} onClick={() => track('tel_click', { from: 'footer' })}>{CONTACT.phoneDisplay}</a>
					<span style={{ display: 'block', padding: '3px 0' }}>{t.city}</span>
				</div>
			</div>
			<div className='bottom'>
				<span>{t.copyright}</span>
				<a href={t.terms.href} style={{ display: 'inline' }}>{t.terms.label}</a>
				<SmartLink href={t.privacy.href} style={{ display: 'inline' }}>{t.privacy.label}</SmartLink>
				<span style={{ marginLeft: 'auto' }}>{t.hosting}</span>
				<span className='legal'>{t.operator}</span>
			</div>
		</div>
	</footer>
);

const SiteHead: FC<{ title: string; description: string; path: string; locale: 'ro' | 'hu' }> = ({
	title, description, path, locale,
}) => {
	// Romanian at /…, Hungarian at /hu/…; /en and other prefixes show Romanian, so they point at it.
	const urlFor = (l: 'ro' | 'hu') => `${SITE_URL}${l === 'hu' ? '/hu' : ''}${path === '/' ? '' : path}`;
	const url = urlFor(locale);
	return (
		<>
			<Head>
				<title>{title}</title>
				<meta name='description' content={description} />
				<link rel='canonical' href={url} />
				<link rel='alternate' hrefLang='ro' href={urlFor('ro')} />
				<link rel='alternate' hrefLang='hu' href={urlFor('hu')} />
				<link rel='alternate' hrefLang='x-default' href={urlFor('ro')} />
				<meta property='og:type' content='website' />
				<meta property='og:site_name' content='Cordiss' />
				<meta property='og:title' content={title} />
				<meta property='og:description' content={description} />
				<meta property='og:url' content={url} />
				<meta property='og:locale' content={locale === 'hu' ? 'hu_HU' : 'ro_RO'} />
				<meta property='og:locale:alternate' content={locale === 'hu' ? 'ro_RO' : 'hu_HU'} />
				<meta property='og:image' content={`${SITE_URL}/images/site/og.png`} />
				<meta property='og:image:width' content='1200' />
				<meta property='og:image:height' content='630' />
				<meta name='twitter:card' content='summary_large_image' />
				<meta name='theme-color' content='#ffffff' />
			</Head>
			{PLAUSIBLE_DOMAIN && (
				<Script defer data-domain={PLAUSIBLE_DOMAIN} src='https://plausible.io/js/script.js' strategy='afterInteractive' />
			)}
		</>
	);
};

export const useSiteContent = () => getSiteContent(useRouter().locale);

export const SiteLayout: FC<{
	page: PageId;
	path: string;
	meta: { title: string; description: string };
	children: ReactNode;
}> = ({
	page, path, meta, children,
}) => {
	const t = useSiteContent();
	return (
		<div className='site' data-page={page}>
			<SiteHead title={meta.title} description={meta.description} path={path} locale={t.locale} />
			<a className='skip' href='#main'>{t.common.skip}</a>
			<SiteNav t={t.common.nav} current={page} />
			<main id='main'>{children}</main>
			<SiteFooter t={t.common.footer} />
		</div>
	);
};
