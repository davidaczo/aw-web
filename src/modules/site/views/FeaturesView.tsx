import {
	CSSProperties, FC, useEffect, useRef, useState,
} from 'react';

import { track } from '../analytics';
import { Phone, Shot } from '../components/Media';
import { SiteLayout, useSiteContent } from '../components/SiteLayout';
import { SmartLink } from '../components/SmartLink';
import { useScrollReveal } from '../components/useScrollReveal';

// Built from site-handoff/design/functii.html, plus scroll motion: groups and their items slide in,
// the side menu follows the group being read and fills a progress line. Group ids (#lucrari …
// #platforma) are linked from the other pages; keep them.

/** Which group sits under the reading line (35% from the top), and how far through the list we are. */
const useReadingPosition = (main: React.RefObject<HTMLDivElement | null>, side: React.RefObject<HTMLElement | null>, firstId: string) => {
	const [active, setActive] = useState(firstId);

	useEffect(() => {
		const list = main.current;
		const nav = side.current;
		if (!list || !nav) return undefined;
		let frame = 0;

		const update = () => {
			frame = 0;
			const line = window.innerHeight * 0.35;
			let current = firstId;
			list.querySelectorAll<HTMLElement>('.grp').forEach((g) => {
				if (g.getBoundingClientRect().top <= line) current = g.id;
			});
			setActive(current);
			const box = list.getBoundingClientRect();
			nav.style.setProperty('--p', Math.min(1, Math.max(0, (line - box.top) / box.height)).toFixed(4));
		};
		const schedule = () => {
			if (!frame) frame = window.requestAnimationFrame(update);
		};

		update();
		window.addEventListener('scroll', schedule, { passive: true });
		window.addEventListener('resize', schedule);
		return () => {
			window.removeEventListener('scroll', schedule);
			window.removeEventListener('resize', schedule);
			if (frame) window.cancelAnimationFrame(frame);
		};
	}, [main, side, firstId]);

	return active;
};

export const FeaturesView: FC = () => {
	const { features: t } = useSiteContent();
	const layout = useRef<HTMLDivElement>(null);
	const main = useRef<HTMLDivElement>(null);
	const side = useRef<HTMLElement>(null);
	useScrollReveal(layout);
	const active = useReadingPosition(main, side, t.groups[0].id);

	return (
		<SiteLayout page='functii' path='/functii' meta={t.meta}>
			<section className='phead'>
				<div className='wrap'>
					<div className='eyebrow'>{t.eyebrow}</div>
					<h1 style={{ maxWidth: 860 }}>{t.title}</h1>
					<p className='lead'>{t.lead}</p>
				</div>
			</section>
			<section style={{ paddingTop: 0 }}>
				<div className='wrap layout' ref={layout}>
					<nav className='side' aria-label={t.sideAria} ref={side}>
						<span className='bar' aria-hidden='true' />
						{t.groups.map((g) => (
							<a key={g.id} href={`#${g.id}`} aria-current={active === g.id ? 'location' : undefined}>{g.nav}</a>
						))}
					</nav>
					<div className='main' ref={main}>
						{t.groups.map((g) => (
							<article className='card grp' id={g.id} key={g.id}>
								<div className='grp-h' data-reveal=''>
									<span className='n'>{g.n}</span>
									<div>
										<h2>
											{g.title}
											{g.addon && <span className='addon'>{g.addon}</span>}
										</h2>
										{g.sub && <p>{g.sub}</p>}
									</div>
								</div>
								<div className='items'>
									{g.items.map((it, i) => (
										<div className='it' key={it.title} data-reveal='' style={{ '--i': i + 1 } as CSSProperties}>
											<b>
												{it.title}
												{it.addon && <span className='addon'>{it.addon}</span>}
											</b>
											<span>{it.text}</span>
										</div>
									))}
								</div>
								{g.shot && (
									<div className='vis' data-reveal='shot'>
										<Shot src={g.shot.src} alt={g.shot.alt} sizes='(max-width: 860px) 100vw, 820px' />
									</div>
								)}
								{g.phones && (
									<div className='vis duo' data-reveal='shot'>
										{g.phones.map((p, i) => <Phone key={p.src} src={p.src} alt={p.alt} style={i ? { marginTop: 48 } : undefined} />)}
									</div>
								)}
							</article>
						))}
					</div>
				</div>
			</section>
			<section className='band'>
				<div className='wrap center'>
					<h2>{t.band.title}</h2>
					<div className='row' style={{ justifyContent: 'center', marginTop: 22 }}>
						<SmartLink className='btn light' href={t.band.cta.href} onClick={() => track('cta_click', { from: 'features_band' })}>{t.band.cta.label}</SmartLink>
					</div>
				</div>
			</section>
		</SiteLayout>
	);
};
