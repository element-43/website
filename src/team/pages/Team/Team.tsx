import { type FC } from 'react';

// components
import Page from '@/platform/components/Page';
import Paragraph from '@/platform/components/Paragraph';
import Title from '@/platform/components/Title';
import { TeamMemberCard } from '@/team/components';

// constants
import { COMPANY, TEAM } from '@/content/constants';

// utilities
import { createPersonSchema } from '@/team/utilities';

const Team: FC = () => (
  <Page
    description={`The people behind ${COMPANY.legalName}.`}
    pageType="AboutPage"
    structuredData={TEAM.map(createPersonSchema)}
    title="Team"
  >
    <Title level={1}>Team</Title>
    <Paragraph>
      {COMPANY.name} is deliberately small. Whoever you speak to will also be the person writes the code or designs the
      product — there is nobody here to hand your project on to.
    </Paragraph>

    {TEAM.map((member) => (
      <TeamMemberCard key={`team__member-${member.id}`} member={member} />
    ))}
  </Page>
);

export default Team;
