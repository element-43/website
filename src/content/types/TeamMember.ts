import type SkillGroup from './SkillGroup';
import type Social from './Social';

interface TeamMember {
  /**
   * Path to the member's photo, relative to the public directory and without a leading slash, so it still
   * resolves when the site is served from a sub-path.
   */
  avatar: string;
  bio: string[];
  /**
   * What the member most enjoys working on. Shown as the strapline under their name.
   */
  focus?: string;
  /**
   * What the member does when they are not working.
   */
  freeTime?: string;
  id: string;
  name: string;
  preferredOs: string;
  role: string;
  skills: SkillGroup[];
  social: Social;
}

export default TeamMember;
