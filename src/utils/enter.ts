import type { CSSProperties } from 'react';

/**
 * Start delay for an `.enter` element, so a group of them builds in sequence.
 * Same helper as bettergovph-about's `delay()` (src/components/site/Site.tsx).
 */
export const enterDelay = (seconds: number) => ({ '--d': `${seconds}s` }) as CSSProperties;
