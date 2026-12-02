import { FC } from 'react';

import { SiteContent } from '../content';

type IconId = SiteContent['home']['features']['cards'][number]['icon'];

const PATHS: Record<IconId, JSX.Element> = {
	lucrari: (
		<>
			<rect x='3' y='7' width='18' height='13' rx='2' />
			<path d='M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2' />
		</>
	),
	raport: <path d='M3 17c2-3 4-3 5-1s2 3 4 0 3-5 4-4 1 3 3 3M3 21h18' />,
	oferte: (
		<>
			<path d='M5 3h14v18l-2.5-1.5L14 21l-2-1.5L10 21l-2.5-1.5L5 21V3z' />
			<path d='M9 8h6M9 12h6M9 16h3' />
		</>
	),
	situatii: <path d='M4 20V10M10 20V4M16 20v-7M22 20H2' />,
	clienti: (
		<>
			<circle cx='7' cy='17' r='3.5' />
			<circle cx='17' cy='17' r='2.5' />
			<path d='M3 12V8h7l2 4M10.5 12h6.5l-1-5h-3' />
		</>
	),
	personalizare: (
		<>
			<path d='M4 6h10M18 6h2M4 12h2M10 12h10M4 18h12' />
			<circle cx='16' cy='6' r='2' />
			<circle cx='8' cy='12' r='2' />
			<circle cx='18' cy='18' r='2' />
		</>
	),
};

export const FeatureIcon: FC<{ id: IconId }> = ({ id }) => (
	<span className='ic'>
		<svg width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='#1f6b40' strokeWidth='1.8' strokeLinecap='round' strokeLinejoin='round' aria-hidden='true'>
			{PATHS[id]}
		</svg>
	</span>
);
