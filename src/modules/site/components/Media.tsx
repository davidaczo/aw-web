import Image from 'next/image';
import { CSSProperties, FC } from 'react';

import { PhotoSlot } from '../content';
import { SHOW_DRAFT } from '../flags';

const CameraIcon = () => (
	<svg width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.8' strokeLinecap='round' strokeLinejoin='round' aria-hidden='true'>
		<path d='M3 8a2 2 0 012-2h2l2-2h6l2 2h2a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V8z' />
		<circle cx='12' cy='13' r='3.5' />
	</svg>
);

/**
 * A stock-photo slot. With `src` it is the photo; without, a quiet tinted panel. Dev builds also
 * caption it with what the photo should show and a stock search, as in the design draft.
 */
export const Photo: FC<{
	slot: PhotoSlot;
	caption: { photo: string; search: string };
	sizes?: string;
	style?: CSSProperties;
	priority?: boolean;
}> = ({
	slot, caption, sizes = '(max-width: 720px) 100vw, 380px', style, priority,
}) => {
	if (slot.src) {
		return (
			<div className='ph' style={style}>
				<Image
					src={slot.src}
					alt={slot.alt ?? slot.ph}
					fill
					sizes={sizes}
					priority={priority}
					style={slot.pos ? { objectPosition: slot.pos } : undefined}
				/>
			</div>
		);
	}
	return (
		<div className='ph' style={style} aria-hidden='true'>
			{SHOW_DRAFT && (
				<div className='cap'>
					<CameraIcon />
					<span>
						<b>{`${caption.photo}: ${slot.ph}`}</b>
						<i>{`${caption.search}: „${slot.q}”`}</i>
					</span>
				</div>
			)}
		</div>
	);
};

/** A web-app screenshot (1600×1000) under a browser bar. */
export const Shot: FC<{ src: string; alt: string; style?: CSSProperties; sizes?: string; priority?: boolean }> = ({
	src, alt, style, sizes = '(max-width: 720px) 100vw, (max-width: 1160px) 90vw, 1100px', priority,
}) => (
	<div className='shot' style={style}>
		<Image src={src} alt={alt} width={1600} height={1000} sizes={sizes} priority={priority} />
	</div>
);

/** A mobile-app screenshot (640×1391) in a phone frame. */
export const Phone: FC<{ src: string; alt: string; style?: CSSProperties; priority?: boolean }> = ({
	src, alt, style, priority,
}) => (
	<div className='phone' style={style}>
		<Image src={src} alt={alt} width={640} height={1391} sizes='220px' priority={priority} />
	</div>
);
