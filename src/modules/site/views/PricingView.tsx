import {
	Dispatch, FC, SetStateAction, useState,
} from 'react';

import { track } from '../analytics';
import { Checks, FaqList } from '../components/Blocks';
import { ContactBand } from '../components/ContactBand';
import { BillingContext, Rich } from '../components/Rich';
import { SiteLayout, useSiteContent } from '../components/SiteLayout';
import { SmartLink } from '../components/SmartLink';
import { SiteContent } from '../content';
import {
	applyBilling, formatEur, quote, tierFor,
} from '../pricing';

type Copy = SiteContent['pricing'];

const fill = (template: string, amount: string) => template.replace('{amount}', amount);

const Calculator: FC<{ t: Copy['calc']; yearly: boolean; setYearly: Dispatch<SetStateAction<boolean>> }> = ({ t, yearly, setYearly }) => {
	const { locale } = useSiteContent();
	const eur = (value: number) => formatEur(value, locale);
	const [users, setUsers] = useState(7);
	const [dedicated, setDedicated] = useState(false);
	const q = quote(users, yearly, dedicated);
	const usersLabel = `${users} ${users === 1 ? t.userOne : t.userMany}`;

	return (
		<div className='card calc' id='calc' style={{ marginTop: 28 }}>
			<div>
				<label htmlFor='users' className='out'>{usersLabel}</label>
				<input
					type='range'
					id='users'
					min={1}
					max={20}
					value={users}
					aria-valuetext={usersLabel}
					onChange={(e) => setUsers(Number(e.target.value))}
					onMouseUp={() => track('calc_change', { users: String(users) })}
					onTouchEnd={() => track('calc_change', { users: String(users) })}
				/>
				<div className='fine' style={{ display: 'flex', justifyContent: 'space-between' }}>
					<span>{t.min}</span>
					<span>{t.max}</span>
				</div>
				<p
					className='fine'
					style={{
						margin: '12px 0 0', fontSize: 14, fontWeight: 600, color: 'var(--g)',
					}}
				>
					{t.tierNames[tierFor(users)]}
				</p>
				<label className='chk' htmlFor='ded'>
					<input type='checkbox' id='ded' checked={dedicated} onChange={(e) => setDedicated(e.target.checked)} />
					{' '}
					<span>
						<b style={{ color: 'var(--ink)' }}>{t.dedicatedTitle}</b>
						{t.dedicatedText}
					</span>
				</label>
			</div>
			<div style={{ textAlign: 'center' }} aria-live='polite'>
				<div className='fine'>{t.total}</div>
				{q ? (
					<>
						<div className='big' id='tot'>{eur(q.total)}</div>
						<div className='fine' id='per' style={{ marginTop: 8 }}>{`${eur(q.perUser)} ${t.perUser}`}</div>
						<div className='fine' id='yr' style={{ marginTop: 4 }}>
							{yearly ? fill(t.billedYearly, eur(q.yearTotal)) : fill(t.saveYearly, eur(q.yearlySaving))}
						</div>
						<div className='row' style={{ justifyContent: 'center', marginTop: 18 }}>
							<button className='btn o sm' type='button' aria-pressed={!yearly} onClick={() => setYearly(false)}>{t.monthly}</button>
							<button className='btn o sm' type='button' aria-pressed={yearly} onClick={() => setYearly(true)}>{t.yearly}</button>
						</div>
					</>
				) : (
					// Above 10 users there is no list price: send them to the contact form instead.
					<>
						<div className='big' id='tot'>{t.custom.title}</div>
						<div className='fine' id='per' style={{ margin: '10px auto 0', maxWidth: 300 }}>{t.custom.text}</div>
						<div className='row' style={{ justifyContent: 'center', marginTop: 18 }}>
							<a className='btn light sm' href='#contact' onClick={() => track('cta_click', { from: 'calc_custom' })}>{t.custom.cta}</a>
						</div>
					</>
				)}
			</div>
		</div>
	);
};

