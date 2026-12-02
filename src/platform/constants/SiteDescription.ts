// constants
import COMPANY from '@/content/constants/Company';

/**
 * The default meta description, from the environment, falling back to the tagline in the content data.
 */
const SITE_DESCRIPTION = import.meta.env.VITE_DESCRIPTION || COMPANY.tagline;

export default SITE_DESCRIPTION;
