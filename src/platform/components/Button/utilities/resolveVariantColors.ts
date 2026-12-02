// defaults
import { palette } from '@/platform/defaults';

// types
import type { Variant } from '@/platform/components/Button/types';

/**
 * Maps a button variant onto the base and shadow colours it is drawn with.
 * @param {Variant} variant - the button variant.
 * @returns {{ base: string; dark: string }} the colours for that variant.
 */
const resolveVariantColors = (variant: Variant): { base: string; dark: string } =>
  variant === 'secondary'
    ? { base: palette.brand.green600, dark: palette.brand.green800 }
    : { base: palette.brand.purple500, dark: palette.brand.purple600 };

export default resolveVariantColors;
