import { Link } from 'react-router';
import styled from 'styled-components';

// defaults
import { palette } from '@/platform/defaults';

/**
 * An in-page router link, styled to match the anchors in the global stylesheet.
 */
const RouteLink = styled(Link)`
  color: ${palette.brand.purple500};
  cursor: pointer;
  text-decoration: none;
  transition: color 300ms ease-in-out;

  &:hover {
    color: ${palette.brand.green500};
  }
`;

export default RouteLink;
