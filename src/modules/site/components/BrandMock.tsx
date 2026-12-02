import { FC } from 'react';

import { SiteContent } from '../content';

type Mock = SiteContent['home']['whiteLabel']['mock'];

// Neutral tiles for the other apps on the home screen: no real brands, just colour.
const TILES = ['#e8b04b', '#5b8def', '#e26d5a', '#9b7be0', '#4bb8c4', '#f0f0ee', '#7a8a80', '#d9d9d4', '#5fae7c', '#c7a17a', '#6f7f9e'];

const Signature: FC<{ d: string }> = ({ d }) => (
	<svg viewBox='0 0 120 36' aria-hidden='true'><path d={d} fill='none' stroke='#1b2a4a' strokeWidth='1.6' strokeLinecap='round' strokeLinejoin='round' /></svg>
);

/**
 * "Aplicația ta", drawn: a report PDF that carries the firm's logo and legal details (every plan),
 * and a phone home screen with the firm's own app (dedicated instance). Copy comes from the content.
 */
export const BrandMock: FC<{ t: Mock }> = ({ t }) => (
	<div className='brand-vis' role='img' aria-label={t.aria}>
		<div className='doc'>
			<span className='btag'>{t.docTag}</span>
			<div className='doc-h'>
				<span className='logo'>{t.logo}</span>
				<div className='legal'>
					<b>{t.company}</b>
					{t.legal.map((l) => <span key={l}>{l}</span>)}
				</div>
			</div>
			<div className='doc-t'>
				<b>{t.docTitle}</b>
				<span>{t.docNo}</span>
			</div>
			<dl>
				{t.rows.map(([k, v]) => (
					<div key={k}>
						<dt>{k}</dt>
						<dd>{v}</dd>
					</div>
				))}
			</dl>
			<div className='lines'>
				<i />
				<i />
				<i style={{ width: '62%' }} />
			</div>
			<div className='sign'>
				<div>
					<Signature d='M4 26c6-14 10-18 13-8s4 12 9 2 7-14 10-6 3 12 8 6 9-10 14-8 10 4 16 2' />
					<span>{t.sign[0]}</span>
				</div>
				<div>
					<Signature d='M6 24c8-4 12-16 18-12s-6 14 2 12 10-12 16-10 4 10 10 8 12-6 20-4' />
					<span>{t.sign[1]}</span>
				</div>
			</div>
		</div>

		<div className='hs'>
			<span className='btag'>{t.appTag}</span>
			<div className='scr'>
				<div className='bar'>
					<b>9:41</b>
					<i />
				</div>
				<div className='apps'>
					{TILES.slice(0, 5).map((c) => <span key={c} style={{ background: c }} />)}
					<span className='mine'>
						<em>{t.logo}</em>
						<small>{t.appName}</small>
					</span>
					{TILES.slice(5).map((c) => <span key={c} style={{ background: c }} />)}
				</div>
				<div className='dock'>
					<span />
					<span />
					<span />
					<span />
				</div>
			</div>
			<div className='stores'>{t.stores.map((s) => <span key={s}>{s}</span>)}</div>
		</div>
	</div>
);