// Mirrors site-handoff/design/preturi.html. Pricing rules live in ../pricing.ts.
export const PricingView: FC = () => {
	const { pricing: t, locale } = useSiteContent();
	const [yearly, setYearly] = useState(false);

	return (
		<SiteLayout page='preturi' path='/preturi' meta={t.meta}>
			<BillingContext.Provider value={yearly}>
				<section className='phead center' id='start'>
					<div className='wrap'>
						<div className='eyebrow'>{t.eyebrow}</div>
						<h1>{t.title}</h1>
						<p className='lead'><Rich value={t.lead} /></p>
						<div className='bill' role='group' aria-label={t.billing.aria}>
							<button type='button' aria-pressed={!yearly} onClick={() => setYearly(false)}>{t.billing.monthly}</button>
							<button type='button' aria-pressed={yearly} onClick={() => setYearly(true)}>
								{t.billing.yearly}
								{' '}
								<span className='save'>{t.billing.save}</span>
							</button>
						</div>

						<div className='tiers' style={{ textAlign: 'left' }}>
							{t.tiers.map((tier) => (
								<div className={`card tier${tier.hl ? ' hl' : ''}`} key={tier.name}>
									{tier.pop && <span className='pop'>{tier.pop}</span>}
									<span className='name'>{tier.name}</span>
									<span className='who'>{tier.who}</span>
									<span className='amt'>{tier.amount === undefined ? tier.price : formatEur(applyBilling(tier.amount, yearly), locale)}</span>
									<span className='unit'>{tier.unit}</span>
									<span className='ex'><Rich value={tier.ex} /></span>
									<a className={`btn ${tier.hl ? 'p' : 'o'}`} href='#contact' onClick={() => track('cta_click', { from: `tier_${tier.name}` })}>{tier.cta}</a>
								</div>
							))}
						</div>
						<p className='fine' hidden={!yearly} style={{ marginTop: 14 }}>{t.yearNote}</p>
						<div className='trust'>
							{t.trust.map((item) => (
								<span key={item}>
									<i />
									{item}
								</span>
							))}
						</div>
					</div>
				</section>

				<section className='white'>
					<div className='wrap'>
						<div className='center'>
							<div className='eyebrow'>{t.calc.eyebrow}</div>
							<h2>{t.calc.title}</h2>
						</div>
						<Calculator t={t.calc} yearly={yearly} setYearly={setYearly} />
					</div>
				</section>

				<section>
					<div className='wrap'>
						<div className='eyebrow'>{t.included.eyebrow}</div>
						<h2>{t.included.title}</h2>
						<Checks className='incl' items={t.included.items} />
						<p style={{ marginTop: 18 }}>
							<SmartLink href={t.included.more.href} style={{ color: 'var(--g)', fontWeight: 650 }}>{t.included.more.label}</SmartLink>
						</p>
					</div>
				</section>

				<section className='white' id='dedicat'>
					<div className='wrap'>
						<div className='eyebrow'>{t.addons.eyebrow}</div>
						<h2>{t.addons.title}</h2>
						<div className='addons' style={{ marginTop: 24 }}>
							{t.addons.cards.map((a) => (
								<div className='card addon' key={a.title}>
									<b style={{ fontSize: 18 }}>{a.title}</b>
									<span className='price'>
										{a.price}
										{a.unit && (
											<>
												{' '}
												<small style={{ fontSize: 14, color: 'var(--ink3)', fontWeight: 600 }}>{a.unit}</small>
											</>
										)}
									</span>
									<p style={{ margin: 0 }}>{a.text}</p>
									<Checks items={a.checks} />
								</div>
							))}
						</div>
					</div>
				</section>

				<section id='faq'>
					<div className='wrap'>
						<div className='eyebrow'>{t.faq.eyebrow}</div>
						<h2>{t.faq.title}</h2>
						<FaqList items={t.faq.items} style={{ marginTop: 24 }} />
					</div>
				</section>

				<ContactBand t={t.contact} form='preturi' />
			</BillingContext.Provider>
		</SiteLayout>
	);
};
