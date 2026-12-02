import { type FC } from 'react';
import styled from 'styled-components';

// components
import SocialLinks from '@/platform/components/SocialLinks';

// constants
import { COMPANY } from '@/content/constants';

// defaults
import { media, palette } from '@/platform/defaults';

// hooks
import { useStore } from '@/platform/hooks';

const Meta = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
`;
const Note = styled.small`
  color: ${palette.greyScale.darkGrey};
  font-size: 1rem;
  line-height: 1.3rem;
`;
const StyledSocialLinks = styled(SocialLinks)`
  justify-content: flex-start;

  a:first-child {
    padding-left: 0;
  }
`;
const Wrapper = styled.footer`
  align-items: flex-start;
  border-top: 0.15rem solid ${palette.greyScale.lightGrey};
  display: flex;
  flex-direction: column;
  gap: 1rem;
  justify-content: space-between;
  margin: 3rem 0 0;
  padding: 1.4rem 0 2rem;

  ${media.tabletAndUp`
    align-items: center;
    flex-direction: row;
  `}
`;

const Footer: FC = () => {
  const version = useStore((state) => state.version);

  return (
    <Wrapper>
      <Meta>
        <Note>
          © {new Date().getFullYear()} {COMPANY.legalName}. {COMPANY.registration}.
        </Note>
        <Note>Built with too many keystrokes{version ? ` · v${version}` : ''} · press ` for a terminal</Note>
      </Meta>
      <StyledSocialLinks color={palette.greyScale.darkGrey} pixelColor={palette.brand.purple300} size="1.6rem" />
    </Wrapper>
  );
};

export default Footer;
