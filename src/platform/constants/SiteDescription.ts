// constants
import PROFILE from '@/content/constants/Profile';

/**
 * The default meta description, from the environment, falling back to the tagline in the content data.
 */
const SITE_DESCRIPTION = import.meta.env.VITE_DESCRIPTION || PROFILE.tagline;

export default SITE_DESCRIPTION;
