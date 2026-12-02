import Link from 'next/link';
import {
	AnchorHTMLAttributes, FC, ReactNode,
} from 'react';

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & { href: string; children: ReactNode };

const isPlainAnchor = (href: string) => /^(https?:|mailto:|tel:|#)/.test(href);

/** Site pages go through next/link; external, mail, phone and same-page anchors stay plain <a>. */
export const SmartLink: FC<Props> = ({ href, children, ...rest }) => (isPlainAnchor(href)
	? <a href={href} {...rest}>{children}</a>
	: <Link href={href} {...rest}>{children}</Link>);
