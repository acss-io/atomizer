import type { AtomizerConfig } from 'atomizer';

/** Red, green and blue channels of a color, each 0 to 255. */
export interface Rgb {
    r: number;
    g: number;
    b: number;
}

/**
 * Converts a hex color (`#fff`, `fff`, `#ffffff` or `ffffff`) to its RGB channels.
 * Returns `null` when the value isn't a valid hex color.
 */
export function hexToRgb(hex: string): Rgb | null;

/**
 * Merge customizer for `mergeConfigs`: when both values are arrays, returns their sorted union.
 * Returns `undefined` otherwise, so the default merge applies.
 */
export function handleMergeArrays(a: unknown, b: unknown): unknown[] | undefined;

/**
 * Deep-merges Atomizer configs into the first config, later configs taking precedence.
 * Arrays such as `classNames` and `content` are combined as a sorted union instead of replaced.
 * Note: the first config is modified and returned.
 */
export function mergeConfigs<T extends AtomizerConfig = AtomizerConfig>(configs: T[]): T;

/** Returns `pattern` repeated `count` times. */
export function repeatString(pattern: string, count: number): string;

/**
 * Looks up the custom value `currentName` in `config.custom`, replacing any `#{name}` tokens in it
 * with their own custom values. Returns `null` when the value isn't defined.
 * Call it as `utils.getCustomValue(...)`: it uses `this` to resolve nested tokens.
 */
export function getCustomValue(
    config: AtomizerConfig,
    currentName: string,
    nameStack?: string[]
): string | Record<string, string> | null;
