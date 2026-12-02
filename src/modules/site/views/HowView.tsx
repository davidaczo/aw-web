import { FC } from 'react';

import { track } from '../analytics';
import { Checks } from '../components/Blocks';
import { Phone, Photo, Shot } from '../components/Media';
import { SiteLayout, useSiteContent } from '../components/SiteLayout';
import { SmartLink } from '../components/SmartLink';
import { SiteContent } from '../content';

type Step = SiteContent['how']['steps'][number];

const StepVisual: FC<{ visual: Step['visual'] }> = ({ visual }) => {
	if (visual.kind === 'shot') return <Shot src={visual.src} alt={visual.alt} sizes='(max-width: 900px) 100vw, 560px' />;
	const [first, second] = visual.phones;
	return (
		<div className='duo'>
			<Phone src={first.src} alt={first.alt} />
			<Phone src={second.src} alt={second.alt} style={{ marginTop: 56 }} />
		</div>
	);
};

// Mirrors site-handoff/design/cum-functioneaza.html. Steps with `flip` put the picture first on
// desktop and get the stone background.
export const HowView: FC = () => {
	const { how: t, common } = useSiteContent();

	return (
		<SiteLayout page='cum' path='/cum-functioneaza' meta={t.meta}>
			<section className='phead'>
				<div className='wrap'>
					<div className='eyebrow'>{t.eyebrow}</div>
					<h1 style={{ maxWidth: 900 }}>{t.title}</h1>
					<p className='lead'>{t.lead}</p>
					<nav className='toc' aria-label={t.tocAria}>
						{t.toc.map((s) => (
							<a key={s.href} href={s.href}>
								<b>{s.n}</b>
								{s.label}
							</a>
						))}
					</nav>
					<div className='photo-strip'>
						{t.photos.map((p) => <Photo key={p.ph} slot={p} caption={common.photoDev} />)}
					</div>
				</div>
			</section>

			{t.steps.map((s) => (
				<section className={`step${s.flip ? ' flip' : ''}`} id={s.id} key={s.id}>
					<div className='wrap'>
						<div className={`split${s.addon ? ' ai' : ''}`}>
							<div>
								<span className='num'>
									<b>{s.n}</b>
									{s.label}
								</span>
								{s.who.length > 0 && <div className='who'>{s.who.map((w) => <span className='tag' key={w}>{w}</span>)}</div>}
								<h2>{s.title}</h2>
								<p className='lead'>{s.lead}</p>
								<Checks items={s.checks} />
							</div>
							<StepVisual visual={s.visual} />
						</div>
						{s.details && (
							<div className='detail'>
								{s.details.map((d) => (
									<div className='card' key={d.title}>
										<b>{d.title}</b>
										<span>{d.text}</span>
									</div>
								))}
							</div>
						)}
					</div>
				</section>
			))}

			<section className='band'>
				<div className='wrap center'>
					<h2>{t.band.title}</h2>
					<p className='lead'>{t.band.lead}</p>
					<div className='row' style={{ justifyContent: 'center', marginTop: 24 }}>
						<SmartLink className='btn light' href={t.band.cta.href} onClick={() => track('cta_click', { from: 'how_band' })}>{t.band.cta.label}</SmartLink>
					</div>
				</div>
			</section>
		</SiteLayout>
	);
};
