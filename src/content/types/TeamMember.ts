import type SkillGroup from './SkillGroup';
import type Social from './Social';

interface TeamMember {
  bio: string[];
  focus: string;
  id: string;
  name: string;
  role: string;
  skills: SkillGroup[];
  social: Social;
}

export default TeamMember;
