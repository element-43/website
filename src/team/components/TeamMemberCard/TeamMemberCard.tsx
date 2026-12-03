import { type FC } from 'react';
import styled from 'styled-components';

// components
import { GitHubIcon, LinkedInIcon } from '@/platform/icons';
import Paragraph from '@/platform/components/Paragraph';
import Title from '@/platform/components/Title';
import Avatar from '@/team/components/Avatar';
import SkillList from '@/team/components/SkillList';

// defaults
import { media, palette } from '@/platform/defaults';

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
  padding: 0 0 0 1rem;
`;
const Identity = styled.div`
  align-items: flex-start;
  display: flex;
  flex-direction: row;
  gap: 1.2rem;
  margin: 0 0 1.2rem;
`;
const Heading = styled(Title)`
  margin: 0;
`;
const Detail = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
`;
const DetailLabel = styled.small`
  color: ${palette.greyScale.darkGrey};
  font-size: 1rem;
  text-transform: uppercase;
`;
const DetailValue = styled.span`
  font-size: 1.2rem;
  line-height: 1.5rem;
`;
const Details = styled.div`
  display: grid;
  gap: 1rem;
  grid-template-columns: 1fr;
  margin: 1.2rem 0 0;

  ${media.tabletAndUp`
    grid-template-columns: repeat(2, minmax(0, 1fr));
  `}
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
  gap: 0.8rem;
  margin: 0.8rem 0 0;
`;
const Wrapper = styled.div`
  margin: 0 0 2rem;

  &:last-child {
    margin-bottom: 0;
  }
`;

const TeamMemberCard: FC<Props> = ({
  member: { avatar, bio, focus, freeTime, name, preferredOs, role, skills, social },
}) => (
  <Wrapper>
    <Identity>
      <Avatar alt={name} src={avatar} />
      <Header>
        <Heading level={2} size={4}>
          {name}
        </Heading>
        <Role>{role}</Role>
        <Socials>
          <SocialLink aria-label={`${name} on GitHub`} href={social.gitHub} rel="noopener noreferrer" target="_blank">
            <GitHubIcon color={palette.brand.purple500} pixelColor={palette.brand.purple300} size="1.6rem" />
          </SocialLink>
          <SocialLink
            aria-label={`${name} on LinkedIn`}
            href={social.linkedIn}
            rel="noopener noreferrer"
            target="_blank"
          >
            <LinkedInIcon color={palette.brand.purple500} pixelColor={palette.brand.purple300} size="1.6rem" />
          </SocialLink>
        </Socials>
      </Header>
    </Identity>

    {focus && <Focus>{focus}</Focus>}

    {bio.map((paragraph, index) => (
      <Bio key={`team-member-card__bio-${index}`}>{paragraph}</Bio>
    ))}

    <Details>
      {freeTime && (
        <Detail>
          <DetailLabel>In their free time</DetailLabel>
          <DetailValue>{freeTime}</DetailValue>
        </Detail>
      )}
      <Detail>
        <DetailLabel>Preferred OS</DetailLabel>
        <DetailValue>{preferredOs}</DetailValue>
      </Detail>
    </Details>

    <SkillsHeading level={3} size={5}>
      Skills
    </SkillsHeading>
    <SkillList groups={skills} />
  </Wrapper>
);

export default TeamMemberCard;
