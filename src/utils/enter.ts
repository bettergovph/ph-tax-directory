import type { CSSProperties } from 'react';

/**
 * Start delay for an `.enter` element, so a group of them builds in sequence.
 */
export const enterDelay = (seconds: number) => ({ '--d': `${seconds}s` }) as CSSProperties;
