import { type FC } from 'react';
import styled from 'styled-components';

// components
import { GitHubIcon, LinkedInIcon } from '@/platform/components/icons';
import Paragraph from '@/platform/components/Paragraph';
import Title from '@/platform/components/Title';
import SkillList from '@/about/components/SkillList';

// defaults
import { palette } from '@/platform/defaults';

// types
import type { Props } from './types';

const Bio = styled(Paragraph)`
  margin: 0 0 1rem;
`;
const Focus = styled.p`
  color: ${palette.brand.purple600};
  font-size: 1.1rem;
  line-height: 1.4rem;
  margin: 0 0 1.2rem;
`;
const Header = styled.div`
  border-left: 0.25rem solid ${palette.brand.purple500};
  margin: 0 0 1.2rem;
  padding: 0 0 0 1rem;
`;
const Heading = styled(Title)`
  margin: 0;
`;
const Role = styled.p`
  color: ${palette.greyScale.darkGrey};
  font-size: 1.1rem;
  margin: 0;
  text-transform: uppercase;
`;
const SkillsHeading = styled(Title)`
  margin: 1.5rem 0 0.8rem;
`;
const SocialLink = styled.a`
  display: block;
`;
const Socials = styled.div`
  display: flex;
  flex-direction: row;
  gap: 1rem;
  margin: 1.2rem 0 0;
`;
const Wrapper = styled.div`
  margin: 0 0 2rem;

  &:last-child {
    margin-bottom: 0;
  }
`;

const TeamMemberCard: FC<Props> = ({ member: { bio, focus, name, role, skills, social } }) => (
  <Wrapper>
    <Header>
      <Heading level={4}>{name}</Heading>
      <Role>{role}</Role>
    </Header>

    <Focus>{focus}</Focus>

    {bio.map((paragraph, index) => (
      <Bio key={`team-member-card__bio-${index}`}>{paragraph}</Bio>
    ))}

    <Socials>
      <SocialLink aria-label={`${name} on GitHub`} href={social.gitHub} rel="noopener noreferrer" target="_blank">
        <GitHubIcon color={palette.brand.purple500} pixelColor={palette.brand.purple300} size="1.6rem" />
      </SocialLink>
      <SocialLink aria-label={`${name} on LinkedIn`} href={social.linkedIn} rel="noopener noreferrer" target="_blank">
        <LinkedInIcon color={palette.brand.purple500} pixelColor={palette.brand.purple300} size="1.6rem" />
      </SocialLink>
    </Socials>

    <SkillsHeading level={5}>Skills</SkillsHeading>
    <SkillList groups={skills} />
  </Wrapper>
);

export default TeamMemberCard;
