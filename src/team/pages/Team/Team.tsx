import { type FC } from 'react';

// components
import Button from '@/platform/components/Button';
import Page from '@/platform/components/Page';
import Paragraph from '@/platform/components/Paragraph';
import Title from '@/platform/components/Title';
import { TeamMemberCard } from '@/team/components';

// constants
import { COMPANY, TEAM } from '@/content/constants';

// enums
import { AppRouteEnum } from '@/platform/enums';

const Team: FC = () => (
  <Page description={`The people behind ${COMPANY.legalName}.`} title="Team">
    <Title level={1}>Team</Title>
    <Paragraph>
      {COMPANY.name} is deliberately small. Whoever you speak to is whoever writes the code — there is nobody here to
      hand your project on to.
    </Paragraph>

    {TEAM.map((member) => (
      <TeamMemberCard key={`team__member-${member.id}`} member={member} />
    ))}

    <Paragraph>
      {COMPANY.availability}. If that lines up with what you need building, the next step is a short conversation.
    </Paragraph>
    <Button to={AppRouteEnum.Contact}>Get in touch</Button>
  </Page>
);

export default Team;
