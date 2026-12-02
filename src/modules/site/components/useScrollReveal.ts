import { RefObject, useEffect } from 'react';

/**
 * Scroll-in animation: marks the root with `.reveal-on` and each `[data-reveal]` inside it with
 * `.is-in` once it enters the viewport (the CSS in site.scss does the motion). Nothing is hidden
 * without JS or with "reduce motion" turned on, so the content never depends on it.
 */
export const useScrollReveal = (root: RefObject<HTMLElement | null>) => {
	useEffect(() => {
		const el = root.current;
		if (!el || typeof IntersectionObserver === 'undefined') return undefined;
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

		const io = new IntersectionObserver((entries) => {
			entries.forEach((entry) => {
				if (!entry.isIntersecting) return;
				entry.target.classList.add('is-in');
				io.unobserve(entry.target);
			});
		}, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });

		el.classList.add('reveal-on');
		el.querySelectorAll('[data-reveal]').forEach((t) => io.observe(t));
		return () => {
			io.disconnect();
			el.classList.remove('reveal-on');
		};
	}, [root]);
};
