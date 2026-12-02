import { type FC } from 'react';
import styled from 'styled-components';

// components
import { GitHubIcon, LinkedInIcon } from '@/platform/components/icons';

// constants
import { COMPANY } from '@/content/constants';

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
 * The GitHub and LinkedIn row, shared by both headers and the footer.
 */
const SocialLinks: FC<Props> = ({
  className,
  color = palette.greyScale.white,
  pixelColor = palette.brand.green300,
  size = '2.4rem',
}) => (
  <Wrapper className={className}>
    <Link aria-label="GitHub" href={COMPANY.social.gitHub} rel="noopener noreferrer" target="_blank">
      <GitHubIcon color={color} pixelColor={pixelColor} size={size} />
    </Link>
    <Link aria-label="LinkedIn" href={COMPANY.social.linkedIn} rel="noopener noreferrer" target="_blank">
      <LinkedInIcon color={color} pixelColor={pixelColor} size={size} />
    </Link>
  </Wrapper>
);

export default SocialLinks;
