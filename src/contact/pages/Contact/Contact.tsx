import { type FC } from 'react';
import styled from 'styled-components';

// components
import Button from '@/platform/components/Button';
import { GitHubIcon, LinkedInIcon, MailIcon, XIcon } from '@/platform/components/icons';
import Page from '@/platform/components/Page';
import Paragraph from '@/platform/components/Paragraph';
import Section from '@/platform/components/Section';
import Text from '@/platform/components/Text';
import Title from '@/platform/components/Title';

// constants
import { PROFILE } from '@/content/constants';

// defaults
import { media, palette } from '@/platform/defaults';

const Actions = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;

  ${media.tabletAndUp`
    flex-direction: row;
    flex-wrap: wrap;
  `}
`;
const ButtonText = styled(Text)`
  color: ${palette.greyScale.white};
  font-size: 1rem;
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
const Details = styled.div`
  display: grid;
  gap: 1.2rem;
  grid-template-columns: 1fr;
  margin: 0 0 2rem;

  ${media.tabletAndUp`
    grid-template-columns: repeat(2, minmax(0, 1fr));
  `}
`;
const DetailValue = styled.span`
  font-size: 1.2rem;
`;

const Contact: FC = () => (
  <Page description={`Get in touch with ${PROFILE.company}.`} title="Contact">
    <Title level={1}>Want to get in touch?</Title>
    <Paragraph>
      Mail is best. Tell me what you are building, roughly when you need it, and what has already been tried — that is
      usually enough for me to say whether I can help.
    </Paragraph>

    <Details>
      <Detail>
        <DetailLabel>Email</DetailLabel>
        <DetailValue>
          <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
        </DetailValue>
      </Detail>
      <Detail>
        <DetailLabel>Based in</DetailLabel>
        <DetailValue>{PROFILE.location}</DetailValue>
      </Detail>
      <Detail>
        <DetailLabel>Availability</DetailLabel>
        <DetailValue>{PROFILE.availability}</DetailValue>
      </Detail>
      <Detail>
        <DetailLabel>Company</DetailLabel>
        <DetailValue>
          {PROFILE.company} · {PROFILE.registration}
        </DetailValue>
      </Detail>
    </Details>

    <Section heading="Or if you prefer to socialise" level={3}>
      <Actions>
        <Button href={`mailto:${PROFILE.email}`}>
          <MailIcon color={palette.greyScale.white} size="1rem" />
          <ButtonText>Email</ButtonText>
        </Button>
        <Button
          href={`https://x.com/messages/compose?recipient_id=${PROFILE.social.xId}`}
          target="_blank"
          variant="secondary"
        >
          <XIcon color={palette.greyScale.white} size="1rem" />
          <ButtonText>Message</ButtonText>
        </Button>
        <Button href={PROFILE.social.gitHub} target="_blank" variant="secondary">
          <GitHubIcon color={palette.greyScale.white} size="1rem" />
          <ButtonText>GitHub</ButtonText>
        </Button>
        <Button href={PROFILE.social.linkedIn} target="_blank" variant="secondary">
          <LinkedInIcon color={palette.greyScale.white} size="1rem" />
          <ButtonText>LinkedIn</ButtonText>
        </Button>
      </Actions>
    </Section>
  </Page>
);

export default Contact;
