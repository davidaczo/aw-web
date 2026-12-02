import { useRouter } from 'next/router';
import {
	createContext, FC, Fragment, useContext,
} from 'react';

import { Rich as RichValue, RichPart } from '../content';
import { SHOW_DRAFT } from '../flags';
import { applyBilling, formatEur } from '../pricing';

import { SmartLink } from './SmartLink';

/** Monthly/annual switch on the pricing page; `{ m }` amounts follow it. */
export const BillingContext = createContext(false);

/** An open business question. Yellow in dev builds, absent in production. */
export const Todo: FC<{ text: string }> = ({ text }) => (SHOW_DRAFT ? <span className='todo'>{text}</span> : null);

const isTodo = (part: RichPart): part is { todo: string; before?: string } => typeof part === 'object' && 'todo' in part;

/** True when the text is nothing but open questions, so production should drop the whole block. */
export const isTodoOnly = (value: RichValue) => Array.isArray(value)
	&& value.every((part) => isTodo(part) || (typeof part === 'string' && !part.trim()));

const Part: FC<{ part: RichPart }> = ({ part }) => {
	const yearly = useContext(BillingContext);
	const { locale } = useRouter();
	if (typeof part === 'string') return <>{part}</>;
	if ('hl' in part) return <em className='hl'>{part.hl}</em>;
	if ('b' in part) return <b>{part.b}</b>;
	if ('link' in part) return <SmartLink href={part.href}>{part.link}</SmartLink>;
	if ('m' in part) return <b>{formatEur(applyBilling(part.m, yearly), locale === 'hu' ? 'hu' : 'ro')}</b>;
	if (!SHOW_DRAFT) return null;
	return (
		<>
			{part.before}
			<Todo text={part.todo} />
		</>
	);
};

export const Rich: FC<{ value: RichValue }> = ({ value }) => {
	if (typeof value === 'string') return <>{value}</>;
	return (
		<>
			{value.map((part, i) => (
				// eslint-disable-next-line react/no-array-index-key -- static copy, order never changes
				<Fragment key={i}><Part part={part} /></Fragment>
			))}
		</>
	);
};
