import { useRouter } from 'next/router';
import {
	FC, FormEvent, useEffect, useId, useState,
} from 'react';

import { track } from '../analytics';
import { SiteContent } from '../content';

import { Rich } from './Rich';

type FormCopy = SiteContent['home']['contact']['form'];
type Status = 'idle' | 'sending' | 'success' | 'error' | 'invalid';

const firstQueryValue = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? '';

const ContactForm: FC<{ t: FormCopy; form: string }> = ({ t, form }) => {
	const { query, locale } = useRouter();
	const id = useId();
	const [name, setName] = useState('');
	const [company, setCompany] = useState('');
	const [phone, setPhone] = useState('');
	const [email, setEmail] = useState('');
	const [teamSize, setTeamSize] = useState(t.sizeOptions[0]);
	// Honeypot: hidden from people, filled by bots; the API drops requests that have it.
	const [website, setWebsite] = useState('');
	const [source, setSource] = useState('');
	const [status, setStatus] = useState<Status>('idle');

	// Keep the UTM source of this visit, so the request says where the lead came from.
	useEffect(() => {
		const utm = [firstQueryValue(query.utm_source), firstQueryValue(query.utm_campaign)].filter(Boolean).join(' / ');
		if (utm && !source) setSource(utm);
	}, [query, source]);

	const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		if (status === 'sending') return;
		if (!name.trim() || !company.trim() || (!phone.trim() && !email.trim())) {
			setStatus('invalid');
			return;
		}
		setStatus('sending');
		try {
			const res = await fetch('/api/contact', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({
					name, company, phone, email, teamSize, website, source, form, locale,
				}),
			});
			if (!res.ok) throw new Error(`contact ${res.status}`);
			setStatus('success');
			track('form_submit', { form, source: source || 'direct' });
			setName('');
			setCompany('');
			setPhone('');
			setEmail('');
		} catch {
			setStatus('error');
		}
	};

	return (
		<form className='card form' style={{ padding: 24 }} onSubmit={onSubmit} noValidate>
			<label htmlFor={`${id}-name`}>
				{t.name}
				<input id={`${id}-name`} type='text' autoComplete='name' value={name} onChange={(e) => setName(e.target.value)} />
			</label>
			<label htmlFor={`${id}-company`}>
				{t.company}
				<input id={`${id}-company`} type='text' autoComplete='organization' value={company} onChange={(e) => setCompany(e.target.value)} />
			</label>
			<label htmlFor={`${id}-phone`}>
				{t.phone}
				<input id={`${id}-phone`} type='tel' autoComplete='tel' inputMode='tel' value={phone} onChange={(e) => setPhone(e.target.value)} />
			</label>
			<label htmlFor={`${id}-email`}>
				{t.email}
				<input id={`${id}-email`} type='email' autoComplete='email' value={email} onChange={(e) => setEmail(e.target.value)} />
			</label>
			<label className='full' htmlFor={`${id}-size`}>
				{t.sizeLabel}
				<select id={`${id}-size`} value={teamSize} onChange={(e) => setTeamSize(e.target.value)}>
					{t.sizeOptions.map((o) => <option key={o} value={o}>{o}</option>)}
				</select>
			</label>
			<label className='hp' aria-hidden='true' htmlFor={`${id}-website`}>
				Website
				<input id={`${id}-website`} type='text' tabIndex={-1} autoComplete='off' value={website} onChange={(e) => setWebsite(e.target.value)} />
			</label>
			<div className='full'>
				<button className='btn p' type='submit' style={{ width: '100%' }} disabled={status === 'sending'}>
					{status === 'sending' ? t.sending : t.submit}
				</button>
				{t.consent && <p className='fine' style={{ margin: '10px 0 0' }}><Rich value={t.consent} /></p>}
				<div aria-live='polite'>
					{status === 'success' && <p className='msg ok'>{t.success}</p>}
					{status === 'error' && <p className='msg err'>{t.error}</p>}
					{status === 'invalid' && <p className='msg err'>{t.invalid}</p>}
				</div>
			</div>
		</form>
	);
};

export const ContactBand: FC<{ t: SiteContent['home']['contact']; form: string }> = ({ t, form }) => (
	<section className='band' id='contact'>
		<div className='wrap split' style={{ alignItems: 'start' }}>
			<div>
				<div className='eyebrow'>{t.eyebrow}</div>
				<h2>{t.title}</h2>
				<p className='lead'>{t.lead}</p>
				<p style={{ marginTop: 22 }}>
					{t.lines.map((line, i) => (
						<span key={line}>
							{i > 0 && <br />}
							{line}
						</span>
					))}
				</p>
			</div>
			<ContactForm t={t.form} form={form} />
		</div>
	</section>
);
