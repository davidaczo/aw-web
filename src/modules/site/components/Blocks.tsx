import { CSSProperties, FC, SyntheticEvent } from 'react';

import { track } from '../analytics';
import { FaqItem } from '../content';
import { SHOW_DRAFT } from '../flags';

import { isTodoOnly, Rich } from './Rich';

export const Checks: FC<{ items: string[]; className?: string; style?: CSSProperties }> = ({ items, className, style }) => (
	<ul className={`checks${className ? ` ${className}` : ''}`} style={style}>
		{items.map((item) => <li key={item}>{item}</li>)}
	</ul>
);

/** Questions whose whole answer is still an open question are left out of production builds. */
export const FaqList: FC<{ items: FaqItem[]; style?: CSSProperties }> = ({ items, style }) => {
	const onToggle = (q: string) => (e: SyntheticEvent<HTMLDetailsElement>) => {
		if (e.currentTarget.open) track('faq_open', { q: q.slice(0, 60) });
	};
	return (
		<div className='faq' style={style}>
			{items.filter((item) => SHOW_DRAFT || !isTodoOnly(item.a)).map((item) => (
				<details key={item.q} open={item.open} onToggle={onToggle(item.q)}>
					<summary>{item.q}</summary>
					<p><Rich value={item.a} /></p>
				</details>
			))}
		</div>
	);
};
