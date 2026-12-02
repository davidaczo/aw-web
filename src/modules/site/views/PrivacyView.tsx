import { FC } from 'react';

import { Rich } from '../components/Rich';
import { SiteLayout, useSiteContent } from '../components/SiteLayout';

// The website's own notice (contact form, analytics). Not part of the design handoff; the app's
// policy is public at app.cordiss.com/privacy (source: aw-service-backend/src/legal/documents).
export const PrivacyView: FC = () => {
	const { privacy: t } = useSiteContent();

	return (
		<SiteLayout page='legal' path='/confidentialitate' meta={t.meta}>
			<section className='phead'>
				<div className='wrap legal-doc'>
					<h1>{t.title}</h1>
					<p className='fine'>{t.updated}</p>
					{t.sections.map((s) => (
						<div key={s.heading}>
							<h2>{s.heading}</h2>
							{s.body.map((p, i) => (
								// eslint-disable-next-line react/no-array-index-key -- static copy
								<p key={i}><Rich value={p} /></p>
							))}
						</div>
					))}
				</div>
			</section>
		</SiteLayout>
	);
};
