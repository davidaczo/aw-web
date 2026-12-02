import Image from 'next/image';
import { FC } from 'react';

import { track } from '../analytics';
import { Checks, FaqList } from '../components/Blocks';
import { BrandMock } from '../components/BrandMock';
import { ContactBand } from '../components/ContactBand';
import { FeatureIcon } from '../components/FeatureIcon';
import { Phone, Photo, Shot } from '../components/Media';
import { Rich } from '../components/Rich';
import { SiteLayout, useSiteContent } from '../components/SiteLayout';
import { SmartLink } from '../components/SmartLink';
import { FeatureIconId } from '../content';

// A peek at the matching app screen on top of each feature card.
const FEATURE_PREVIEW: Record<FeatureIconId, { src: string; mobile?: boolean }> = {
	lucrari: { src: '/images/site/web-works.webp' },
	raport: { src: '/images/site/m-signature.webp', mobile: true },
	oferte: { src: '/images/site/web-offer.webp' },
	situatii: { src: '/images/site/web-rep.webp' },
	clienti: { src: '/images/site/m-report.webp', mobile: true },
	personalizare: { src: '/images/site/web-fields.webp' },
};

// Mirrors site-handoff/design/acasa.html section by section.
export const HomeView: FC = () => {
	const { home: t, common, features } = useSiteContent();
	const cap = common.photoDev;
	const featureCount = features.groups.reduce((n, g) => n + g.items.length, 0);

	return (
		<SiteLayout page='acasa' path='/' meta={t.meta}>
			{/* HERO */}
			<section className='hero'>
				<div className='wrap'>
					<div>
						<div className='eyebrow'>{t.hero.eyebrow}</div>
						<h1><Rich value={t.hero.title} /></h1>
						<p className='lead'>{t.hero.lead}</p>
						<div className='row' style={{ marginTop: 26 }}>
							<SmartLink className='btn p' href={t.hero.primary.href} onClick={() => track('cta_click', { from: 'hero' })}>
								{t.hero.primary.label}
							</SmartLink>
							<SmartLink className='btn o' href={t.hero.secondary.href}>{t.hero.secondary.label}</SmartLink>
						</div>
						<div className='facts' aria-label={t.hero.factsAria}>
							{t.hero.facts.map((f) => (
								<span key={f}>
									<i />
									{f}
								</span>
							))}
						</div>
					</div>
					<div className='hero-vis'>
						<Photo slot={t.hero.photo} caption={cap} sizes='(max-width: 720px) 100vw, 540px' priority />
						<Phone src='/images/site/m-workdetail.webp' alt={t.hero.phoneAlt} priority />
						<div className='card slipcard'>
							<div className='slip-h'><b>{t.hero.slip.title}</b></div>
							<div className='bd'>
								{t.hero.slip.rows.map(([k, v]) => (
									<div key={k}>
										<span>{k}</span>
										<b>{v}</b>
									</div>
								))}
							</div>
						</div>
					</div>
				</div>
			</section>

			{/* PROBLEM */}
			<section className='tight'>
				<div className='wrap'>
					<div className='eyebrow'>{t.pain.eyebrow}</div>
					<h2 style={{ maxWidth: 760 }}>{t.pain.title}</h2>
					<div className='g3 pain grid' style={{ marginTop: 26 }}>
						{t.pain.cards.map((c) => (
							<div className='card' key={c.title}>
								<Photo slot={c.photo} caption={cap} />
								<div className='t'>
									<h3>{c.title}</h3>
									<p>{c.text}</p>
								</div>
							</div>
						))}
					</div>
				</div>
			</section>

			{/* PILLARS */}
			<section>
				<div className='wrap'>
					<div className='center'>
						<div className='eyebrow'>{t.pillars.eyebrow}</div>
						<h2>{t.pillars.title}</h2>
					</div>
					<div className='g3 grid' style={{ marginTop: 30 }}>
						{t.pillars.cards.map((c) => (
							<div className='card pillar' key={c.title}>
								<Photo slot={c.photo} caption={cap} />
								<div className='t'>
									<span className='tag'>{c.tag}</span>
									<h3 style={{ marginTop: 10 }}>{c.title}</h3>
									<p>{c.text}</p>
								</div>
							</div>
						))}
					</div>
				</div>
			</section>

			{/* FEATURES */}
			<section className='white'>
				<div className='wrap'>
					<div className='row' style={{ justifyContent: 'space-between', alignItems: 'flex-end' }}>
						<div>
							<div className='eyebrow'>{t.features.eyebrow}</div>
							<h2 style={{ marginBottom: 0 }}>{t.features.title}</h2>
						</div>
						<SmartLink className='btn o' href={t.features.all.href}>{t.features.all.label}</SmartLink>
					</div>
					<div className='grid' style={{ marginTop: 30 }}>
						{t.features.cards.map((c) => (
							<SmartLink className='card feat' href={c.href} key={c.href}>
								<div className={`prev${FEATURE_PREVIEW[c.icon].mobile ? ' mobile' : ''}`} aria-hidden='true'>
									<Image
										src={FEATURE_PREVIEW[c.icon].src}
										alt=''
										width={FEATURE_PREVIEW[c.icon].mobile ? 640 : 1600}
										height={FEATURE_PREVIEW[c.icon].mobile ? 1391 : 1000}
										sizes={FEATURE_PREVIEW[c.icon].mobile ? '140px' : '(max-width: 720px) 190vw, 680px'}
									/>
								</div>
								<div className='body'>
									<FeatureIcon id={c.icon} />
									<h3>{c.title}</h3>
									<p>{c.text}</p>
									<span className='more'>{t.features.more}</span>
								</div>
							</SmartLink>
						))}
					</div>
					<div className='feat-all'>
						<div>
							<span className='lbl'>{t.features.allStrip.label}</span>
							<h3>{t.features.allStrip.title.replace('{n}', String(featureCount)).replace('{g}', String(features.groups.length))}</h3>
							<ul>
								{features.groups.map((g) => (
									<li key={g.id}><SmartLink href={`/functii#${g.id}`}>{g.nav}</SmartLink></li>
								))}
							</ul>
						</div>
						<SmartLink className='btn light' href={t.features.all.href} onClick={() => track('cta_click', { from: 'features_all' })}>{t.features.all.label}</SmartLink>
					</div>
				</div>
			</section>

			{/* HOW */}
			<section>
				<div className='wrap'>
					<div className='split' style={{ alignItems: 'end' }}>
						<div>
							<div className='eyebrow'>{t.how.eyebrow}</div>
							<h2 style={{ marginBottom: 0 }}>{t.how.title}</h2>
						</div>
						<p className='lead' style={{ margin: 0 }}>{t.how.lead}</p>
					</div>
					<div className='steps' style={{ marginTop: 28 }}>
						{t.how.steps.map((s) => (
							<div className='card step' key={s.title}>
								<b>{s.title}</b>
								<p>{s.text}</p>
							</div>
						))}
					</div>
					<div className='row' style={{ marginTop: 22 }}><SmartLink className='btn o' href={t.how.cta.href}>{t.how.cta.label}</SmartLink></div>
					<Shot src='/images/site/web-cal.webp' alt={t.how.shotAlt} style={{ marginTop: 40 }} />
				</div>
			</section>

			{/* TRADES */}
			<section className='white' id='meserii'>
				<div className='wrap'>
					<div className='eyebrow'>{t.trades.eyebrow}</div>
					<h2>{t.trades.title}</h2>
					<div className='g5 grid' style={{ marginTop: 28 }}>
						{t.trades.cards.map((c) => (
							<div className='card trade' key={c.title}>
								<Photo slot={c.photo} caption={cap} sizes='(max-width: 720px) 100vw, 220px' />
								<div className='t'>
									<h3>{c.title}</h3>
									<p>{c.text}</p>
								</div>
							</div>
						))}
					</div>
				</div>
			</section>

			{/* WHITE LABEL */}
			<section>
				<div className='wrap split'>
					<div>
						<div className='eyebrow'>{t.whiteLabel.eyebrow}</div>
						<h2>{t.whiteLabel.title}</h2>
						<p className='lead'>{t.whiteLabel.lead}</p>
						<Checks items={t.whiteLabel.checks} />
						<div className='row' style={{ marginTop: 22 }}><SmartLink className='btn o' href={t.whiteLabel.cta.href}>{t.whiteLabel.cta.label}</SmartLink></div>
					</div>
					<BrandMock t={t.whiteLabel.mock} />
				</div>
			</section>

			{/* AI */}
			<section className='tight'>
				<div className='wrap'>
					<div className='ai split'>
						<div>
							<div className='eyebrow'>{t.ai.eyebrow}</div>
							<h2>{t.ai.title}</h2>
							<p>{t.ai.text}</p>
							<Checks items={t.ai.checks} />
						</div>
						<div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
							<div className='bubble me'>{t.ai.me}</div>
							<div className='bubble'>{t.ai.bot}</div>
							<Shot src='/images/site/web-ai.webp' alt={t.ai.shotAlt} style={{ marginTop: 6 }} sizes='(max-width: 720px) 100vw, 520px' />
						</div>
					</div>
				</div>
			</section>

			{/* SECURITY */}
			<section>
				<div className='wrap'>
					<div className='eyebrow'>{t.security.eyebrow}</div>
					<h2 style={{ maxWidth: 720 }}>{t.security.title}</h2>
					<div className='grid' style={{ marginTop: 26 }}>
						{t.security.items.map((s) => (
							<div className='card sec' key={s.title}>
								<b>{s.title}</b>
								<p>{s.text}</p>
							</div>
						))}
					</div>
				</div>
			</section>

			{/* PRICING TEASER */}
			<section className='white'>
				<div className='wrap'>
					<div className='center'>
						<div className='eyebrow'>{t.pricing.eyebrow}</div>
						<h2>{t.pricing.title}</h2>
						<p className='lead'>{t.pricing.lead}</p>
					</div>
					<div className='g3 grid' style={{ marginTop: 30 }}>
						{t.pricing.tiers.map((tier) => (
							<div className={`card tier${tier.hl ? ' hl' : ''}`} key={tier.name}>
								<b>{tier.name}</b>
								<span className='fine'>{tier.who}</span>
								<div className='amt'>
									{tier.amt}
									{tier.per && <small>{` ${tier.per}`}</small>}
								</div>
								<span className='fine'>{tier.note}</span>
							</div>
						))}
					</div>
					<p className='center fine' style={{ marginTop: 16 }}><Rich value={t.pricing.note} /></p>
					<div className='row' style={{ justifyContent: 'center', marginTop: 18 }}>
						<SmartLink className='btn p' href={t.pricing.cta.href} onClick={() => track('cta_click', { from: 'pricing_teaser' })}>{t.pricing.cta.label}</SmartLink>
					</div>
				</div>
			</section>

			{/* FAQ */}
			<section>
				<div className='wrap'>
					<div className='eyebrow'>{t.faq.eyebrow}</div>
					<h2>{t.faq.title}</h2>
					<FaqList items={t.faq.items} style={{ marginTop: 24 }} />
					<p style={{ marginTop: 18 }}>
						<SmartLink href={t.faq.more.href} style={{ color: 'var(--g)', fontWeight: 650 }}>{t.faq.more.label}</SmartLink>
					</p>
				</div>
			</section>

			<ContactBand t={t.contact} form='acasa' />
		</SiteLayout>
	);
};
