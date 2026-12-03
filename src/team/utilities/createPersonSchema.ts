// types
import type { StructuredDataNode } from '@/platform/types';
import type { TeamMember } from '@/content/types';

// utilities
import { createAssetUrl } from '@/platform/utilities';
import { ORGANISATION_ID } from '@/platform/utilities/createStructuredData';

/**
 * Describes a team member to a crawler. The bio is a list of paragraphs on the page; the first is the one
 * that introduces them, so it is the one that stands as the description.
 * @param {TeamMember} member - the member, as the content data holds them.
 * @returns {StructuredDataNode} a `Person` node.
 */
const createPersonSchema = ({ avatar, bio, name, role, skills, social }: TeamMember): StructuredDataNode => ({
  '@type': 'Person',
  description: bio[0],
  image: createAssetUrl(avatar),
  jobTitle: role,
  knowsAbout: skills.flatMap(({ items }) => items),
  name,
  sameAs: [social.gitHub, social.linkedIn],
  worksFor: { '@id': ORGANISATION_ID },
});

export default createPersonSchema;
