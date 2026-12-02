import { type FC } from 'react';
import styled from 'styled-components';

// components
import { GitHubIcon, LinkedInIcon, XIcon } from '@/platform/components/icons';

// constants
import { PROFILE } from '@/content/constants';

// defaults
import { palette } from '@/platform/defaults';

// types
import type { Props } from './types';

const Link = styled.a`
  display: block;
  padding: 0 1rem;
`;
const Wrapper = styled.div`
  align-items: center;
  display: flex;
  flex-direction: row;
  justify-content: center;
`;

/**
 * The GitHub, X and LinkedIn row, shared by both headers and the footer.
 */
const SocialLinks: FC<Props> = ({
  className,
  color = palette.greyScale.white,
  hoverColor = palette.brand.green500,
  size = '2.4rem',
}) => (
  <Wrapper className={className}>
    <Link aria-label="GitHub" href={PROFILE.social.gitHub} rel="noopener noreferrer" target="_blank">
      <GitHubIcon color={color} hoverColor={hoverColor} size={size} />
    </Link>
    <Link aria-label="X" href={PROFILE.social.x} rel="noopener noreferrer" target="_blank">
      <XIcon color={color} hoverColor={hoverColor} size={size} />
    </Link>
    <Link aria-label="LinkedIn" href={PROFILE.social.linkedIn} rel="noopener noreferrer" target="_blank">
      <LinkedInIcon color={color} hoverColor={hoverColor} size={size} />
    </Link>
  </Wrapper>
);

export default SocialLinks;
